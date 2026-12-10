import React from 'react';
import './Skills.css';

interface SkillGroup {
  category: string;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Java', 'C/C++', 'SQL'],
  },
  {
    category: 'Web & Frameworks',
    items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Django', 'Flask', 'Flutter', 'REST APIs'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS (EKS, EC2, S3)', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Prometheus', 'Linux'],
  },
  {
    category: 'Testing & Data',
    items: ['MSTest', 'Selenium', 'Pytest', 'Playwright', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'MQTT'],
  },
];

const languages = [
  {
    name: 'TOEIC Listening & Reading',
    level: 'Professional working proficiency',
    score: '965 / 990',
  },
  {
    name: 'TOEIC Speaking & Writing',
    level: 'Technical & cross-team communication',
    score: '310 / 400',
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">03 / Technical Stack</span>
            <h2 className="section-title">Tools &amp; Proficiency</h2>
          </div>
        </div>

        <div className="skills-matrix">
          {skillGroups.map((group) => (
            <div key={group.category} className="skills-row">
              <span className="skills-category-label">{group.category}</span>
              <div className="skills-tags">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="language-strip">
          {languages.map((lang) => (
            <div key={lang.name} className="language-item">
              <div>
                <h3 className="language-name">{lang.name}</h3>
                <p className="language-desc">{lang.level}</p>
              </div>
              <span className="language-score">{lang.score}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
