
function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-heading">
        <p className="section-label">MY WORK</p>
        <h2 className="hero-name">Featured Project<span>.</span></h2>
        <p>
          Applying my development skills through
          hands-on projects.
        </p>
      </div>

      <div className="project-container">

        <div className="project-card">

          <div className="project-number">
            PROJECT 01
          </div>

          <h3>Personal Developer Portfolio</h3>

          <p>
            A responsive personal portfolio website
            built using React and CSS to showcase my
            professional background, technical skills
            and journey into software development.
          </p>

          <div className="project-tech">
            <span>React</span>
            <span>JavaScript</span>
            <span>CSS</span>
            <span>Vite</span>
          </div>

          <div className="project-links">
            <a href="#home">View Project</a>
          </div>

          <p className="project-status">
            Currently in development
          </p>

        </div>

      </div>

    </section>
  );
}

export default Projects;
