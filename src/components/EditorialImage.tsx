import { useState } from 'react';
import './EditorialImage.css';

export type ImageOrientation = 'landscape' | 'portrait' | 'wide';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectRatio?: '16 / 9' | '3 / 2' | '3 / 4' | '4 / 3';
  caption?: string;
  meta?: string;
  priority?: boolean;
  onClick?: () => void;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectRatio = '3 / 2',
  caption,
  meta,
  priority = false,
  onClick,
  className = '',
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);

  const imageElement = (
    <div
      className={`editorial-image__frame ${loaded ? 'is-loaded' : 'is-loading'}`}
      style={{ aspectRatio }}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        className="editorial-image__img"
      />
    </div>
  );

  return (
    <figure className={`editorial-image ${className}`.trim()}>
      {onClick ? (
        <button
          type="button"
          className="editorial-image__trigger"
          onClick={onClick}
          aria-label={`Inspect photograph: ${alt}`}
        >
          {imageElement}
        </button>
      ) : (
        imageElement
      )}
      {(caption || meta) && (
        <figcaption className="editorial-image__caption">
          {caption && <span className="editorial-image__caption-title">{caption}</span>}
          {meta && <span className="editorial-image__caption-meta">{meta}</span>}
        </figcaption>
      )}
    </figure>
  );
}
