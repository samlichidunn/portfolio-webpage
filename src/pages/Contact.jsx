export default function Contact() {
    return (
        <main className="contact-page">

            <div className="contact-container">

                {/* LEFT SIDE */}
                <section className="contact-intro">

                    <span className="section-label">
                        CONTACT
                    </span>

                    <h1>
                        Get in touch.
                    </h1>

                    <p>
                        I'm a Computer Science student at Oregon State
                        University. Feel free to reach out regarding my 
                        projects, professional opportunities, or other
                        inquiries.
                    </p>

                </section>


                {/* RIGHT SIDE */}
                <section className="contact-links">

                    <span className="section-label">
                        LINKS
                    </span>

                    <a
                        href="mailto:samantha.lichi.dunn@gmail.com"
                        className="contact-link"
                    >
                        <div>
                            <span className="contact-link-label">
                                EMAIL
                            </span>
                            <h3>Email me</h3>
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
                            <h3>GitHub profile</h3>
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
                            <h3>LinkedIn profile</h3>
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
                            <h3>Download resume</h3>
                        </div>
                        <span className="contact-arrow">↓</span>
                    </a>

                </section>

            </div>

        </main>
    );
}