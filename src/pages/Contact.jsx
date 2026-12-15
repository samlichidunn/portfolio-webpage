export default function Contact() {
    return (
        <main className="contact-page">

            <div className="contact-container">

                {/* LEFT SIDE */}
                <section className="contact-intro">

                    <span className="section-label">
                        GET IN TOUCH
                    </span>

                    <h1>
                        Good things start
                        <br />
                        with a <span>conversation.</span>
                    </h1>

                    <p>
                        I'm a Computer Science student at Oregon State
                        University with a passion for building software
                        and solving problems.

                        I'm always interested in connecting with other
                        developers, learning about opportunities, and
                        sharing what I'm building.
                    </p>

                    <div className="contact-note">
                        <span>Currently learning.</span>
                        <span>Always building.</span>
                    </div>

                </section>


                {/* RIGHT SIDE */}
                <section className="contact-links">

                    <span className="section-label">
                        FIND ME ONLINE
                    </span>

                    <a
                        href="mailto:samantha.lichi.dunn@gmail.com"
                        className="contact-link"
                    >
                        <div>
                            <span className="contact-link-label">
                                EMAIL
                            </span>
                            <h3>Send me an email</h3>
                        </div>
                        <span className="contact-arrow">↗</span>
                    </a>


                    <a
                        href="https://github.com/samlichidunn"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link"
                    >
                        <div>
                            <span className="contact-link-label">
                                GITHUB
                            </span>
                            <h3>Explore my projects</h3>
                        </div>
                        <span className="contact-arrow">↗</span>
                    </a>


                    <a
                        href="https://www.linkedin.com/in/samantha-lichi-dunn"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link"
                    >
                        <div>
                            <span className="contact-link-label">
                                LINKEDIN
                            </span>
                            <h3>Connect with me</h3>
                        </div>
                        <span className="contact-arrow">↗</span>
                    </a>


                    <a
                        href="/resume.pdf"
                        download="Samantha_Dunn_Resume.pdf"
                        className="contact-link"
                    >
                        <div>
                            <span className="contact-link-label">
                                RESUME
                            </span>
                            <h3>Download my resume</h3>
                        </div>
                        <span className="contact-arrow">↓</span>
                    </a>

                </section>

            </div>

        </main>
    );
}