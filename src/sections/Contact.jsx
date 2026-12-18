
import { Mail, ArrowUpRight, MessageCircle } from 'lucide-react';
import './Contact.css';

const profiles = [
  {
    name: 'GitHub',
    url: 'https://github.com/Sravya-3011',
    logo: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/chakka-sravyanjali-3017a2333/',
    logo: 'linkedin',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/kl2400032052/',
    logo: 'leetcode',
  },
  {
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/profile/h2400032052',
    logo: 'hackerrank',
  },
];

function ProfileIcon({ type }) {
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }

  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  }

  if (type === 'leetcode') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m16 18 4-4-4-4" />
        <path d="M20 14H9" />
        <path d="M13 5 8 1 3 5v14l5 4 5-4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1 2 6.5v11L12 23l10-5.5v-11L12 1Zm-1 5h2v5h3v2h-3v5h-2v-5H8v-2h3V6Z" />
    </svg>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span className="section-tag">GET IN TOUCH</span>
          <h2 className="section-heading">
            Let's Build Something <span className="gradient-text">Great.</span>
          </h2>
          <p className="section-description">
            I'm always interested in learning, collaborating on projects,
            exploring new technologies, and connecting with people in tech.
          </p>
        </div>

        <div className="contact-card">
          <div className="contact-card-icon">
            <MessageCircle size={30} />
          </div>

          <h3>Have an opportunity or an idea?</h3>

          <p>
            Let's connect and discuss how we can learn, collaborate,
            and create something meaningful together.
          </p>

          <a
            href="mailto:YOUR_EMAIL@example.com"
            className="contact-email-btn"
          >
            <Mail size={18} />
            Contact Me
            <ArrowUpRight size={18} />
          </a>

          <span className="contact-email-note">
            Replace the email placeholder with your actual email address.
          </span>

          <div className="contact-divider"></div>

          <h4>CONNECT WITH ME</h4>

          <div className="contact-socials">
            {profiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${profile.name} profile`}
                title={profile.name}
              >
                <ProfileIcon type={profile.logo} />
                <span>{profile.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
