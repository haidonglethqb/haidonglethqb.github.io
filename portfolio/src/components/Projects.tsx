import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, CloseIcon, GithubIcon } from './Icons';
import './Projects.css';

type CategoryFilter = 'All' | 'AI & IoT' | 'DevOps & Cloud' | 'Apps & Security';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  category: Exclude<CategoryFilter, 'All'>;
  categoryLabel: string;
  featured?: boolean;
  highlights: string[];
}

const assetPath = (filename: string) => `${process.env.PUBLIC_URL}/images/projects/${filename}`;

const projects: Project[] = [
  {
    id: 1,
    title: 'SmartAuth: Face & Gesture Recognition for IoT',
    description:
      'Dual-factor edge authentication combining facial landmark verification and hand-gesture triggers to control smart home actuators over MQTT in real time.',
    image: assetPath('smartauth.svg'),
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'MQTT', 'Raspberry Pi', 'TensorFlow'],
    github: 'https://github.com/haihhdev/IoTweb-devops',
    category: 'AI & IoT',
    categoryLabel: 'AI & IoT · Featured Case Study',
    featured: true,
    highlights: [
      'Real-time facial landmark extraction and gesture classification running on edge vision pipeline.',
      'Publishes QoS 1 authorization payloads through Mosquitto MQTT broker to Raspberry Pi GPIO relay nodes.',
      'First place in Modern IoT Programming course (June 2025).',
    ],
  },
  {
    id: 2,
    title: 'DevSecOps — OpenAI Chatbot UI on AWS EKS',
    description:
      'Automated CI/CD pipeline provisioning Kubernetes infrastructure on AWS EKS via Terraform, containerized builds in Docker, and cluster monitoring with Prometheus.',
    image: assetPath('devsecops-eks.svg'),
    technologies: ['AWS EKS', 'Terraform', 'GitHub Actions', 'Docker', 'Kubernetes', 'Prometheus'],
    github: 'https://github.com/haidonglethqb/my-chatbot-repo',
    category: 'DevOps & Cloud',
    categoryLabel: 'DevOps & Cloud',
    highlights: [
      'Infrastructure-as-Code provisioning for VPC, IAM roles, and EKS worker nodes with Terraform.',
      'GitHub Actions workflow automating image builds, security checks, and rolling Kubernetes deployments.',
      'Prometheus metrics scraping for cluster latency, pod health, and resource usage.',
    ],
  },
  {
    id: 3,
    title: 'AgroPulse: MQTT-Driven AI Platform',
    description:
      'End-to-end smart agriculture telemetry platform streaming field sensor readings over MQTT with TensorFlow crop health inference and a React monitoring dashboard.',
    image: assetPath('agropulse.svg'),
    technologies: ['MQTT', 'Raspberry Pi', 'Python', 'TensorFlow', 'Docker', 'Flask', 'React'],
    github: 'https://github.com/CollinsD61/web_project',
    category: 'AI & IoT',
    categoryLabel: 'AI & IoT',
    highlights: [
      'Ingests soil moisture, ambient temperature, and sensor health over MQTT from edge nodes.',
      'Containerized Flask + TensorFlow backend serving crop health classifications to the React dashboard.',
    ],
  },
  {
    id: 4,
    title: 'Smart Navigation Assistant',
    description:
      'Android navigation application combining Mapbox routing with real-time road surface anomaly detection and MQTT hazard alerts.',
    image: assetPath('smart-navigation.svg'),
    technologies: ['Java', 'Android', 'Mapbox SDK', 'MQTT'],
    github:
      'https://github.com/haidonglethqb/Smart-Navigation-Assistant-for-Real-Time-Obstacle-Detection-and-Road-Surface-Analysis',
    category: 'Apps & Security',
    categoryLabel: 'Mobile · Android',
    highlights: [
      'Processes onboard accelerometer telemetry to detect potholes and uneven road surfaces.',
      'First place for Android application project in the Android Development course (January 2025).',
    ],
  },
  {
    id: 5,
    title: 'Multiplayer Uno Game (.NET TCP Sockets)',
    description:
      'Real-time multiplayer desktop Uno client and room server built with C#, Windows Forms, and custom TCP socket protocol synchronization.',
    image: assetPath('uno-socket.svg'),
    technologies: ['C#', '.NET', 'Windows Forms', 'TCP Sockets'],
    github: 'https://github.com/haidonglethqb/Uno-Game',
    category: 'Apps & Security',
    categoryLabel: 'Desktop · Networking',
    highlights: [
      'Multi-client TCP socket server handling room state, turn timers, and packet acknowledgments.',
      'First place for C# network programming project (September 2024).',
    ],
  },
  {
    id: 6,
    title: 'Playfair & RSA Encryption Suite',
    description:
      'Desktop cryptography utility implementing classical 5×5 Playfair cipher matrix visualization alongside asymmetric RSA key generation and encryption.',
    image: assetPath('playfair-rsa.svg'),
    technologies: ['C#', '.NET', 'Windows Forms', 'Cryptography'],
    github: 'https://github.com/haidonglethqb/Playfair-and-RSA-Based-Encryption-Application',
    category: 'Apps & Security',
    categoryLabel: 'Security · Cryptography',
    highlights: [
      'Interactive 5×5 Playfair cipher key-matrix builder with digram encryption and decryption.',
      'RSA keypair generation and hexadecimal block visualization for educational security workflows.',
    ],
  },
];

const filters: CategoryFilter[] = ['All', 'AI & IoT', 'DevOps & Cloud', 'Apps & Security'];

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const featuredProject = filtered.find((project) => project.featured);
  const gridProjects = featuredProject
    ? filtered.filter((project) => project.id !== featuredProject.id)
    : filtered;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">01 / Selected Work</span>
            <h2 className="section-title">Projects &amp; Architecture</h2>
            <p className="section-subtitle">
              Production pipelines, edge IoT systems, and software projects with public source code.
            </p>
          </div>

          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {featuredProject && (
          <motion.article
            className="featured-case"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35 }}
            onClick={() => setSelectedProject(featuredProject)}
          >
            <div className="featured-media">
              <img src={featuredProject.image} alt={featuredProject.title} />
            </div>

            <div className="featured-body">
              <span className="project-kicker">{featuredProject.categoryLabel}</span>
              <h3 className="featured-title">{featuredProject.title}</h3>
              <p className="project-desc">{featuredProject.description}</p>

              <div className="project-tags">
                {featuredProject.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <button
                  type="button"
                  className="text-link"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedProject(featuredProject);
                  }}
                >
                  Case Study Details
                </button>
                <a
                  href={featuredProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link text-link-muted"
                  onClick={(event) => event.stopPropagation()}
                >
                  Source Code <ArrowUpRightIcon size={14} />
                </a>
              </div>
            </div>
          </motion.article>
        )}

        <div className="projects-grid">
          {gridProjects.map((project) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-card-media">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>

              <div className="project-card-body">
                <div className="project-card-meta">
                  <span className="project-category">{project.categoryLabel}</span>
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tags">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <button
                    type="button"
                    className="text-link"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedProject(project);
                    }}
                  >
                    Details
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-link-muted"
                    onClick={(event) => event.stopPropagation()}
                  >
                    GitHub <ArrowUpRightIcon size={14} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <span className="project-category">{selectedProject.categoryLabel}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <div className="modal-content">
              <div className="modal-image-frame">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>

              <h3 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h3>
              <p className="project-desc">{selectedProject.description}</p>

              <ul className="modal-highlights">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="modal-footer">
                <div className="project-tags" style={{ marginBottom: 0 }}>
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <GithubIcon size={16} /> View Repository
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
