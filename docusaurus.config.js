// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Catatan Aulia',
  tagline: 'Menulis, Mengajar, dan Terus Belajar',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://initial-as.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'initial-as', // Usually your GitHub org/user name.
  projectName: 'initial-as.github.io', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'id',
    locales: ['id'],
  },

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions & Record<string, unknown>} */
      ({
        hashed: true,
        language: 'en',
        indexDocs: true,
        indexBlog: true,
        indexPages: false,
        // CV page is not ready for display yet; keep it out of search results.
        ignoreFiles: [/^docs\/cv(\/|$)/],
      }),
    ],
  ],

  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    },
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Fira+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Space+Grotesk:wght@500;600;700&display=swap',
      },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#f7f6f3' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#1e1e1e' },
    },
  ],

  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css',
      type: 'text/css',
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/initial-as/initial-as.github.io/blob/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/initial-as/initial-as.github.io/blob/main/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        pages: {
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Catatan Aulia',
        logo: {
          alt: 'Logo',
          src: 'img/as-logo.png',
          width: 32,
          height: 32,
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'bahanAjarSidebar',
            position: 'left',
            label: 'Bahan Ajar',
          },
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Tutorial',
          },
          { to: '/blog', label: 'Blog', position: 'left' },
          // { to: '/docs/cv/intro', label: 'Curriculum Vitae', position: 'left' },
          {
            href: 'https://github.com/initial-as',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      docs: {
        sidebar: {
          autoCollapseCategories: true,
        },
      },
      footer: {
        style: 'dark',
        // Brand mark in the status strip (see §14 Modern Footer in custom.css)
        logo: {
          alt: 'Logo Catatan Aulia',
          src: 'img/as-logo.png',
          width: 28,
          height: 28,
          href: '/',
        },
        links: [
          {
            title: 'Tulisan',
            items: [
              {
                label: 'Bahan Ajar',
                to: 'docs/bahan-ajar/intro',
              },
              {
                label: 'Tutorial',
                to: '/docs/tutorial/intro',
              },
              {
                label: 'Blog',
                to: '/blog',
              },
            ],
          },
          {
            title: 'Mata Kuliah',
            items: [
              { label: 'Pemrograman Berorientasi Objek', to: '/docs/category/pemrograman-berorientasi-objek' },
              { label: 'Pemrograman Web Dasar', to: '/docs/category/pemrograman-web-dasar' },
              { label: 'Administrasi Sistem', to: '/docs/category/administrasi-dan-pemeliharaan-sistem' },
              { label: 'Cybersecurity', to: '/docs/category/cybersecurity' },
              { label: 'Sistem Operasi & Perakitan Komputer', to: '/docs/category/sistem-operasi-dan-perakitan-komputer' },
            ],
          },
          {
            title: 'Sosial',
            items: [
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/aulia-syarif/',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/initial-as',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Catatan Aulia. Dibangun dengan Docusaurus.`,
      },
      prism: {
        theme: prismThemes.nightOwlLight,
        darkTheme: prismThemes.vsDark,
        additionalLanguages: ['bash', 'toml', 'php'],
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3, // Change to your desired max level (2-6)
      },
    }),
};

export default config;
