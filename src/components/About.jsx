import { profile } from '../data/profile';
import '../styles/About.css';

const INTRO = [
  "I'm an aspiring Full-Stack Developer interested in creating meaningful digital experiences.",
  'My development journey involves exploring frontend development, Java programming, databases, REST APIs and backend technologies.',
  'I enjoy learning new technologies, solving programming challenges and building applications that address real-world problems.',
  "I'm continuously improving my skills and working towards becoming a confident software developer.",
];

export default function About() {
  const { about } = profile;

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <span className="label label--accent">01 / About</span>
          <h2 className="section-title reveal">
            The person <em>behind</em> the code.
          </h2>
        </div>

        <div className="about__grid">
          <div className="about__story reveal">
            <p className="about__lead">{INTRO[0]}</p>
            <div className="about__cols">
              {INTRO.slice(1).map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>

          <aside className="about__side">
            <div className="about__block reveal">
              <h3 className="label">Education</h3>
              <p className="about__big">{about.education.degree}</p>
              <p>{about.education.institution}</p>
              <p className="about__small">
                {about.education.period} · {about.education.location}
              </p>
            </div>

            <div className="about__block reveal">
              <h3 className="label">Career interests</h3>
              <ul className="about__list">
                {about.interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>

            <div className="about__block reveal">
              <h3 className="label">Currently learning</h3>
              <p>{about.currentFocus}</p>
            </div>
          </aside>
        </div>

        <div className="about__journey">
          <h3 className="label reveal">Development journey</h3>
          <ol className="about__steps">
            {about.journey.map((step, i) => (
              <li key={step.stage} className="about__step reveal" style={{ '--d': `${i * 90}ms` }}>
                <span className="about__stage">{step.stage}</span>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}