import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photograph } from '../data/photographs';
import './Lightbox.css';

interface LightboxProps {
  photograph: Photograph | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ photograph, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (!photograph) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [photograph, onClose, onPrev, onNext]);

  if (!photograph) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photograph.title}
      onClick={onClose}
    >
      <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__topbar">
          <span className="meta-text">
            {photograph.ecosystem} — {photograph.year}
          </span>
          <button
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Close photograph viewer"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="lightbox__stage">
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={onPrev}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={22} strokeWidth={1.5} />
          </button>

          <img
            src={photograph.src}
            alt={photograph.alt}
            className="lightbox__img"
          />

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={onNext}
            aria-label="Next photograph"
          >
            <ChevronRight size={22} strokeWidth={1.5} />
          </button>
        </div>

        <div className="lightbox__details">
          <div>
            <h2 className="lightbox__title">{photograph.title}</h2>
            <p className="lightbox__story">{photograph.caption}</p>
            <p className="meta-text lightbox__context">{photograph.fieldContext}</p>
          </div>
          <dl className="lightbox__meta-list">
            <div>
              <dt>Species</dt>
              <dd>{photograph.species}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{photograph.category}</dd>
            </div>
            <div>
              <dt>Region</dt>
              <dd>{photograph.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
