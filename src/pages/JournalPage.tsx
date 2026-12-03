import { ArticlePreview } from '../components/ArticlePreview';
import { PageIntro } from '../components/PageIntro';
import { JOURNAL_ESSAYS } from '../data/journal';
import './JournalPage.css';

export function JournalPage() {
  return (
    <div className="journal-page">
      <PageIntro
        eyebrow="Essays & Stories"
        title="Journal"
        lead="Long-form visual essays and reflections on guiding, wildlife behaviour, and community conservation across Kenya."
      />

      <section className="container journal-list" aria-label="Journal essays">
        {JOURNAL_ESSAYS.map((essay, idx) => (
          <div key={essay.slug} className="journal-list__item">
            <ArticlePreview
              to={`/journal/${essay.slug}`}
              eyebrow={`${essay.category} · ${essay.date}`}
              title={essay.title}
              excerpt={essay.excerpt}
              meta={`${essay.location} · ${essay.readTime}`}
              image={essay.coverImage}
              layout={idx === 0 ? 'horizontal' : 'horizontal'}
            />
          </div>
        ))}
      </section>
    </div>
  );
}
