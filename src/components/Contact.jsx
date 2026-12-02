import { Briefcase, Code2, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contato">
      <div className="container">
        <div className="contact-box">
          <span className="section-tag">// vamos conversar</span>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            Pronta para o próximo desafio
          </h2>
          <p>
            Estou à procura de oportunidades como Desenvolvedora Front-End ou CRM. Se tens uma
            vaga ou projeto em mente, fala comigo!
          </p>

          <div className="contact-links">
            <a
              href="https://github.com/marisbispo"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Code2 size={18} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/SEU-LINKEDIN"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Briefcase size={18} /> LinkedIn
            </a>
            <a href="mailto:seuemail@exemplo.com" className="btn-primary">
              <Mail size={18} /> Enviar E-mail
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}