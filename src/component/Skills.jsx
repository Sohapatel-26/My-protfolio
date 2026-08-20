const skills = [
  "HTML",
  "CSS",
  "JS",
  "REACT",
  "PYTHON",
  "C",
  "SCRATCH",
  "SEQUENTIAL-PROGRAMMING",
];

function Skills() {
  return (
    <>
    <section className="skill-section" id="skills">

      <h2>SKILLS</h2>

      <div className="skills-grid">

        {skills.map((skill) => (
          <div className="skill-item" key={skill}>
            {skill}
          </div>
        ))}

      </div>

    </section>
    </>
  );
}

export default Skills;