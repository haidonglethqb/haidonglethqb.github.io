import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

interface ExperienceItem {
  id: number;
  company: string;
  logo: string;
  role: string;
  period: string;
  type: string;
  description: string[];
  skills: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: 'HR Cloud',
    logo: `${process.env.PUBLIC_URL}/hrcloud.svg`,
    role: 'Junior Software & QA Engineer',
    period: 'Nov 2025 — Present',
    type: 'Full-time',
    description: [
      'Developed and verified full-stack modules for the HR management platform using React, Node.js, and MySQL/MongoDB.',
      'Maintained automated mobile and web test suites in C# (MSTest), validating feature specs and release stability.',
      'Contributed to backend APIs, authentication workflows, and AWS/Docker deployment pipelines.',
    ],
    skills: ['React', 'Node.js', 'C#', 'MSTest', 'MySQL', 'MongoDB', 'AWS', 'Docker'],
  },
  {
    id: 2,
    company: 'ShopBack',
    logo: `${process.env.PUBLIC_URL}/shopback.svg`,
    role: 'Software Engineer',
    period: 'Jun 2025 — Oct 2025',
    type: 'Full-time',
    description: [
      'Built and maintained full-stack features across internal tooling and customer-facing web applications.',
      'Optimized database queries, refactored legacy modules, and integrated third-party services.',
      'Wrote unit and integration tests while participating in code reviews and CI/CD pipelines.',
    ],
    skills: ['TypeScript', 'React', 'Node.js', 'REST APIs', 'CI/CD'],
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">02 / Experience</span>
            <h2 className="section-title">Work History</h2>
          </div>
        </div>

        <div className="experience-list">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              className="experience-row"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35 }}
            >
              <div className="experience-period-col">
                <span className="experience-period">{exp.period}</span>
                <span className="experience-type">{exp.type}</span>
              </div>

              <div>
                <div className="experience-head">
                  <div className="company-badge">
                    <img src={exp.logo} alt={`${exp.company} logo`} />
                  </div>
                  <div>
                    <h3 className="experience-company">{exp.company}</h3>
                    <span className="experience-role">{exp.role}</span>
                  </div>
                </div>

                <ul className="experience-bullets">
                  {exp.description.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="experience-skills">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
