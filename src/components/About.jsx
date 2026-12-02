export function About() {
  const skills = {
    "Front-End": ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "WordPress", "Figma"],
    "CRM & Automação": ["Adobe Campaign", "Salesforce", "Dinamize", "HTML E-mail Responsivo"],
    "Back-End & Dados (Estudos)": ["C#", "SQL", "Entity Framework", "Node.js", "Git & GitHub"],
  };

  return (
    <section id="sobre">
      <div className="container">
        <span className="section-tag">// trajetória</span>
        <h2 className="section-title">Sobre mim & Stack</h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              Sou desenvolvedora com experiência sólida na criação de sites, temas WordPress,
              interfaces responsivas e desenvolvimento de e-mails marketing de alta compatibilidade.
            </p>
            <p>
              Ao longo da minha carreira, atuei tanto no desenvolvimento Front-End quanto em
              operações de CRM e automação de campanhas com ferramentas como Adobe Campaign,
              Salesforce e Dinamize.
            </p>
            <p>
              Atualmente, estou aprofundando meus conhecimentos no ecossistema React e expandindo
              minha base full-stack com C#, SQL e Entity Framework.
            </p>
          </div>

          <div className="skills-box">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="skills-group">
                <h4>{group}</h4>
                <div className="tech-list" style={{ marginBottom: 0 }}>
                  {items.map((skill) => (
                    <span key={skill} className="tech-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}