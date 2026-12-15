import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects, skillGroups } from '../data/projects.js';

export default function Home() {
    const featuredProject = projects.find(
        (project) => project.featured
    );

    const selectedProjects = projects
        .filter((project) => !project.featured)
        .slice(0, 3);

    return (
        <main className="home-page">

            {/* HERO SECTION */}
            <section className="portfolio-hero">

                <div className="hero-background"></div>

                <div className="container">

                    <div className="hero-content">

                        {/* LEFT SIDE */}
                        <div className="hero-text">

                            <p className="hero-label">
                                COMPUTER SCIENCE STUDENT
                            </p>

                            <h1>
                                SAMANTHA
                                <br />
                                DUNN <span className="accent-text">//</span>
                            </h1>

                            <p className="hero-description">
                                Building interactive applications
                                and game-inspired experiences
                                through software development.
                            </p>

                            <div className="hero-buttons">

                                <Link
                                    to="/projects"
                                    className="button button-primary"
                                >
                                    VIEW PROJECTS <span>→</span>
                                </Link>

                                <a
                                    href="/resume.pdf"
                                    className="button button-secondary"
                                    download="resume.pdf"
                                >
                                    ↓ RESUME
                                </a>

                            </div>

                        </div>

                        {/* RIGHT SIDE - IMAGE PLACEHOLDER */}
                        <div className="hero-image">
                            {/* Add your hero image here later */}
                        </div>

                    </div>

                </div>

            </section>


            {/* FEATURED PROJECT */}
            <section className="featured-section container">

                <div className="section-title">
                    <h2>
                        <span className="section-icon">⌘</span>
                        FEATURED PROJECT
                        <span className="section-decoration">////</span>
                    </h2>
                </div>

                <div className="featured-project">

                    {/* PROJECT IMAGE PLACEHOLDER */}
                    <div className="featured-image">
                        {/* Add your Veterinary Clinic Simulator screenshot here */}
                    </div>

                    {/* PROJECT INFORMATION */}
                    <div className="featured-information">

                        <p className="project-category">
                            FEATURED PROJECT / 01
                        </p>

                        <h3>
                            VETERINARY
                            <br />
                            CLINIC SIMULATOR
                            <span className="accent-text"> //</span>
                        </h3>

                        <p className="featured-description">
                            A 2D simulation game where players manage
                            a veterinary clinic, care for animal patients,
                            and handle daily clinic operations.
                        </p>

                        <div className="project-tags">
                            <span>🐾 Python</span>
                            <span>PyGame</span>
                            <span>Simulation</span>
                            <span>Game Dev</span>
                        </div>

                        {featuredProject && (
                            <Link
                                to={`/projects/${featuredProject.slug}`}
                                className="button button-outline"
                            >
                                VIEW DETAILS <span>→</span>
                            </Link>
                        )}

                    </div>

                </div>

            </section>


            {/* SELECTED PROJECTS */}
            <section className="selected-work-section container">

                <div className="section-title">
                    <h2>
                        <span className="section-icon">▱</span>
                        SELECTED WORK
                        <span className="section-decoration">////</span>
                    </h2>

                    <Link
                        to="/projects"
                        className="text-link"
                    >
                        VIEW ALL PROJECTS →
                    </Link>
                </div>

                <div className="selected-projects-grid">

                    {selectedProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}

                </div>

            </section>


            {/* SKILLS SECTION */}
            <section className="skills-section container">

                <div className="section-title">
                    <h2>
                        <span className="section-icon">⌘</span>
                        MY TOOLKIT
                        <span className="section-decoration">////</span>
                    </h2>
                </div>

                <div className="skills-grid">

                    {skillGroups.map((group) => (
                        <div
                            className="skill-card"
                            key={group.title}
                        >

                            <h3>{group.title}</h3>

                            <div className="skill-items">

                                {group.items.map((item) => (
                                    <span key={item}>
                                        {item}
                                    </span>
                                ))}

                            </div>

                        </div>
                    ))}

                </div>

            </section>


            {/* BOTTOM CONTACT SECTION */}
            <section className="home-contact container">

                <div>
                    <p className="hero-label">
                        HAVE A PROJECT IN MIND?
                    </p>

                    <h2>
                        LET'S BUILD
                        <br />
                        SOMETHING.
                        <span className="accent-text"> //</span>
                    </h2>
                </div>

                <Link
                    to="/contact"
                    className="button button-primary"
                >
                    GET IN TOUCH <span>→</span>
                </Link>

            </section>

        </main>
    );
}