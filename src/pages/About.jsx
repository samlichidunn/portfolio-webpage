import { skillGroups } from '../data/projects.js';

export default function About() {
  return (
    <main className="page-main container">

      <div className="page-heading">

        <p className="eyebrow">
          PROFILE
        </p>

        <h1>
          About Me
        </h1>

        <p>
          Computer Science student at Oregon State University
          with a background in Biology and veterinary medicine.
        </p>

      </div>

      <div className="about-layout">

        <section className="about-story">

          <h2>
            Academic & Professional Background
          </h2>

          <div className="about-content">

            <div className="about-intro">

              <p className="section-label">
                MY BACKGROUND
              </p>

              <p>
                I graduated from the University of Washington Bothell in 2021
                with a bachelor's degree in Biology. I started working at
                Nisqually Veterinary Clinic in December 2020, while finishing
                my degree. I stayed in veterinary medicine for the next five
                years, eventually becoming a Lead Veterinary Assistant and
                Trainer.
              </p>

              <p>
                During my time at the clinic, I assisted with medical
                procedures, diagnostic testing, patient care, and daily
                clinical operations. I also took the initiative to develop
                a training manual to help standardize clinic procedures and
                make onboarding easier for new staff. Working in veterinary
                medicine taught me how to work through problems, adapt to
                changing situations, and take responsibility for my work.
              </p>

            </div>

            <div className="about-transition">

              <p className="section-label">
                CHANGING DIRECTIONS
              </p>

              <p>
                After several years in the field, I decided to return to
                school and pursue a second bachelor's degree, this time in
                Computer Science at Oregon State University. Making the
                transition meant starting in a completely different field,
                but I found that I enjoyed learning how software works,
                breaking down problems, and applying what I learned through
                programming assignments and personal projects.
              </p>

            </div>

            <div className="about-current">

              <p className="section-label">
                WHAT I'M WORKING ON
              </p>

              <p>
                Outside of coursework, I spend time working on personal projects,
                including a Veterinary Clinic Simulator that brings together
                my background in veterinary medicine and my interest in
                software development. I'm looking forward to growing as a
                developer and seeing where this new career path takes me.
              </p>

            </div>

          </div>

        </section>

        <aside className="education-card">

          <p className="eyebrow">
            EDUCATION
          </p>

          <div className="education-item">

            <span className="timeline-dot"></span>

            <p className="education-date">
              IN PROGRESS · EXPECTED MARCH 2028
            </p>

            <h3>
              Oregon State University
            </h3>

            <p>
              B.S. Computer Science
            </p>

            <span className="education-note">
              Post-baccalaureate
            </span>

            <span className="education-note">
              Minor in Cybersecurity Management
            </span>

            <span className="education-note">
              GPA: 4.0 / 4.0
            </span>

          </div>

          <div className="education-item">

            <span className="timeline-dot"></span>

            <p className="education-date">
              GRADUATED · JUNE 2021
            </p>

            <h3>
              University of Washington Bothell
            </h3>

            <p>
              B.S. Biology
            </p>

            <span className="education-note">
              GPA: 3.6 / 4.0
            </span>

          </div>

        </aside>

      </div>

      <section className="about-coursework">

        <p className="eyebrow">
          SELECTED COURSES
        </p>

        <h2>
          Relevant Coursework
        </h2>

        <div className="coursework-grid">

          <div className="coursework-item">
            <span>CS 161</span>
            <h3>Introduction to Computer Science I</h3>
          </div>

          <div className="coursework-item">
            <span>CS 162</span>
            <h3>Introduction to Computer Science II</h3>
          </div>

          <div className="coursework-item">
            <span>CS 225</span>
            <h3>Discrete Structures in Computer Science</h3>
          </div>

          <div className="coursework-item">
            <span>CS 261</span>
            <h3>Data Structures</h3>
          </div>

          <div className="coursework-item">
            <span>CS 271</span>
            <h3>Computer Architecture & Assembly Language</h3>
          </div>

          <div className="coursework-item">
            <span>CS 290</span>
            <h3>Web Development</h3>
          </div>

          <div className="coursework-item">
            <span>CS 274</span>
            <h3>Introduction to Systems Programming</h3>
          </div>

        </div>

      </section>

      <section className="about-skills">

        <p className="eyebrow">
          TECHNICAL SKILLS
        </p>

        <h2>
          Skills & Technologies
        </h2>

        <div className="skill-groups about-skill-grid">

          {skillGroups.map((group) => (

            <div className="skill-group" key={group.title}>

              <h3>
                {group.title}
              </h3>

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

    </main>
  );
}