import { Moon, Sun } from "lucide-react";

export function Navbar({ theme, toggleTheme }) {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <a href="#" className="logo">
          &lt;Maristela<span>.dev</span> /&gt;
        </a>

        <nav className="nav-links">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>

          <button
            onClick={toggleTheme}
            className="theme-btn"
            aria-label="Alternar tema claro ou escuro"
            title={theme === "light" ? "Ativar modo escuro" : "Ativar modo claro"}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
}