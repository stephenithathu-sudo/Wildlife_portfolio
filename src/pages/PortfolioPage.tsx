import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox } from '../components/Lightbox';
import { JOURNAL_ESSAYS } from '../data/journal';
import {
  PHOTOGRAPHS,
  type Photograph,
  type WildlifeCategory,
} from '../data/photographs';
import { SITE } from '../data/site';
import './PortfolioPage.css';

const CATEGORIES: WildlifeCategory[] = [
  'All photographs',
  'Mammals',
  'Birds',
  'Reptiles',
];

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<WildlifeCategory>('All photographs');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const heroPhoto = PHOTOGRAPHS[2]; // Mara lioness wide landscape
  const featuredStory = JOURNAL_ESSAYS[0]; // Understanding the elusive leopard

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All photographs') return PHOTOGRAPHS;
    return PHOTOGRAPHS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const activePhoto: Photograph | null =
    activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null;

  return (
    <div className="portfolio-page">
      {/* SECTION 1 — PORTFOLIO HERO */}
      <section className="portfolio-hero" aria-label="Portfolio introduction">
        <div className="container portfolio-hero__head">
          <p className="eyebrow">The Photography</p>
          <h1 className="portfolio-hero__title">The wild, through my lens.</h1>
          <p className="lead-copy portfolio-hero__sub">
            A collection of moments, encounters and stories from the natural world.
          </p>
        </div>

        <div className="container portfolio-hero__banner">
          <EditorialImage
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            aspectRatio="16 / 9"
            caption={heroPhoto.title}
            meta={heroPhoto.species}
            priority
          />
        </div>
      </section>

      {/* SECTION 2 — INTRODUCTION */}
      <section className="section container" aria-label="Collection scope">
        <div className="portfolio-intro reading-column">
          <p className="lead-copy">
            This collection documents African wildlife in its natural surroundings—from familiar
            savanna mammals to less frequently noticed birds and reptiles. Every frame is made in
            the field through patient observation, keeping both animal and habitat intact.
          </p>
        </div>
      </section>

      {/* SECTION 3 — CATEGORY FILTERS */}
      <section className="container portfolio-controls" aria-label="Wildlife category filter">
        <div
          className="portfolio-filter"
          role="tablist"
          aria-label="Filter photographs by wildlife category"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`portfolio-filter__btn ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
        <span className="meta-text" aria-live="polite">
          Showing {filteredPhotos.length}{' '}
          {filteredPhotos.length === 1 ? 'photograph' : 'photographs'}
        </span>
      </section>

      {/* SECTION 4 — FEATURED GALLERY */}
      <section className="container portfolio-gallery-section" aria-label="Wildlife gallery">
        {filteredPhotos.length === 0 ? (
          <div className="portfolio-empty">
            <p className="eyebrow">{selectedCategory}</p>
            <h2>Plates currently in curation</h2>
            <p className="lead-copy">
              New {selectedCategory.toLowerCase()} photographs from recent field work are currently
              being edited and prepared for this archive.
            </p>
            <Button
              variant="secondary"
              onClick={() => setSelectedCategory('All photographs')}
            >
              Show all photographs
            </Button>
          </div>
        ) : (
          <div className="portfolio-grid">
            {filteredPhotos.map((photo, index) => (
              <article
                key={photo.id}
                className={`portfolio-card ${
                  photo.aspectRatio === '3 / 4' ? 'portfolio-card--portrait' : ''
                }`}
              >
                <EditorialImage
                  src={photo.src}
                  alt={photo.alt}
                  aspectRatio={photo.aspectRatio}
                  priority={index < 2}
                  onClick={() => setActiveIndex(index)}
                />
                <div className="portfolio-card__meta">
                  <div className="portfolio-card__top">
                    <span className="eyebrow">{photo.category}</span>
                  </div>
                  <h2 className="portfolio-card__species">
                    <Link to={`/portfolio/${photo.id}`}>{photo.species}</Link>
                  </h2>
                  <p className="portfolio-card__caption">{photo.caption}</p>
                  <Link to={`/portfolio/${photo.id}`} className="portfolio-card__detail-link">
                    View photograph story →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 5 — FEATURED STORY */}
      <section className="section-bordered container" aria-labelledby="featured-story-heading">
        <div className="portfolio-story">
          <div className="portfolio-story__media">
            <EditorialImage
              src={featuredStory.coverImage.src}
              alt={featuredStory.coverImage.alt}
              aspectRatio={featuredStory.coverImage.aspectRatio}
              caption={featuredStory.location}
            />
          </div>
          <div className="portfolio-story__copy">
            <p className="eyebrow">Featured Story · {featuredStory.category}</p>
            <h2 id="featured-story-heading">{featuredStory.title}</h2>
            <p className="lead-copy">{featuredStory.excerpt}</p>
            <p>
              Field notes and patience often matter more than camera settings. Knowing when to
              switch off the vehicle and listen to the woodland allows natural behaviour to unfold
              without disturbance.
            </p>
            <div className="portfolio-story__cta">
              <Button to={`/journal/${featuredStory.slug}`} variant="primary">
                Read the story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — PRINT CTA */}
      <section className="section-bordered container" aria-labelledby="portfolio-print-heading">
        <div className="portfolio-print-cta">
          <div className="portfolio-print-cta__text">
            <p className="eyebrow">{SITE.printCollectionName}</p>
            <h2 id="portfolio-print-heading">
              Some moments deserve a place beyond the screen.
            </h2>
            <p className="lead-copy">
              Selected photographs from this portfolio are offered as signed archival digital
              prints on museum-grade cotton rag paper.
            </p>
          </div>
          <Button to="/prints" variant="primary">
            Explore available prints
          </Button>
        </div>
      </section>

      <Lightbox
        photograph={activePhoto}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
          )
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev === null ? null : (prev + 1) % filteredPhotos.length
          )
        }
      />
    </div>
  );
}
