import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-icon" aria-hidden="true">{project.icon}</span>
        <span className="project-status">{project.status}</span>
      </div>
      <p className="eyebrow">{project.category}</p>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="tag-list">
        {project.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
      </div>
      <Link className="text-link" to={`/projects/${project.id}`}>Explore project <span>↗</span></Link>
    </article>
  );
}
