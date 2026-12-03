import { useState } from 'react';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { PageIntro } from '../components/PageIntro';
import { PRINT_EDITIONS, type PrintEdition } from '../data/prints';
import { SITE } from '../data/site';
import './PrintShopPage.css';

export function PrintShopPage() {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    PRINT_EDITIONS.forEach((p) => {
      initial[p.id] = 0;
    });
    return initial;
  });

  const [requestedPrint, setRequestedPrint] = useState<{
    edition: PrintEdition;
    sizeLabel: string;
    dimensions: string;
    priceUsd: number;
  } | null>(null);

  const [collectorEmail, setCollectorEmail] = useState('');
  const [collectorSubmitted, setCollectorSubmitted] = useState(false);

  const handleSizeSelect = (printId: string, sizeIndex: number) => {
    setSelectedSizes((prev) => ({ ...prev, [printId]: sizeIndex }));
  };

  const handleRequestEdition = (edition: PrintEdition) => {
    const idx = selectedSizes[edition.id] ?? 0;
    const size = edition.sizes[idx] ?? edition.sizes[0];
    setRequestedPrint({
      edition,
      sizeLabel: size.label,
      dimensions: size.dimensions,
      priceUsd: size.priceUsd,
    });
    setCollectorSubmitted(false);
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collectorEmail.trim()) return;
    setCollectorSubmitted(true);
  };

  return (
    <div className="print-shop-page">
      <PageIntro
        eyebrow={SITE.printCollectionName}
        title="Archival Print Shop"
        lead="Signed, numbered pigment prints on Hahnemühle Photo Rag paper. Editions are strictly limited and printed to order in Nairobi, with ten percent of each sale supporting community conservancy patrols."
      />

      <section className="container print-specs" aria-label="Print specifications">
        <div className="print-specs__item">
          <span className="eyebrow">Paper &amp; Ink</span>
          <p>Hahnemühle Photo Rag 308gsm with archival pigment inks rated for 100+ years.</p>
        </div>
        <div className="print-specs__item">
          <span className="eyebrow">Authentication</span>
          <p>Hand-signed, titled, and edition-numbered in pencil with a field certificate.</p>
        </div>
        <div className="print-specs__item">
          <span className="eyebrow">Dispatch</span>
          <p>Shipped worldwide in archival tubes, or framed in untreated Kenyan cedar on request.</p>
        </div>
      </section>

      {requestedPrint && (
        <section
          className="container print-inquiry-banner"
          aria-live="polite"
          aria-label="Edition reservation inquiry"
        >
          <div className="print-inquiry-banner__inner">
            <div>
              <p className="eyebrow">Edition Inquiry</p>
              <h3>
                {requestedPrint.edition.title} — {requestedPrint.sizeLabel} (
                {requestedPrint.dimensions})
              </h3>
              <p className="meta-text">
                Listed at ${requestedPrint.priceUsd.toLocaleString()} USD · Unframed archival print
              </p>
            </div>

            {collectorSubmitted ? (
              <div className="print-inquiry-banner__confirmed">
                <p>
                  Thank you. Your edition hold request for{' '}
                  <strong>{requestedPrint.edition.title}</strong> has been recorded for{' '}
                  <strong>{collectorEmail}</strong>. The studio replies within 48 hours with
                  shipping and framing options.
                </p>
                <Button
                  variant="text"
                  onClick={() => {
                    setRequestedPrint(null);
                    setCollectorEmail('');
                    setCollectorSubmitted(false);
                  }}
                >
                  Dismiss
                </Button>
              </div>
            ) : (
              <form className="print-inquiry-form" onSubmit={handleReserveSubmit}>
                <label htmlFor="collector-email" className="visually-hidden">
                  Your email address
                </label>
                <input
                  id="collector-email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={collectorEmail}
                  onChange={(e) => setCollectorEmail(e.target.value)}
                  className="print-inquiry-form__input"
                />
                <Button type="submit" variant="primary">
                  Request Availability
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setRequestedPrint(null)}
                >
                  Cancel
                </Button>
              </form>
            )}
          </div>
        </section>
      )}

      <section className="container print-catalogue" aria-label="Available print editions">
        {PRINT_EDITIONS.map((edition) => {
          const activeSizeIndex = selectedSizes[edition.id] ?? 0;
          const activeSize = edition.sizes[activeSizeIndex] ?? edition.sizes[0];

          return (
            <article key={edition.id} className="print-item">
              <div className="print-item__media">
                <div className="print-item__mat">
                  <EditorialImage
                    src={edition.photographSrc}
                    alt={edition.photographAlt}
                    aspectRatio={edition.aspectRatio}
                  />
                </div>
              </div>

              <div className="print-item__details">
                <div className="print-item__top">
                  <p className="eyebrow">{edition.location}</p>
                  <span className="meta-text">
                    Edition of {edition.editionSize} · {edition.remaining} remaining
                  </span>
                </div>

                <h2 className="print-item__title">{edition.title}</h2>
                <p className="meta-text print-item__paper">{edition.paper}</p>
                <p className="print-item__note">{edition.storyNote}</p>

                <div className="print-item__sizes" role="group" aria-label={`Select size for ${edition.title}`}>
                  {edition.sizes.map((size, idx) => {
                    const selected = idx === activeSizeIndex;
                    return (
                      <button
                        key={size.label}
                        type="button"
                        aria-pressed={selected}
                        className={`print-size-btn ${selected ? 'is-selected' : ''}`}
                        onClick={() => handleSizeSelect(edition.id, idx)}
                      >
                        <span className="print-size-btn__label">{size.label}</span>
                        <span className="print-size-btn__dim">{size.dimensions}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="print-item__purchase">
                  <div>
                    <span className="print-item__price">
                      ${activeSize.priceUsd.toLocaleString()} USD
                    </span>
                    <span className="meta-text">Unframed · Worldwide dispatch</span>
                  </div>
                  <Button variant="primary" onClick={() => handleRequestEdition(edition)}>
                    Request Edition
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
