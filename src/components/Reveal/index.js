import clsx from 'clsx';
import useInViewOnce from '@site/src/hooks/useInViewOnce';
import styles from './styles.module.css';

export default function Reveal({children, delay = 0, className, as: Tag = 'div'}) {
  const [ref, phase] = useInViewOnce();

  return (
    <Tag
      ref={ref}
      className={clsx(
        styles.reveal,
        phase === 'pending' && styles.pending,
        phase === 'revealed' && styles.revealed,
        className,
      )}
      style={delay ? {'--reveal-delay': `${delay}ms`} : undefined}>
      {children}
    </Tag>
  );
}
