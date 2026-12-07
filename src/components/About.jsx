
function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2 className="hero-name">About Me<span>.</span></h2>
      </div>

      <div className="about-content">

        <div className="about-text">

          <h3>
            A little about my journey
          </h3>

          <p>
            I hold a Master's degree in Biotechnology
            and began my professional journey in the
            research and healthcare domains.
          </p>

          <p>
            My experience includes an R&D internship
            at Kemin Industries and professional
            experience in medical coding at Episource
            and Optum.
          </p>

          <p>
            Driven by my interest in technology and
            problem-solving, I am transitioning into
            software development. I am currently
            strengthening my skills in Java, React,
            Angular and SQL, while exploring the
            possibilities of building full-stack
            applications.
          </p>

        </div>

        <div className="about-details">

          <div className="detail-card">
            <h3>M.Sc</h3>
            <p>Biotechnology</p>
          </div>

          <div className="detail-card">
            <h3>R&D</h3>
            <p>Internship Experience</p>
          </div>

          <div className="detail-card">
            <h3>IT</h3>
            <p>Software Development Journey</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
