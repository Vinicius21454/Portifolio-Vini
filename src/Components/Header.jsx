import "./Header.css";
import { useLanguage } from "../Context/LanguageContext"; // ajuste o caminho se necessário

const traducoesHeader = {
  pt: {
    logo: "portfólio",
    home: "Início",
    projects: "Projetos",
    about: "Sobre",
    contact: "Contato ↗",
    toggleBtn: "🇺🇸 EN",
  },
  en: {
    logo: "portfolio",
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact ↗",
    toggleBtn: "🇧🇷 PT",
  },
};

function Header() {
  const { idioma, alternarIdioma } = useLanguage();
  const t = traducoesHeader[idioma];

  return (
    <header className="header">
      <div className="title">
        <span className="logo-icon">&lt;/&gt;</span>
        <h4>
          {t.logo}
          <span className="dot">.</span>
        </h4>
      </div>

      <nav className="links">
        <ul>
          <li>
            <a href="#home">{t.home}</a>
          </li>
          <li>
            <a href="#projects">{t.projects}</a>
          </li>
          <li>
            <a href="#about">{t.about}</a>
          </li>
        </ul>
      </nav>

      <div className="header-actions">
        <div className="btn-contact">
          <a href="#contact">{t.contact}</a>
        </div>

        <button
          type="button"
          className="btn-lang"
          onClick={alternarIdioma}
          aria-label="Alternar idioma"
        >
          {t.toggleBtn}
        </button>
      </div>
    </header>
  );
}

export default Header;
