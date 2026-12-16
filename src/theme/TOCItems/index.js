/**
 * Auto-collapsing TOC for the desktop rail (see TOC_AUTO_EXPAND_PLAN.md).
 * Based on the upstream @docusaurus/theme-classic TOCItems component:
 * same tree-building and highlight hooks, plus scroll-driven expansion
 * of the active branch only. Mobile/inline usages (which do not pass
 * linkActiveClassName) render exactly as upstream.
 */
import React, {useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useThemeConfig} from '@docusaurus/theme-common';
import {
  useTOCHighlight,
  useFilteredAndTreeifiedTOC,
} from '@docusaurus/theme-common/internal';
import OriginalTree from '@theme/TOCItems/Tree';
import styles from './styles.module.css';

function collectActiveBranchIds(toc, activeId) {
  const ids = new Set();
  function walk(items, trail) {
    for (const item of items) {
      const nextTrail = [...trail, item.id];
      if (item.id === activeId) {
        nextTrail.forEach((id) => ids.add(id));
        return true;
      }
      if (item.children?.length && walk(item.children, nextTrail)) {
        return true;
      }
    }
    return false;
  }
  walk(toc, []);
  return ids;
}

function AutoTree({toc, className, linkClassName, openIds, enhanced, ready, isChild}) {
  if (!toc?.length) {
    return null;
  }
  return (
    <ul className={isChild ? undefined : className}>
      {toc.map((heading) => {
        const open = !enhanced || openIds.has(heading.id);
        const hasChildren = heading.children?.length > 0;
        return (
          <li key={heading.id}>
            <Link
              to={`#${heading.id}`}
              className={linkClassName ?? undefined}
              // Developer provided the HTML, so assume it's safe.
              dangerouslySetInnerHTML={{__html: heading.value}}
            />
            {hasChildren && (
              <div
                className={clsx(styles.childrenWrap, open && styles.childrenOpen)}
                style={ready ? undefined : {transition: 'none'}}
                inert={enhanced && !open ? true : undefined}
                aria-hidden={enhanced && !open ? true : undefined}>
                <div className={styles.childrenInner}>
                  <AutoTree
                    toc={heading.children}
                    isChild
                    linkClassName={linkClassName}
                    openIds={openIds}
                    enhanced={enhanced}
                    ready={ready}
                  />
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function TOCItems({
  toc,
  className = 'table-of-contents table-of-contents__left-border',
  linkClassName = 'table-of-contents__link',
  linkActiveClassName = undefined,
  minHeadingLevel: minHeadingLevelOption,
  maxHeadingLevel: maxHeadingLevelOption,
  ...props
}) {
  const themeConfig = useThemeConfig();
  const minHeadingLevel =
    minHeadingLevelOption ?? themeConfig.tableOfContents.minHeadingLevel;
  const maxHeadingLevel =
    maxHeadingLevelOption ?? themeConfig.tableOfContents.maxHeadingLevel;
  const tocTree = useFilteredAndTreeifiedTOC({
    toc,
    minHeadingLevel,
    maxHeadingLevel,
  });
  const tocHighlightConfig = useMemo(() => {
    if (linkClassName && linkActiveClassName) {
      return {
        linkClassName,
        linkActiveClassName,
        minHeadingLevel,
        maxHeadingLevel,
      };
    }
    return undefined;
  }, [linkClassName, linkActiveClassName, minHeadingLevel, maxHeadingLevel]);
  useTOCHighlight(tocHighlightConfig);

  const autoCollapse = Boolean(linkActiveClassName);
  const [activeId, setActiveId] = useState(null);
  const [enhanced, setEnhanced] = useState(false);
  const [ready, setReady] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!autoCollapse) {
      return undefined;
    }
    const root = rootRef.current;
    if (!root) {
      return undefined;
    }
    function readActiveId() {
      const activeLink = root.querySelector(`.${linkActiveClassName}`);
      const href = activeLink?.getAttribute('href') ?? '';
      const hashIndex = href.indexOf('#');
      if (hashIndex >= 0) {
        const id = decodeURIComponent(href.slice(hashIndex + 1));
        setActiveId((prev) => (prev === id ? prev : id));
      } else if (window.location.hash) {
        const id = decodeURIComponent(window.location.hash.slice(1));
        setActiveId((prev) => prev ?? id);
      }
    }
    readActiveId();
    const observer = new MutationObserver(readActiveId);
    observer.observe(root, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    });
    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        setEnhanced(true);
        requestAnimationFrame(() => setReady(true));
      });
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(firstFrame);
      if (secondFrame) {
        cancelAnimationFrame(secondFrame);
      }
    };
  }, [autoCollapse, linkActiveClassName]);

  if (!autoCollapse) {
    return (
      <OriginalTree
        toc={tocTree}
        className={className}
        linkClassName={linkClassName}
        {...props}
      />
    );
  }

  const openIds = useMemo(
    () => (activeId ? collectActiveBranchIds(tocTree, activeId) : new Set()),
    [tocTree, activeId],
  );

  return (
    <div ref={rootRef}>
      <AutoTree
        toc={tocTree}
        className={className}
        linkClassName={linkClassName}
        openIds={openIds}
        enhanced={enhanced}
        ready={ready}
      />
    </div>
  );
}
