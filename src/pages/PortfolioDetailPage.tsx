import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { PHOTOGRAPHS, type Photograph } from '../data/photographs';
import { PRINT_EDITIONS } from '../data/prints';
import { SITE } from '../data/site';
import './PortfolioDetailPage.css';

function getRelatedPhotographs(current: Photograph): Photograph[] {
  const sameCategory = PHOTOGRAPHS.filter(
    (item) => item.id !== current.id && item.category === current.category
  );
  if (sameCategory.length >= 3) {
    return sameCategory.slice(0, 3);
  }
  const others = PHOTOGRAPHS.filter(
    (item) => item.id !== current.id && item.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, 3);
}

export function PortfolioDetailPage() {
  const { id } = useParams<{ id: string }>();
  const index = PHOTOGRAPHS.findIndex((p) => p.id === id);
  const photo = index !== -1 ? PHOTOGRAPHS[index] : null;

  if (!photo) {
    return (
      <section className="container section">
        <p className="eyebrow">Portfolio</p>
        <h1 className="detail-not-found__title">Photograph not found</h1>
        <Button to="/portfolio" variant="secondary">
          Back to portfolio
        </Button>
      </section>
    );
  }

  const prevPhoto = PHOTOGRAPHS[(index - 1 + PHOTOGRAPHS.length) % PHOTOGRAPHS.length];
  const nextPhoto = PHOTOGRAPHS[(index + 1) % PHOTOGRAPHS.length];
  const matchingPrint = PRINT_EDITIONS.find((p) => p.photographSrc === photo.src);
  const relatedPhotos = getRelatedPhotographs(photo);

  const exifEntries = photo.exif
    ? [
        { label: 'Camera', value: photo.exif.camera },
        { label: 'Lens', value: photo.exif.lens },
        { label: 'Focal length', value: photo.exif.focalLength },
        { label: 'Aperture', value: photo.exif.aperture },
        { label: 'Shutter speed', value: photo.exif.shutterSpeed },
        { label: 'ISO', value: photo.exif.iso },
      ].filter((entry): entry is { label: string; value: string } => Boolean(entry.value))
    : [];

  return (
    <article className="portfolio-detail">
      {/* SECTION 7 (Top Back Link) */}
      <div className="container portfolio-detail__top">
        <Link to="/portfolio" className="portfolio-detail__back">
          ← Back to portfolio
        </Link>
        <span className="meta-text">{photo.category}</span>
      </div>

      {/* SECTION 1 — IMAGE (Original aspect ratio, no decorative framing) */}
      <section className="container portfolio-detail__stage" aria-label={photo.title}>
        <EditorialImage
          src={photo.src}
          alt={photo.alt}
          aspectRatio={photo.aspectRatio}
          priority
        />
      </section>

      {/* SECTION 2 — PHOTOGRAPH INFORMATION & SECTION 3 — STORY BEHIND THE IMAGE */}
      <section className="container portfolio-detail__content">
        <div className="portfolio-detail__grid">
          <aside className="portfolio-detail__info" aria-label="Photograph information">
            <p className="eyebrow">{photo.category}</p>
            <h1 className="portfolio-detail__title">{photo.title}</h1>

            <dl className="portfolio-detail__meta">
              <div>
                <dt>Species</dt>
                <dd>{photo.species}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{photo.category}</dd>
              </div>
              {photo.location && (
                <div>
                  <dt>Location</dt>
                  <dd>{photo.location}</dd>
                </div>
              )}
              {photo.date && (
                <div>
                  <dt>Date</dt>
                  <dd>{photo.date}</dd>
                </div>
              )}
              <div>
                <dt>Photographer</dt>
                <dd>{SITE.photographerName}</dd>
              </div>
            </dl>
          </aside>

          <div className="portfolio-detail__story reading-column">
            <p className="eyebrow">Field Narrative</p>
            <h2>The story behind the frame.</h2>
            <p className="lead-copy">{photo.caption}</p>
            <p>{photo.fieldContext}</p>
          </div>
        </div>
      </section>

      {/* SECTION 4 — PHOTOGRAPH DETAILS (Rendered only when EXIF metadata is supplied) */}
      {exifEntries.length > 0 && (
        <section className="section-bordered container" aria-labelledby="exif-heading">
          <div className="portfolio-detail__exif-wrap">
            <p className="eyebrow" id="exif-heading">
              Photograph Details
            </p>
            <dl className="portfolio-detail__exif-grid">
              {exifEntries.map((entry) => (
                <div key={entry.label} className="portfolio-detail__exif-item">
                  <dt>{entry.label}</dt>
                  <dd>{entry.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* SECTION 6 — PRINT AVAILABILITY */}
      {matchingPrint && (
        <section className="section-bordered container" aria-label="Print availability">
          <div className="portfolio-detail__print-banner">
            <div>
              <p className="eyebrow">{SITE.printCollectionName}</p>
              <h2 className="portfolio-detail__print-heading">
                Available as a digital art print.
              </h2>
              <p className="meta-text">
                {matchingPrint.paper} · Edition of {matchingPrint.editionSize}
              </p>
            </div>
            <Button to={`/prints/${matchingPrint.id}`} variant="primary">
              View print
            </Button>
          </div>
        </section>
      )}

      {/* SECTION 5 — RELATED PHOTOGRAPHS */}
      <section className="section-bordered container" aria-labelledby="related-heading">
        <div className="portfolio-detail__related-head">
          <p className="eyebrow">Related Photographs</p>
          <h2 id="related-heading">More from the archive</h2>
        </div>

        <div className="portfolio-detail__related-grid">
          {relatedPhotos.map((item) => (
            <Link
              key={item.id}
              to={`/portfolio/${item.id}`}
              className="portfolio-detail__related-card"
            >
              <EditorialImage
                src={item.src}
                alt={item.alt}
                aspectRatio={item.aspectRatio}
                caption={item.title}
                meta={item.species}
              />
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 7 — NAVIGATION */}
      <nav className="container portfolio-detail__pager" aria-label="Photograph navigation">
        <Link to={`/portfolio/${prevPhoto.id}`} className="portfolio-detail__pager-link">
          <span className="eyebrow">← Previous photograph</span>
          <span className="portfolio-detail__pager-title">{prevPhoto.title}</span>
        </Link>

        <Link to="/portfolio" className="portfolio-detail__pager-center">
          Back to portfolio
        </Link>

        <Link
          to={`/portfolio/${nextPhoto.id}`}
          className="portfolio-detail__pager-link portfolio-detail__pager-link--next"
        >
          <span className="eyebrow">Next photograph →</span>
          <span className="portfolio-detail__pager-title">{nextPhoto.title}</span>
        </Link>
      </nav>
    </article>
  );
}
