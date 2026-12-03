import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { PRINT_EDITIONS } from '../data/prints';
import { SITE } from '../data/site';
import './PrintDetailPage.css';

export function PrintDetailPage() {
  const { id } = useParams<{ id: string }>();
  const edition = PRINT_EDITIONS.find((p) => p.id === id);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!edition) {
    return (
      <section className="container section">
        <p className="eyebrow">{SITE.printCollectionName}</p>
        <h1 className="print-detail-missing">Edition not found</h1>
        <Button to="/prints" variant="secondary">
          Return to Print Collection
        </Button>
      </section>
    );
  }

  const activeSize = edition.sizes[selectedSizeIndex] ?? edition.sizes[0];

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <article className="print-detail container">
      <div className="print-detail__top">
        <Link to="/prints" className="print-detail__back">
          ← Back to Print Collection
        </Link>
        <span className="meta-text">
          {SITE.printCollectionName} · Edition of {edition.editionSize}
        </span>
      </div>

      <div className="print-detail__layout">
        <div className="print-detail__mat">
          <EditorialImage
            src={edition.photographSrc}
            alt={edition.photographAlt}
            aspectRatio={edition.aspectRatio}
            priority
          />
        </div>

        <div className="print-detail__info">
          <p className="eyebrow">{edition.location}</p>
          <h1 className="print-detail__title">{edition.title}</h1>
          <p className="meta-text">{edition.paper}</p>
          <p className="print-detail__note">{edition.storyNote}</p>

          <div className="print-detail__sizes" role="group" aria-label="Select print size">
            {edition.sizes.map((size, idx) => (
              <button
                key={size.label}
                type="button"
                aria-pressed={idx === selectedSizeIndex}
                className={`print-detail__size-btn ${idx === selectedSizeIndex ? 'is-selected' : ''}`}
                onClick={() => setSelectedSizeIndex(idx)}
              >
                <span className="print-detail__size-name">{size.label}</span>
                <span className="print-detail__size-dim">{size.dimensions}</span>
                <span className="print-detail__size-price">${size.priceUsd.toLocaleString()} USD</span>
              </button>
            ))}
          </div>

          <div className="print-detail__price-row">
            <span className="print-detail__price">${activeSize.priceUsd.toLocaleString()} USD</span>
            <span className="meta-text">{edition.remaining} of {edition.editionSize} remaining</span>
          </div>

          {submitted ? (
            <div className="print-detail__confirmed" role="status">
              <p>
                Edition inquiry recorded for <strong>{edition.title}</strong> ({activeSize.label})
                via <strong>{email}</strong>. The studio will respond within 48 hours.
              </p>
            </div>
          ) : (
            <form className="print-detail__form" onSubmit={handleRequest}>
              <label htmlFor="print-collector-email" className="visually-hidden">
                Email address for print inquiry
              </label>
              <input
                id="print-collector-email"
                type="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="print-detail__input"
              />
              <Button type="submit" variant="primary">
                Request Edition
              </Button>
            </form>
          )}
        </div>
      </div>
    </article>
  );
}
