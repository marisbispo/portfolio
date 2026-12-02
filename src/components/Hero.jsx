import { ArrowDownRight, FolderGit2 } from "lucide-react";

export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <span className="hero-badge">Disponível para oportunidades Front-End & CRM</span>
        <h1>
          Oi, eu sou a Maristela — <span>Desenvolvedora Front-End & CRM</span>.
        </h1>
        <p>
          Construo interfaces web responsivas, aplicações em React e e-mails marketing
          otimizados com foco em performance, acessibilidade e experiência do usuário.
        </p>

        <div className="hero-actions">
          <a href="#projetos" className="btn-primary">
            Ver projetos <FolderGit2 size={18} />
          </a>
          <a href="#contato" className="btn-secondary">
            Entrar em contato <ArrowDownRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}