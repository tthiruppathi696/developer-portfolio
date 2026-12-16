import { useState } from 'react';
import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import '../styles/Resume.css';

export default function Resume({ resumeAvailable, checkingResume }) {
  const [message, setMessage] = useState('');
  const { resume, about } = profile;

  const handleClick = (event) => {
    if (resumeAvailable) return;
    event.preventDefault();
    setMessage('No resume file is present at public/resume.pdf yet. Add your PDF there to enable downloads.');
  };

  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="section-head">
          <span className="label label--accent">04 / Experience &amp; Resume</span>
          <h2 className="section-title reveal">
            Learning. Building. <em>Growing.</em>
          </h2>
        </div>

        <div className="resume">
          <div className="resume__lead reveal">
            <p>{resume.summary}</p>

            <div className="resume__cta">
              {resumeAvailable ? (
                <a href={resume.pdfPath} download={resume.fileName} className="btn">
                  <Download size={15} /> Download Resume
                </a>
              ) : (
                <button type="button" className="btn btn--ghost" onClick={handleClick}>
                  <Download size={15} /> Download Resume
                </button>
              )}
              {!checkingResume && !resumeAvailable && (
                <p className="resume__hint">
                  Place your PDF at <code>public/resume.pdf</code> to enable downloads.
                </p>
              )}
              {message && <p className="note" role="status">{message}</p>}
            </div>
          </div>

          <div className="resume__details">
            <section className="resume__block reveal">
              <h3 className="label">Education</h3>
              <p className="resume__big">{about.education.degree}</p>
              <p>{about.education.institution}</p>
              <p className="resume__small">{about.education.period} · {about.education.location}</p>
            </section>

            <section className="resume__block reveal">
              <h3 className="label">Technical background</h3>
              <dl className="resume__skills">
                {resume.skillsSummary.map((group) => (
                  <div key={group.label}>
                    <dt>{group.label}</dt>
                    <dd>{group.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="resume__block reveal">
              <h3 className="label">Project highlights</h3>
              <ol className="resume__projects">
                {projects.map((p, i) => (
                  <li key={p.id ?? p.title}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {p.title}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}