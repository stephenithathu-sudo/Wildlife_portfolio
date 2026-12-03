import { useState } from 'react';
import { Button } from '../components/Button';
import { PageIntro } from '../components/PageIntro';
import { SITE } from '../data/site';
import './ContactPage.css';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: 'Private Guiding & Photographic Safari',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !form.email.includes('@')) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (form.message.trim().length < 12) {
      nextErrors.message = 'Please share a brief note about your inquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <PageIntro
        eyebrow="Inquiries & Guiding"
        title="Contact"
        lead="For private conservancy guiding, editorial assignments, wildlife education talks, or archival print inquiries."
      />

      <section className="section container">
        <div className="contact-layout">
          <div className="contact-info">
            <div className="contact-info__block">
              <p className="eyebrow">Field Base</p>
              <h3>{SITE.location}</h3>
              <p className="meta-text">
                Independent wildlife photographer &amp; field guide. When in the bush, replies may
                take 48–72 hours.
              </p>
            </div>

            <div className="contact-info__block">
              <p className="eyebrow">Direct Studio Email</p>
              <p className="contact-info__email">{SITE.email}</p>
            </div>

            <div className="contact-info__block">
              <p className="eyebrow">Areas of Work</p>
              <ul className="contact-info__list">
                <li>Private photographic &amp; natural history guiding</li>
                <li>Editorial &amp; conservation storytelling assignments</li>
                <li>Signed archival editions via {SITE.printCollectionName}</li>
                <li>Field workshops &amp; school conservation talks</li>
              </ul>
            </div>
          </div>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success" role="status">
                <p className="eyebrow">Message Recorded</p>
                <h2>Thank you, {form.name}.</h2>
                <p>
                  Your inquiry regarding <strong>{form.subject}</strong> has been prepared. As
                  this portfolio runs without a live mail server, please also feel free to reach
                  out directly at <strong>{SITE.email}</strong>.
                </p>
                <div className="contact-success__action">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setErrors({});
                      setSubmitted(false);
                    }}
                  >
                    Send Another Note
                  </Button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="contact-error">{errors.name}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="contact-error">{errors.email}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">Inquiry Type</label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    <option value="Private Guiding & Photographic Safari">
                      Private Guiding &amp; Photographic Safari
                    </option>
                    <option value="Editorial Commission">Editorial Commission</option>
                    <option value="Archival Print Acquisition">Archival Print Acquisition</option>
                    <option value="Wildlife Education / Speaking">
                      Wildlife Education / Speaking
                    </option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="contact-error">{errors.message}</span>}
                </div>

                <div className="contact-form__submit">
                  <Button type="submit" variant="primary">
                    Send Inquiry
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
