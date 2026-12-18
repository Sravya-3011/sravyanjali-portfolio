
import {
  Code2,
  Globe,
  Database,
  Brain,
  Wrench,
  GitBranch
} from 'lucide-react';

import './Skills.css';

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['Java', 'Python', 'C']
  },
  {
    title: 'Frontend Development',
    icon: Globe,
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js']
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MySQL', 'MongoDB']
  },
  {
    title: 'Core Computer Science',
    icon: Brain,
    skills: ['DBMS', 'OOP', 'Artificial Intelligence', 'Generative AI']
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: ['VS Code', 'GitHub Copilot', 'Git']
  },
  {
    title: 'Version Control',
    icon: GitBranch,
    skills: ['Git', 'GitHub']
  }
];

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="skills-heading">
          <span className="skills-eyebrow">MY TECHNICAL TOOLKIT</span>
          <h2 className="section-heading">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-description">
            Technologies and tools I use while learning and building projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div className="skill-card" key={group.title}>
                <div className="skill-card-heading">
                  <Icon size={25} />
                  <h3>{group.title}</h3>
                </div>

                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
