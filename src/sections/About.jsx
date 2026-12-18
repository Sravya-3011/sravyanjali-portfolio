
import {
  GraduationCap,
  Code2,
  Brain,
  Lightbulb
} from 'lucide-react';

import './About.css';

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-heading">
          <span className="about-eyebrow">GET TO KNOW ME</span>

          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>

          <p className="section-description">
            A little about my journey, interests, and what drives me.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-main">
            <h3>
              Curious mind. <span className="gradient-text">Creative builder.</span>
            </h3>

            <p>
              I'm Sravyanjali Chakka, a Computer Science and Engineering
              student at KL University, specializing in Generative AI.
            </p>

            <p>
              I'm passionate about software development, artificial
              intelligence, and exploring technologies that turn ideas
              into useful solutions.
            </p>

            <p>
              I enjoy learning by building projects, solving problems,
              and continuously improving my technical skills.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <GraduationCap />
              <h4>Education</h4>
              <p>B.Tech CSE</p>
              <span>KL University · 2024–2028</span>
            </div>

            <div className="about-card">
              <Code2 />
              <h4>Development</h4>
              <p>Software Engineering</p>
              <span>Java · Python · React</span>
            </div>

            <div className="about-card">
              <Brain />
              <h4>Specialization</h4>
              <p>Generative AI</p>
              <span>Exploring intelligent systems</span>
            </div>

            <div className="about-card">
              <Lightbulb />
              <h4>Mindset</h4>
              <p>Always Learning</p>
              <span>Building skills through projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
