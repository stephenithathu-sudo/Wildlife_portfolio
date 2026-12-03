import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { JOURNAL_ESSAYS } from '../data/journal';
import { SITE } from '../data/site';
import './JournalArticlePage.css';

export function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const essay = JOURNAL_ESSAYS.find((item) => item.slug === slug);

  if (!essay) {
    return (
      <section className="container section">
        <p className="eyebrow">Journal</p>
        <h1 className="article-not-found__title">Essay not found</h1>
        <p className="lead-copy article-not-found__copy">
          The story you are looking for is not in this archive.
        </p>
        <Button to="/journal" variant="secondary">
          Return to Journal
        </Button>
      </section>
    );
  }

  const otherEssays = JOURNAL_ESSAYS.filter((item) => item.slug !== essay.slug);

  return (
    <article className="journal-article">
      <header className="container journal-article__header">
        <Link to="/journal" className="journal-article__back">
          ← Back to Journal
        </Link>
        <p className="eyebrow journal-article__eyebrow">
          {essay.category} · {essay.date}
        </p>
        <h1 className="journal-article__title">{essay.title}</h1>
        <p className="lead-copy journal-article__subtitle">{essay.subtitle}</p>
        <p className="meta-text journal-article__byline">
          By {SITE.photographerName} · {essay.location} · {essay.readTime}
        </p>
      </header>

      <div className="container journal-article__hero">
        <EditorialImage
          src={essay.coverImage.src}
          alt={essay.coverImage.alt}
          aspectRatio={essay.coverImage.aspectRatio}
          caption={essay.location}
          priority
        />
      </div>

      <div className="container journal-article__body">
        <div className="reading-column journal-article__prose">
          {essay.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      <section className="section-bordered container" aria-label="Further reading">
        <p className="eyebrow">Further Reading</p>
        <div className="journal-article__more">
          {otherEssays.map((item) => (
            <Link
              key={item.slug}
              to={`/journal/${item.slug}`}
              className="journal-article__more-item"
            >
              <span className="meta-text">{item.date}</span>
              <h3>{item.title}</h3>
              <span className="journal-article__more-link">Read essay →</span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
