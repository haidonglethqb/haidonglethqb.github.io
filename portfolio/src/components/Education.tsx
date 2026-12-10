import React from 'react';
import './Education.css';

interface Award {
  id: number;
  title: string;
  date: string;
}

const awards: Award[] = [
  {
    id: 1,
    title: 'First place — Modern IoT Programming course project (SmartAuth)',
    date: 'Jun 2025',
  },
  {
    id: 2,
    title: 'First place — Android Development course project (Smart Navigation)',
    date: 'Jan 2025',
  },
  {
    id: 3,
    title: 'Academic excellence scholarship for consecutive semesters at UIT-VNUHCM',
    date: 'Jan 2025',
  },
  {
    id: 4,
    title: 'First place — C# Socket Programming multiplayer Uno project',
    date: 'Sep 2024',
  },
];

const Education: React.FC = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">04 / Education &amp; Honors</span>
            <h2 className="section-title">Academic Background</h2>
          </div>
        </div>

        <div className="education-grid">
          <div className="edu-card">
            <span className="edu-degree">B.Sc. in Information Technology</span>
            <h3 className="edu-school">University of Information Technology</h3>
            <p className="edu-affiliation">Vietnam National University Ho Chi Minh City (UIT-VNUHCM)</p>

            <div className="edu-kv-list">
              <div className="edu-kv-row">
                <span className="edu-kv-label">Major</span>
                <span className="edu-kv-value">Information Technology</span>
              </div>
              <div className="edu-kv-row">
                <span className="edu-kv-label">Period</span>
                <span className="edu-kv-value mono">2022 — 2026</span>
              </div>
              <div className="edu-kv-row">
                <span className="edu-kv-label">GPA</span>
                <span className="edu-kv-value edu-kv-gpa">4.0 / 4.0</span>
              </div>
            </div>
          </div>

          <div>
            <div className="awards-list">
              {awards.map((award) => (
                <div key={award.id} className="award-row">
                  <span className="award-name">{award.title}</span>
                  <span className="award-date">{award.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
