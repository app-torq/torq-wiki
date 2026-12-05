import React, {useState, type ComponentProps, type ReactNode} from 'react';
import ZoomModal from './ZoomModal';

type Props = ComponentProps<'img'>;

export default function ZoomableImage(props: Props): ReactNode {
  const [open, setOpen] = useState(false);
  const {className, alt, src, onClick, ...rest} = props;

  // Skip lightbox for tiny icons or decorative images without a source.
  if (!src) {
    return <img {...props} />;
  }

  const handleClick = (e: React.MouseEvent<HTMLImageElement>) => {
    onClick?.(e);
    if (!e.defaultPrevented) {
      setOpen(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLImageElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(true);
    }
  };

  return (
    <>
      <img
        {...rest}
        src={src}
        alt={alt}
        className={className ? `${className} torq-zoomable-img` : 'torq-zoomable-img'}
        role="button"
        tabIndex={0}
        aria-label={alt ? `Enlarge image: ${alt}` : 'Enlarge image'}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      />
      <ZoomModal
        open={open}
        onClose={() => setOpen(false)}
        variant="image"
        ariaLabel={alt || 'Enlarged image'}
        caption={alt}>
        <img src={src} alt={alt ?? ''} />
      </ZoomModal>
    </>
  );
}
