import "./About.css";

const skills = ["React", "JavaScript", "PHP", "MySQL", "HTML5", "CSS3", "API"];

function About() {
  return (
    <section id="a-propos" className="about">
      <div className="container">
        <h2 className="section-title">01 // à propos</h2>
        <div className="about-grid">
          <p className="about-text">
            D'origine malienne et passionné par le code, le football et l'IA, j'aime créer des projets concrets qui mêlent ces univers tout en mettant ma culture en avant. Mon objectif : devenir développeur web full-stack.
          </p>
          <ul className="about-skills">
            {skills.map((skill) => (
              <li key={skill} className="skill-tag">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;