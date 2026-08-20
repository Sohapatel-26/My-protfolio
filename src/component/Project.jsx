import { projects } from "./projects.js";

function Project() {
  return (
    <>
    <section className="proj-sec" id="project">

      <h2>MY PROJECTS</h2>

      <div className="project-grid">

        {projects.map((project) => (
          <article className="proj-card" key={project.title}>

            <img
              src={project.image}
              alt={`${project.title} image`}
            />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tags">
              <span className="tag">React</span>
              <span className="tag">API</span>
            </div>

            <a href="#project" className="button">
              Live demo
            </a>

            <br />

            <a href="#project" className="button">
              GitHub
            </a>

          </article>
        ))}

      </div>

    </section>
    </>
  );
}

export default Project;