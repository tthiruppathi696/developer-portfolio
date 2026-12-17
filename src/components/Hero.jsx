import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';
import '../styles/Hero.css';

export default function Hero({ resumeAvailable }) {
  const [feedback, setFeedback] = useState('');

  const handleResumeClick = (event) => {
    if (resumeAvailable) return;
    event.preventDefault();
    setFeedback('Resume PDF not found at public/resume.pdf yet. Taking you to the Resume section.');
    document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
  };

  const { social, contact } = profile;

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__top reveal">
          <span className="label">Portfolio / Full-Stack Developer</span>
          <span className="hero__rule" aria-hidden="true" />
          <span className="label">{new Date().getFullYear()}</span>
        </div>

        <h1 className="hero__title">
          <span className="hero__line reveal" style={{ '--d': '80ms' }}>Building digital</span>
          <span className="hero__line reveal" style={{ '--d': '180ms' }}>experiences.</span>
          <span className="hero__line hero__line--sub reveal" style={{ '--d': '300ms' }}>
            One idea at a time.
          </span>
        </h1>

        <div className="hero__lower">
          <aside className="hero__meta reveal" style={{ '--d': '400ms' }}>
            <dl>
              <div><dt className="label">Based in</dt><dd>{contact.location}</dd></div>
              <div><dt className="label">Focus</dt><dd>React · Java · Python</dd></div>
              <div><dt className="label">Stack</dt><dd>Node.js, Spring Boot, REST APIs</dd></div>
            </dl>
          </aside>

          <div className="hero__intro reveal" style={{ '--d': '480ms' }}>
            <p className="hero__lead">
              I&rsquo;m {profile.name} &mdash; a Full-Stack Developer interested in building practical
              applications and solving real-world problems through technology.
            </p>

            <div className="hero__actions">
              <a href="#work" className="btn">
                Explore My Work <ArrowDown size={15} />
              </a>
              <a
                href={resumeAvailable ? profile.resume.pdfPath : '#resume'}
                download={resumeAvailable ? profile.resume.fileName : undefined}
                onClick={handleResumeClick}
                className="btn btn--ghost"
              >
                <Download size={15} /> Download Resume
              </a>
            </div>

            <div className="hero__links">
              {social.githubUrl && (
                <a href={social.githubUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  <Github size={14} /> GitHub <ArrowUpRight size={13} />
                </a>
              )}
              {social.linkedinUrl && (
                <a href={social.linkedinUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  <Linkedin size={14} /> LinkedIn <ArrowUpRight size={13} />
                </a>
              )}
            </div>

            {feedback && <p className="note" role="status">{feedback}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}