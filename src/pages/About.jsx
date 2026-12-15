import { skillGroups } from '../data/projects.js';

export default function About() {
  return (
    <main className="page-main container">
      <div className="page-heading"><p className="eyebrow">A LITTLE CONTEXT</p><h1>Curiosity led me <span className="serif-accent">here.</span></h1><p>My path into computer science wasn't a straight line—and that's part of what makes problem-solving interesting to me.</p></div>
      <div className="about-layout"><section className="about-story"><p className="eyebrow">MY STORY</p><h2>From understanding life to building <span className="serif-accent">systems.</span></h2><p>I earned my first bachelor's degree in Biology from the University of Washington Bothell. That experience shaped how I approach complex subjects: ask questions, look for patterns, and work through problems methodically.</p><p>I'm now pursuing a post-baccalaureate degree in Computer Science at Oregon State University. Through coursework and personal projects, I've been developing a foundation in programming, data structures, web development, and software design.</p><p>I'm especially interested in projects that combine practical problem-solving with creativity—like simulation tools and interactive applications.</p></section>
        <aside className="education-card"><p className="eyebrow">EDUCATION</p><div className="education-item"><span className="timeline-dot"></span><p className="education-date">IN PROGRESS · EXPECTED 2028</p><h3>Oregon State University</h3><p>B.S. Computer Science</p><span className="education-note">Post-baccalaureate</span></div><div className="education-item"><span className="timeline-dot"></span><p className="education-date">2021</p><h3>University of Washington Bothell</h3><p>B.S. Biology</p></div></aside></div>
      <section className="about-skills"><p className="eyebrow">WHAT I'M LEARNING</p><h2>Foundations I'm <span className="serif-accent">building on.</span></h2><div className="skill-groups about-skill-grid">{skillGroups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></section>
    </main>
  );
}
