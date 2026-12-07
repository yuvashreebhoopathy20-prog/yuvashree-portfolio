
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-greeting">
          HELLO, I'M
        </p>

        <h1 className="hero-name">
          Yuvashree Bhoopathy<span>.</span>
        </h1>

        <h2>
          Aspiring Java Full Stack Developer
        </h2>

        <p className="hero-description">
          Transitioning into software development
          with a background in biotechnology and
          healthcare. Currently developing my skills
          in Java, React, Angular and SQL, with a
          passion for building practical applications.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

          <a
            href="/Yuvashree_Resume.pdf"
            download
            className="resume-btn"
          >
            Download Resume
          </a>

        </div>

      </div>

      <div className="hero-side">

        <div className="hero-circle">
          <span>DEV</span>
        </div>

        <p>Turning ideas into applications.</p>

      </div>

    </section>
  );
}

export default Hero;
