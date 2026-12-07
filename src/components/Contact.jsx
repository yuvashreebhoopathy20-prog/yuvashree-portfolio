
function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-heading">
        <p className="section-label">GET IN TOUCH</p>

        <h2 className="hero-name">Let's Connect<span>.</span></h2>

        <p>
          I'm open to opportunities where I can
          learn, contribute and grow as a developer.
          Feel free to reach out!
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-card">

          <h3>Email</h3>

          <p>Let's connect over email.</p>

          <a href="mailto:yuvashreebhoopathy20@gmail.com">
            yuvashreebhoopathy20@gmail.com
          </a>

        </div>

        <div className="contact-card">

          <h3>LinkedIn</h3>

          <p>Connect with me professionally.</p>

          <a
            href="https://in.linkedin.com/in/yuvashree-bhoopathy-016a62211"
            target="_blank"
            rel="noreferrer"
          >
            Visit LinkedIn
          </a>

        </div>

        <div className="contact-card">

          <h3>GitHub</h3>

          <p>Explore my development journey.</p>

          <a
            href="https://github.com/yuvashreebhoopathy20-prog"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub
          </a>

        </div>

      </div>


     <footer className="footer">
     <p>© 2026 @Yuvashree Bhoopathy. Built with React.</p>
     <p>Designed & develped with curiosity.</p>
    </footer>


    </section>
  );
}

export default Contact;
