import { useMemo, useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { PageIntro } from '../components/PageIntro';
import { FIELD_NOTES } from '../data/fieldNotes';
import './FieldNotesPage.css';

export function FieldNotesPage() {
  const topics = useMemo(
    () => ['All Topics', ...Array.from(new Set(FIELD_NOTES.map((n) => n.topic)))],
    []
  );
  const [selectedTopic, setSelectedTopic] = useState('All Topics');

  const visibleNotes = useMemo(() => {
    if (selectedTopic === 'All Topics') return FIELD_NOTES;
    return FIELD_NOTES.filter((note) => note.topic === selectedTopic);
  }, [selectedTopic]);

  return (
    <div className="field-notes-page">
      <PageIntro
        eyebrow="Wildlife Education"
        title="Field Notes"
        lead="Accessible natural history observations from daily guiding—written to help travellers, students, and fellow guides read animal behaviour and habitat cues."
      />

      <section className="container field-notes-controls" aria-label="Filter field notes">
        <div className="field-notes-filter" role="tablist" aria-label="Field note topics">
          {topics.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={active}
                className={`field-notes-filter__btn ${active ? 'is-active' : ''}`}
                onClick={() => setSelectedTopic(topic)}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </section>

      <section className="container field-notes-list" aria-label="Field observations">
        {visibleNotes.map((note) => (
          <article key={note.id} id={note.id} className="field-note">
            <div className="field-note__meta-col">
              <p className="eyebrow">
                {note.number} · {note.topic}
              </p>
              <dl className="field-note__facts">
                <div>
                  <dt>Species</dt>
                  <dd>{note.species}</dd>
                </div>
                <div>
                  <dt>Region</dt>
                  <dd>{note.region}</dd>
                </div>
                <div>
                  <dt>Season / Timing</dt>
                  <dd>{note.season}</dd>
                </div>
              </dl>
            </div>

            <div className="field-note__content-col">
              <h2 className="field-note__title">{note.title}</h2>
              <p className="lead-copy field-note__summary">{note.summary}</p>
              <p className="field-note__observation">{note.observation}</p>

              <div className="field-note__takeaway">
                <span className="eyebrow">In the Field</span>
                <p>{note.guideTakeaway}</p>
              </div>

              {note.relatedImage && (
                <div className="field-note__image">
                  <EditorialImage
                    src={note.relatedImage.src}
                    alt={note.relatedImage.alt}
                    aspectRatio={note.relatedImage.aspectRatio}
                    meta={note.region}
                  />
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
