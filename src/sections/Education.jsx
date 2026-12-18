
import { GraduationCap, School, BookOpen } from 'lucide-react';
import './Education.css';

const education = [
  {
    icon: GraduationCap,
    level: 'UNDERGRADUATE',
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Koneru Lakshmaiah University',
    duration: '2024 – 2028',
    score: 'CGPA: 9.1',
    specialization: 'Specialization: Generative AI'
  },
  {
    icon: BookOpen,
    level: 'INTERMEDIATE',
    degree: 'Intermediate Education',
    institution: 'Narayana Junior College, Tenali',
    duration: '2022 – 2024',
    score: 'Percentage: 90.7%'
  },
  {
    icon: School,
    level: 'SECONDARY EDUCATION',
    degree: 'Secondary School Certificate',
    institution: 'ZP High School, Khajipet',
    duration: '2021 – 2022',
    score: 'Percentage: 91.8%'
  }
];

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <div className="education-heading">
          <span className="education-eyebrow">MY ACADEMIC JOURNEY</span>
          <h2 className="section-heading">
            Education & <span className="gradient-text">Learning</span>
          </h2>
          <p className="section-description">
            My academic background and the foundation of my technical journey.
          </p>
        </div>

        <div className="education-timeline">
          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="education-card" key={item.level}>
                <div className="education-icon">
                  <Icon size={25} />
                </div>

                <div className="education-content">
                  <span className="education-level">{item.level}</span>
                  <h3>{item.degree}</h3>
                  <p className="education-institution">{item.institution}</p>
                  <div className="education-details">
                    <span>{item.duration}</span>
                    <span>{item.score}</span>
                  </div>
                  {item.specialization && (
                    <p className="education-specialization">
                      {item.specialization}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Education;
