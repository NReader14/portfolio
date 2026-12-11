import "../styles/About.css";

function About() {
    return (
        <section className="about-page">
            <h1 className="about-page-title">ABOUT ME</h1>

            <div className="about-card">
                <div className="about-intro">
                    <h2 className="about-name">Nathan Reader</h2>
                    <div className="about-pills">
                        <span className="about-pill">21 Years Old</span>
                        <span className="about-pill">First Class Graduate</span>
                        <span className="about-pill">BSc (Hons) Computing &bull; University of Worcester</span>
                    </div>
                </div>

                <p className="about-text">
                    Hi, I&apos;m Nathan Reader—a 21-year-old BSc (Hons) Computing graduate
                    from the University of Worcester with a focus on software development,
                    web technologies, databases, and applied AI.
                </p>

                <p className="about-text">
                    Over my degree, I&apos;ve worked across full-stack and backend tools
                    including C#, Blazor Server, JavaScript, HTML, CSS, SQL Server, and
                    Power BI—ranging from team-built applications and interactive games to
                    data-driven business systems and my undergraduate dissertation
                    benchmarking AI-generated web code.
                </p>

                <div className="about-divider" />

                <h3 className="about-subheading">What I Focus On</h3>
                <div className="about-focus-grid">
                    <div className="about-focus-item">
                        <h4>Software &amp; Web Development</h4>
                        <p>
                            Building structured, maintainable applications with clean
                            architecture, unit testing, and accessible UI principles.
                        </p>
                    </div>

                    <div className="about-focus-item">
                        <h4>Data &amp; Reporting</h4>
                        <p>
                            Designing relational schemas, writing SQL queries, and turning
                            raw data into clear Power BI visualisations.
                        </p>
                    </div>

                    <div className="about-focus-item">
                        <h4>Practical AI &amp; Tooling</h4>
                        <p>
                            Exploring how modern LLMs and developer tools fit into real-world
                            workflows without losing sight of code quality and human oversight.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;