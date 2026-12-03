import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { JOURNAL_ESSAYS } from '../data/journal';
import { PHOTOGRAPHS, PORTRAIT_ASSET } from '../data/photographs';
import { PRINT_EDITIONS } from '../data/prints';
import { SITE } from '../data/site';
import './HomePage.css';

export function HomePage() {
  const heroPhoto = PHOTOGRAPHS[0];
  const featuredPlates = [
    PHOTOGRAPHS[1], // 3/4 portrait leopard
    PHOTOGRAPHS[2], // 3/2 landscape lioness
    PHOTOGRAPHS[3], // 3/2 landscape Grevy's zebra
    PHOTOGRAPHS[5], // 16/9 wide Lake Nakuru pelicans
  ];
  const fieldExperiencePhoto = PHOTOGRAPHS[4]; // Laikipia wild dogs at dawn
  const printHighlights = PRINT_EDITIONS.slice(0, 3);
  const instagramMoments = [
    PHOTOGRAPHS[2],
    PHOTOGRAPHS[1],
    PHOTOGRAPHS[3],
    PHOTOGRAPHS[4],
  ];

  return (
    <div className="home-page">
      {/* SECTION 2 — HERO */}
      <section className="home-hero" aria-label="Introduction">
        <div className="home-hero__canvas">
          <img
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            className="home-hero__img"
            loading="eager"
            decoding="sync"
          />
          <div className="home-hero__scrim" aria-hidden="true" />
          <div className="container home-hero__overlay">
            <div className="home-hero__content">
              <h1 className="home-hero__headline">
                Beyond the photograph, there is a story worth knowing.
              </h1>
              <p className="home-hero__sub">
                Discover the natural world through wildlife photography, first-hand experiences and
                stories from the field.
              </p>
              <div className="home-hero__actions">
                <Link to="/portfolio" className="home-hero__btn home-hero__btn--primary">
                  Explore my work
                </Link>
                <Link to="/about" className="home-hero__btn home-hero__btn--secondary">
                  Discover my story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — INTRODUCTION */}
      <section className="section container" aria-labelledby="intro-heading">
        <div className="home-intro">
          <div className="home-intro__media">
            <EditorialImage
              src={PORTRAIT_ASSET.src}
              alt={PORTRAIT_ASSET.alt}
              aspectRatio={PORTRAIT_ASSET.aspectRatio}
              caption={SITE.photographerName}
              meta={SITE.location}
            />
          </div>

          <div className="home-intro__copy">
            <p className="eyebrow">A perspective shaped by the wild</p>
            <h2 id="intro-heading">
              Photography is how I share what the wild has taught me.
            </h2>
            <p className="lead-copy">
              I am a Kenyan wildlife photographer and field guide documenting the beauty,
              behaviour and stories of the natural world. My work is shaped by time spent observing
              wildlife and experiencing the wilderness first-hand.
            </p>
            <div className="home-intro__cta">
              <Button to="/about" variant="secondary">
                More about my journey
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — FEATURED PHOTOGRAPHY */}
      <section className="section-bordered container" aria-labelledby="featured-heading">
        <div className="home-section-head home-section-head--split">
          <div className="home-section-head__left">
            <p className="eyebrow">Featured Photography</p>
            <h2 id="featured-heading">The wild, through my lens.</h2>
            <p className="home-section-head__desc">
              A curated selection capturing wildlife, natural behaviour, and quiet moments across
              Kenya’s savanna, woodland, and wetland landscapes.
            </p>
          </div>
          <Button to="/portfolio" variant="text">
            Explore the portfolio →
          </Button>
        </div>

        <div className="home-gallery">
          {featuredPlates.map((plate, idx) => (
            <Link
              key={plate.id}
              to={`/portfolio/${plate.id}`}
              className={`home-gallery__item home-gallery__item--${idx + 1}`}
            >
              <EditorialImage
                src={plate.src}
                alt={plate.alt}
                aspectRatio={plate.aspectRatio}
                caption={plate.title}
                meta={plate.species.split(' — ')[1] ?? plate.species}
              />
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5 — FIELD EXPERIENCE */}
      <section className="section-bordered container" aria-labelledby="field-heading">
        <div className="home-field">
          <div className="home-field__copy">
            <p className="eyebrow">Field Guiding &amp; Observation</p>
            <h2 id="field-heading">Beyond the lens, out in the field.</h2>
            <p className="lead-copy">
              Before I ever raise a camera, I work as an independent field guide—reading wind
              direction, listening to alarm calls in riverine trees, and giving wild animals the
              space to move on their own terms.
            </p>
            <p>
              Direct, unhurried observation shapes every frame I make. Knowing when to switch off
              the engine and wait reveals patterns of behaviour that no hurried drive can offer.
            </p>
            <div className="home-field__cta">
              <Button to="/field-notes" variant="primary">
                Explore field notes
              </Button>
            </div>
          </div>

          <div className="home-field__media">
            <EditorialImage
              src={fieldExperiencePhoto.src}
              alt={fieldExperiencePhoto.alt}
              aspectRatio={fieldExperiencePhoto.aspectRatio}
              caption="Dawn observation on the Laikipia granite kopjes"
              meta={fieldExperiencePhoto.location}
            />
          </div>
        </div>
      </section>

      {/* SECTION 6 — JOURNAL HIGHLIGHTS */}
      <section className="section-bordered container" aria-labelledby="journal-heading">
        <div className="home-section-head home-section-head--split">
          <div>
            <p className="eyebrow">The Journal</p>
            <h2 id="journal-heading">Stories that bring the wild closer.</h2>
          </div>
          <Button to="/journal" variant="text">
            Visit the journal →
          </Button>
        </div>

        <div className="home-journal-grid">
          {JOURNAL_ESSAYS.slice(0, 3).map((essay) => (
            <article key={essay.slug} className="home-journal-item">
              <Link
                to={`/journal/${essay.slug}`}
                className="home-journal-item__media"
                aria-label={essay.title}
              >
                <EditorialImage
                  src={essay.coverImage.src}
                  alt={essay.coverImage.alt}
                  aspectRatio="3 / 2"
                />
              </Link>
              <p className="eyebrow home-journal-item__cat">{essay.category}</p>
              <h3 className="home-journal-item__title">
                <Link to={`/journal/${essay.slug}`}>{essay.title}</Link>
              </h3>
              <p className="home-journal-item__excerpt">{essay.excerpt}</p>
              <Link to={`/journal/${essay.slug}`} className="home-journal-item__link">
                Read story →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 7 — PRINT COLLECTION */}
      <section className="section-bordered container" aria-labelledby="prints-heading">
        <div className="home-section-head home-section-head--split">
          <div className="home-section-head__left">
            <p className="eyebrow">{SITE.printCollectionName}</p>
            <h2 id="prints-heading">Bring a piece of the wild into your space.</h2>
            <p className="home-section-head__desc">
              Selected photographs offered as signed archival fine-art prints on museum-grade
              cotton rag paper.
            </p>
          </div>
          <Button to="/prints" variant="text">
            Explore the print collection →
          </Button>
        </div>

        <div className="home-prints-grid">
          {printHighlights.map((edition) => {
            const startingPrice = edition.sizes[0]?.priceUsd ?? 420;
            return (
              <Link
                key={edition.id}
                to={`/prints/${edition.id}`}
                className="home-print-item"
              >
                <div className="home-print-item__mat">
                  <EditorialImage
                    src={edition.photographSrc}
                    alt={edition.photographAlt}
                    aspectRatio="3 / 2"
                  />
                </div>
                <div className="home-print-item__meta">
                  <h3 className="home-print-item__title">{edition.title}</h3>
                  <span className="home-print-item__price">
                    From ${startingPrice.toLocaleString()} USD
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 8 — INSTAGRAM */}
      <section className="section-bordered container" aria-labelledby="instagram-heading">
        <div className="home-section-head home-section-head--split">
          <div>
            <p className="eyebrow">Field Dispatches</p>
            <h2 id="instagram-heading">More moments from the wild.</h2>
          </div>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="ui-btn ui-btn--text"
          >
            Instagram ({SITE.instagramHandle}) →
          </a>
        </div>

        <div className="home-ig-grid">
          {instagramMoments.map((photo) => (
            <a
              key={photo.id}
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="home-ig-item"
              aria-label={`View ${photo.title} on Instagram`}
            >
              <EditorialImage
                src={photo.src}
                alt={photo.alt}
                aspectRatio="3 / 2"
              />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
