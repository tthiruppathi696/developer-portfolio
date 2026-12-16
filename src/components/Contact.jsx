import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { submitContactMessage, validateContactForm } from '../services/contactService';
import '../styles/Contact.css';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
  { name: 'subject', label: 'Subject', type: 'text', placeholder: 'Project inquiry or opportunity' },
];

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const { contact, social } = profile;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitState(null);

    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitState({
        type: 'error',
        title: 'Please check the form fields',
        message: 'Fix the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const result = await submitContactMessage(formData);
      setSubmitState({ type: result.delivered ? 'success' : 'info', title: result.title, message: result.message });
      if (result.delivered) setFormData(INITIAL_FORM);
    } catch {
      setSubmitState({
        type: 'error',
        title: 'Submission unavailable',
        message: 'Could not process the form right now. Please use the direct email link.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head">
          <span className="label label--accent">05 / Get In Touch</span>
          <h2 className="section-title reveal">
            Have an idea?
            <br />
            <em>Let&rsquo;s build something meaningful.</em>
          </h2>
        </div>

        <div className="contact">
          <aside className="contact__info reveal">
            <p className="contact__note">{contact.responseNote}</p>

            <ul className="contact__channels">
              <li>
                <span className="label">Email</span>
                <div className="contact__email">
                  {contact.isEmailPlaceholder ? (
                    <span>{contact.email}</span>
                  ) : (
                    <a href={`mailto:${contact.email}`} className="link-arrow">{contact.email}</a>
                  )}
                  {!contact.isEmailPlaceholder && (
                    <button type="button" onClick={handleCopy} className="contact__copy" aria-label="Copy email address">
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  )}
                </div>
              </li>
              {social.githubUrl && (
                <li>
                  <span className="label">GitHub</span>
                  <a href={social.githubUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {social.githubDisplay} <ArrowUpRight size={13} />
                  </a>
                </li>
              )}
              {social.linkedinUrl && (
                <li>
                  <span className="label">LinkedIn</span>
                  <a href={social.linkedinUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {social.linkedinDisplay} <ArrowUpRight size={13} />
                  </a>
                </li>
              )}
              <li>
                <span className="label">Location</span>
                <span>{contact.location}</span>
              </li>
            </ul>
          </aside>

          <form className="contact__form reveal" onSubmit={handleSubmit} noValidate>
            {FIELDS.map((f) => (
              <div className="field" key={f.name}>
                <label htmlFor={`contact-${f.name}`}>{f.label}</label>
                <input
                  id={`contact-${f.name}`}
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  value={formData[f.name]}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors[f.name])}
                  aria-describedby={errors[f.name] ? `error-${f.name}` : undefined}
                  required
                />
                {errors[f.name] && (
                  <span id={`error-${f.name}`} className="field__error" role="alert">{errors[f.name]}</span>
                )}
              </div>
            ))}

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                required
              />
              {errors.message && (
                <span id="error-message" className="field__error" role="alert">{errors.message}</span>
              )}
            </div>

            {submitState && (
              <div className={`contact__status contact__status--${submitState.type}`} role="status" aria-live="polite">
                <strong>{submitState.title}</strong>
                <span>{submitState.message}</span>
              </div>
            )}

            <div>
              <button type="submit" className="btn" disabled={isSubmitting}>
                <Send size={15} /> {isSubmitting ? 'Validating...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}