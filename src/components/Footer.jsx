import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import '../styles/Footer.css';

export default function Footer() {
  const { social, contact } = profile;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <p className="footer__name">
            {profile.name}
            <span>Full-Stack Developer</span>
          </p>

          <nav className="footer__links" aria-label="Footer">
            {social.githubUrl && <a href={social.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>}
            {social.linkedinUrl && <a href={social.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
            {!contact.isEmailPlaceholder && <a href={`mailto:${contact.email}`}>Email</a>}
          </nav>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} {profile.name} All rights reserved.</p>
          <a href="#home" className="link-arrow">Back to top <ArrowUp size={13} /></a>
        </div>
      </div>
    </footer>
  );
}