
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import profileImage from '../assets/profile.png';
import './Hero.css';

const profiles = [
  {
    name: 'GitHub',
    url: 'https://github.com/Sravya-3011',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/chakka-sravyanjali-3017a2333/',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/kl2400032052/',
  },
  {
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/profile/h2400032052',
  },
];

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* LEFT: INTRODUCTION AND SUMMARY */}
        <div className="hero-content">
          <div className="hero-label">
            <Sparkles size={16} />
            <span>WELCOME TO MY DIGITAL SPACE</span>
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1 className="hero-title">
            Sravyanjali
            <span className="gradient-text"> Chakka.</span>
          </h1>

          <h2 className="hero-role">
            Aspiring Software Engineer
          </h2>

          <p className="hero-description">
            I am a Computer Science and Engineering student at
            KL University, specializing in Generative AI. I enjoy
            solving problems, exploring emerging technologies,
            and building practical solutions using software
            development and artificial intelligence. I am
            continuously improving my technical skills and
            looking forward to contributing to meaningful projects.
          </p>

          <div className="hero-tags">
            <span>Java</span>
            <span>Python</span>
            <span>React.js</span>
            <span>Generative AI</span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-btn">
              Explore My Work
              <ArrowUpRight size={19} />
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Let's Connect
            </a>
          </div>

          <div className="hero-socials">
            <span className="social-label">FIND ME ON</span>

            {profiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${profile.name} profile`}
              >
                {profile.name}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT: YOUR PROFILE PHOTO */}
        <div className="hero-visual">
          <div className="hero-photo-decoration"></div>

          <div className="hero-photo-frame">
            <div className="hero-photo-top">
              <span></span>
              <span></span>
              <span></span>
              <p>PROFILE / 01</p>
            </div>

            <img
              src={profileImage}
              alt="Sravyanjali Chakka"
              className="hero-profile-photo"
            />

            <div className="hero-photo-caption">
              <div>
                <h3>Sravyanjali Chakka</h3>
                <p>Computer Science & Engineering</p>
              </div>
              <Sparkles size={23} />
            </div>
          </div>

          <div className="hero-floating-card">
            <span className="floating-dot"></span>
            <div>
              <strong>Learning & Building</strong>
              <p>Every day, a little better.</p>
            </div>
          </div>
        </div>

      </div>

      <a href="#about" className="hero-scroll">
        SCROLL TO EXPLORE
        <ArrowDown size={16} />
      </a>
    </section>
  );
}

export default Hero;
