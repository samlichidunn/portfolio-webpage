import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/projects.js';

const filters = [
  'All',
  'Python',
  'C',
  'C++',
  'Web'
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <main className="page-main container">

      <div className="page-heading">

        <p className="eyebrow">
          SELECTED WORK
        </p>

        <h1>
          Projects & <span className="serif-accent">development.</span>
        </h1>

        <p>
          A collection of projects from my coursework and independent development.
        </p>

      </div>

      <div
        className="filter-row"
        aria-label="Filter projects"
      >

        {filters.map((filter) => (

          <button
            key={filter}
            className={`filter-button ${
              activeFilter === filter ? 'active' : ''
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>

        ))}

      </div>

      <div className="project-grid projects-page-grid">

        {visibleProjects.map((project) => (

          <ProjectCard
            key={project.id}
            project={project}
          />

        ))}

      </div>

      <p className="project-count">
        Showing {visibleProjects.length} of {projects.length} projects
      </p>

      <section className="source-access">

        <p className="eyebrow">
          SOURCE CODE ACCESS
        </p>

        <p>
          Project repositories are currently private. Please reach out
          if you'd like access to the source code.
        </p>

      </section>

    </main>
  );
}


export function ProjectDetail() {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.id === Number(id)
  );

  if (!project) {
    return (
      <main className="page-main container">

        <h1>
          Project not found.
        </h1>

        <Link
          className="text-link"
          to="/projects"
        >
          Back to projects ↗
        </Link>

      </main>
    );
  }

  return (
    <main className="page-main container detail-page">

      <Link
        className="back-link"
        to="/projects"
      >
        ← All projects
      </Link>

      <div className="detail-hero">

        <span className="project-icon detail-icon">
          {project.icon}
        </span>

        <p className="eyebrow">
          {project.category} · {project.status}
        </p>

        <h1>
          {project.title}
        </h1>

        <p className="detail-lead">
          {project.description}
        </p>

      </div>

      <div className="detail-content">

        <section className="detail-sections">

          {project.sections.map((section, index) => (

            <div
              className="detail-section"
              key={section.title}
            >

              <p className="eyebrow">
                {String(index + 1).padStart(2, '0')}
              </p>

              <h2>
                {section.title}
              </h2>

              <p>
                {section.content}
              </p>

            </div>

          ))}

        </section>

        <aside>

          <p className="eyebrow">
            TECHNOLOGIES & CONCEPTS
          </p>

          <div className="tag-list">

            {project.skills.map((skill) => (

              <span
                className="tag"
                key={skill}
              >
                {skill}
              </span>

            ))}

          </div>

        </aside>

      </div>

    </main>
  );
}