
import { ArrowUpRight, GitBranch, Sparkles } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    number: '01',
    title: 'BranchPulse AI',
    category: 'AI-POWERED BANKING SOLUTION',
    description:
      'A smart bank account opening and KYC queue optimization platform designed to monitor queues, analyze waiting times, identify bottlenecks, and provide AI-powered recommendations.',
    technologies: [
      'React.js',
      'Java',
      'Spring Boot',
      'Python',
      'FastAPI',
      'Gemini AI'
    ],
    status: 'Collaborative Project',
    icon: Sparkles,
    github: 'https://github.com/Balabharath2630/TCS-AI-Hackathon-2026'
  }
];

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="projects-heading">
          <span className="projects-eyebrow">WHAT I'VE BEEN BUILDING</span>

          <h2 className="section-heading">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <p className="section-description">
            Practical projects where I explore technologies and develop my skills.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <Icon size={28} />
                </div>

                <span className="project-category">{project.category}</span>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <span>{project.status}</span>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <GitBranch size={18} />
                    View Repository
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
