
function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-heading">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2 className="hero-name">Technical Skills<span>.</span></h2>
        <p>
          Technologies and tools I'm learning and
          working with to build software applications.
        </p>
      </div>

      <div className="skills-container">

        <div className="skill-card">
          <h3>Programming Languages</h3>
          <ul>
            <li>Java</li>
            <li>JavaScript</li>
            <li>SQL</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Frontend Development</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>React.js</li>
            <li>Angular</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Backend Development</h3>
          <ul>
            <li>Core Java</li>
            <li>JDBC</li>
            <li>Servlets</li>
            <li>REST APIs</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Database & Tools</h3>
          <ul>
            <li>MySQL</li>
            <li>MySQL Workbench</li>
            <li>VS Code</li>
            <li>Eclipse IDE</li>
          </ul>
        </div>

      </div>

    </section>
  );
}

export default Skills;
