import { useEffect, useState } from "react";
import "./Conteudo.css";
import { useLanguage } from "../Context/LanguageContext";

import smartstockDashboard from "../assets/Captura de tela 2026-12-09 102448.png";
import smartstockProdutos from "../assets/Captura de tela 2026-12-09 102500.png";
import smartstockCategorias from "../assets/Captura de tela 2026-12-09 104119.png";

const tecnologias = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Git",
  "Figma",
  "Outsystems",
  "Angular",
  "Dart",
  "Flutter",
];

const traducoes = {
  pt: {
    badge: "DISPONÍVEL PARA PROJETOS",
    heroGreeting: "Olá, eu sou",
    heroRole1: "Desenvolvedor Full Stack",
    heroRole2: "Criativo Digital",
    heroDesc:
      "Transformo ideias em experiências digitais, unindo código, design e atenção aos detalhes.",
    btnProjects: "Ver projetos →",
    btnAbout: "Sobre mim ↓",
    figLabel: "FIG. 01 / PERFIL",
    codeComment: "// Um pouco sobre mim",
    codeVar: "perfil",
    codeNameKey: "nome",
    codeAreaKey: "área",
    codeAreaVal: '"Desenvolvimento Web Full Stack"',
    codeFocusKey: "foco",
    codeFocusVal1: '"Design"',
    codeFocusVal2: '"Código"',
    codeLearningKey: "aprendendo",
    projectsKicker: "01 — PORTFÓLIO",
    projectsTitle: "Projetos em destaque",
    projectsSubtitle: "Uma seleção de ideias que ganharam forma na web.",
    projectsCount: "03 PROJETOS DE EXEMPLO",
    modalAboutTitle: "Sobre o projeto",
    modalTechTitle: "Tecnologias utilizadas",
    modalGalleryTitle: "Telas do projeto",
    modalLiveBtn: "Ver projeto online ↗",
    modalRepoBtn: "Ver código no GitHub",
    modalCloseLabel: "Fechar modal",
    projetos: [
      {
        numero: "01",
        categoria: "DASHBOARD",
        titulo: "SmartStock",
        descricao:
          "Um painel para transformar métricas em decisões, com gráficos e indicadores em um só lugar.",
        descricaoCompleta:
          "O SmartStock é uma aplicação web focada em gestão de estoque e análise de indicadores em tempo real. Ele reúne gráficos interativos, alertas de reposição e filtros dinâmicos para ajudar equipes a tomarem decisões mais rápidas com base em dados.",
        tags: ["React", "CSS", "Python"],
        previewClass: "preview-pulse",
        imagens: [
          smartstockDashboard,
          smartstockProdutos,
          smartstockCategorias,
        ],
        linkDemo: "https://seu-link-smartstock.com",
        linkGithub: "https://github.com/Vinicius21454/Smart-Stock.git",
      },
      {
        numero: "02",
        categoria: "E-COMMERCE",
        titulo: "Forma Studio",
        descricao:
          "Uma vitrine digital minimalista para uma coleção fictícia de objetos e mobiliário.",
        descricaoCompleta:
          "Forma Studio é um conceito de e-commerce minimalista criado com foco em tipografia, espaçamento e experiência de compra fluida. Conta com catálogo filtrável, visualização detalhada dos produtos e carrinho interativo.",
        tags: ["React", "CSS", "Figma"],
        previewClass: "preview-forma",
        imagens: [
          "https://placehold.co/900x520/111417/55b884?text=Forma+Studio+-+Vitrine",
          "https://placehold.co/900x520/111417/55b884?text=Forma+Studio+-+Pagina+do+Produto",
          "https://placehold.co/900x520/111417/55b884?text=Forma+Studio+-+Carrinho",
        ],
        linkDemo: "https://seu-link-formastudio.com",
        linkGithub: "https://github.com/seu-usuario/forma-studio",
      },
      {
        numero: "03",
        categoria: "PRODUTIVIDADE",
        titulo: "Focus Board",
        descricao:
          "Um quadro visual para organizar tarefas e acompanhar o progresso sem distrações.",
        descricaoCompleta:
          "O Focus Board foi pensado para organizar fluxos de trabalho no estilo Kanban com visual limpo e sem ruído. Permite criar tarefas, mover cards entre colunas de status e acompanhar prioridades do dia.",
        tags: ["React", "TypeScript", "Figma"],
        previewClass: "preview-focus",
        imagens: [
          "https://placehold.co/900x520/0d1113/55b884?text=Focus+Board+-+Quadro+Kanban",
          "https://placehold.co/900x520/0d1113/55b884?text=Focus+Board+-+Detalhes+da+Tarefa",
          "https://placehold.co/900x520/0d1113/55b884?text=Focus+Board+-+Modo+Foco",
        ],
        linkDemo: "https://seu-link-focusboard.com",
        linkGithub: "https://github.com/seu-usuario/focus-board",
      },
    ],
    aboutKicker: "02 — SOBRE",
    aboutTitle: "Sobre mim",
    aboutP1:
      "Sou uma pessoa curiosa, que gosta de entender como as coisas funcionam e transformar ideias em interfaces que as pessoas conseguem usar com facilidade.",
    aboutP2:
      "Gosto de trabalhar no encontro entre design e código, com atenção à acessibilidade e ao uso em diferentes telas.",
    skillsTitle: "Tecnologias e ferramentas",
    contactKicker: "03 — CONTATO",
    contactTitle: "Vamos conversar",
    contactSubtitle:
      "Tem uma ideia, um projeto ou só quer trocar uma ideia sobre tecnologia?",
    emailLabel: "E-mail",
    whatsappLabel: "WhatsApp",
    githubLabel: "GitHub",
    emailAction: "Enviar e-mail ↗",
    whatsappAction: "Conversar ↗",
    githubAction: "Abrir perfil ↗",
    footerText: "© 2026 Vinícius Marucci Neves / Portfólio pessoal",
    backToTop: "Voltar ao topo ↑",
  },
  en: {
    badge: "AVAILABLE FOR PROJECTS",
    heroGreeting: "Hi, I'm",
    heroRole1: "Full Stack Developer",
    heroRole2: "Digital Creative",
    heroDesc:
      "I turn ideas into digital experiences, combining code, design, and attention to detail.",
    btnProjects: "View projects →",
    btnAbout: "About me ↓",
    figLabel: "FIG. 01 / PROFILE",
    codeComment: "// A bit about me",
    codeVar: "profile",
    codeNameKey: "name",
    codeAreaKey: "field",
    codeAreaVal: '"Full Stack Web Development"',
    codeFocusKey: "focus",
    codeFocusVal1: '"Design"',
    codeFocusVal2: '"Code"',
    codeLearningKey: "learning",
    projectsKicker: "01 — PORTFOLIO",
    projectsTitle: "Featured projects",
    projectsSubtitle: "A selection of ideas brought to life on the web.",
    projectsCount: "03 SAMPLE PROJECTS",
    modalAboutTitle: "About the project",
    modalTechTitle: "Technologies used",
    modalGalleryTitle: "Project screens",
    modalLiveBtn: "Live demo ↗",
    modalRepoBtn: "View on GitHub",
    modalCloseLabel: "Close modal",
    projetos: [
      {
        numero: "01",
        categoria: "DASHBOARD",
        titulo: "SmartStock",
        descricao:
          "A dashboard to turn metrics into decisions, bringing charts and KPIs together in one place.",
        descricaoCompleta:
          "SmartStock is a web application focused on inventory management and real-time analytics. It brings together interactive charts, restock alerts, and dynamic filters to help teams make faster data-driven decisions.",
        tags: ["React", "CSS", "Python"],
        previewClass: "preview-pulse",
        imagens: [
          smartstockDashboard,
          smartstockProdutos,
          smartstockCategorias,
        ],
        linkDemo: "https://seu-link-smartstock.com",
        linkGithub: "https://github.com/Vinicius21454/Smart-Stock.git",
      },
      {
        numero: "02",
        categoria: "E-COMMERCE",
        titulo: "ApexCommerce",
        descricao:
          "A minimalist digital storefront for a fictional collection of objects and furniture.",
        descricaoCompleta:
          "Forma Studio is a minimalist e-commerce concept built around clean typography, generous spacing, and a smooth shopping flow. It features a filterable catalog, detailed product views, and an interactive cart.",
        tags: ["React", "CSS", "Figma"],
        previewClass: "preview-forma",
        imagens: [
          "https://placehold.co/900x520/111417/55b884?text=Forma+Studio+-+Storefront",
          "https://placehold.co/900x520/111417/55b884?text=Forma+Studio+-+Product+Page",
          "https://placehold.co/900x520/111417/55b884?text=Forma+Studio+-+Shopping+Cart",
        ],
        linkDemo: "https://seu-link-formastudio.com",
        linkGithub: "https://github.com/seu-usuario/forma-studio",
      },
      {
        numero: "03",
        categoria: "PRODUCTIVITY",
        titulo: "Focus Board",
        descricao:
          "A visual board to organize tasks and track progress without distractions.",
        descricaoCompleta:
          "Focus Board was designed to organize Kanban workflows with a clean, distraction-free interface. It lets users create tasks, move cards across status columns, and keep track of daily priorities.",
        tags: ["React", "TypeScript", "Figma"],
        previewClass: "preview-focus",
        imagens: [
          "https://placehold.co/900x520/0d1113/55b884?text=Focus+Board+-+Kanban+View",
          "https://placehold.co/900x520/0d1113/55b884?text=Focus+Board+-+Task+Details",
          "https://placehold.co/900x520/0d1113/55b884?text=Focus+Board+-+Focus+Mode",
        ],
        linkDemo: "https://seu-link-focusboard.com",
        linkGithub: "https://github.com/seu-usuario/focus-board",
      },
    ],
    aboutKicker: "02 — ABOUT",
    aboutTitle: "About me",
    aboutP1:
      "I'm a curious person who loves understanding how things work and turning ideas into interfaces that people can use effortlessly.",
    aboutP2:
      "I enjoy working at the intersection of design and code, focusing on accessibility and great experiences across different screens.",
    skillsTitle: "Technologies & tools",
    contactKicker: "03 — CONTACT",
    contactTitle: "Let's talk",
    contactSubtitle:
      "Have an idea, a project, or just want to chat about technology?",
    emailLabel: "Email",
    githubLabel: "GitHub",
    whatsappLabel: "WhatsApp",
    emailAction: "Send email ↗",
    whatsappAction: "Chat ↗",
    githubAction: "Open profile ↗",
    footerText: "© 2027 Vinícius Marucci Neves / Personal portfolio",
    backToTop: "Back to top ↑",
  },
};

function Conteudo() {
  const { idioma } = useLanguage();
  const [projetoAtivoId, setProjetoAtivoId] = useState(null);
  const [imagemAtiva, setImagemAtiva] = useState(0);

  const email = "viniciusmarucci13@gmail.com";
  const github = "https://github.com/Vinicius21454";
  const whatsapp = "5519996828182";

  const t = traducoes[idioma];
  const projetoAtivo = t.projetos.find((p) => p.numero === projetoAtivoId);

  function abrirModal(numero) {
    setProjetoAtivoId(numero);
    setImagemAtiva(0);
  }

  function fecharModal() {
    setProjetoAtivoId(null);
  }

  // Fecha o modal com a tecla ESC e trava o scroll da página enquanto estiver aberto
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") fecharModal();
    }

    if (projetoAtivoId) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [projetoAtivoId]);

  return (
    <main className="page" id="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="badge-status">
            <span className="status-dot"></span>
            {t.badge}
          </div>

          <h1 className="hero-title">
            {t.heroGreeting}
            <span>Vinícius Marucci Neves!</span>
          </h1>

          <p className="hero-role">
            {t.heroRole1} <span>/</span> {t.heroRole2}
          </p>

          <p className="hero-desc">{t.heroDesc}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              {t.btnProjects}
            </a>
            <a href="#about" className="btn-secondary">
              {t.btnAbout}
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="code-frame">
            <span className="fig-label">{t.figLabel}</span>

            <div className="code-window">
              <div className="code-header">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="file-name">portfolio.ts</span>
                <span className="file-lang">TS</span>
              </div>

              <div className="code-body">
                <p>
                  <span className="ln">1</span>
                  <span className="comment">{t.codeComment}</span>
                </p>
                <p>
                  <span className="ln">2</span>
                  <span className="kw">const</span> {t.codeVar} = {"{"}
                </p>
                <p>
                  <span className="ln">3</span>
                  &nbsp;&nbsp;{t.codeNameKey}:{" "}
                  <span className="str">"Vinicius Marucci Neves"</span>,
                </p>
                <p>
                  <span className="ln">4</span>
                  &nbsp;&nbsp;{t.codeAreaKey}:{" "}
                  <span className="str">{t.codeAreaVal}</span>,
                </p>
                <p>
                  <span className="ln">5</span>
                  &nbsp;&nbsp;{t.codeFocusKey}: [
                  <span className="str">{t.codeFocusVal1}</span>,{" "}
                  <span className="str">{t.codeFocusVal2}</span>],
                </p>
                <p>
                  <span className="ln">6</span>
                  &nbsp;&nbsp;{t.codeLearningKey}:{" "}
                  <span className="bool">true</span>,
                </p>
                <p>
                  <span className="ln">7</span>
                  {"};"}
                </p>
              </div>

              <div className="code-footer">
                <span className="branch">• main</span>
                <span>UTF-8 &nbsp;/&nbsp; TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section className="section" id="projects">
        <div className="section-top">
          <div>
            <p className="section-kicker">{t.projectsKicker}</p>
            <h2 className="section-title">
              {t.projectsTitle}
              <span className="accent">.</span>
            </h2>
            <p className="section-subtitle">{t.projectsSubtitle}</p>
          </div>
          <span className="count-badge">{t.projectsCount}</span>
        </div>

        <div className="projects-grid">
          {t.projetos.map((projeto) => (
            <article
              className="project-card clickable"
              key={projeto.numero}
              onClick={() => abrirModal(projeto.numero)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  abrirModal(projeto.numero);
                }
              }}
            >
              <div className={`project-preview ${projeto.previewClass}`}>
                <span>{projeto.titulo}</span>
              </div>

              <div className="project-content">
                <p className="project-meta">
                  {projeto.numero} / {projeto.categoria}
                </p>
                <div className="project-header">
                  <h3>{projeto.titulo}</h3>
                  <span className="arrow">↗</span>
                </div>
                <p className="project-desc">{projeto.descricao}</p>

                <div className="tags">
                  {projeto.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SOBRE */}
      <section className="section about-section" id="about">
        <div className="about-left">
          <p className="section-kicker">{t.aboutKicker}</p>
          <h2 className="section-title">
            {t.aboutTitle}
            <span className="accent">.</span>
          </h2>
          <p className="about-text">{t.aboutP1}</p>
          <p className="about-text">{t.aboutP2}</p>
        </div>

        <div className="skills-card">
          <span className="skills-icon">&lt;/&gt;</span>
          <h3>{t.skillsTitle}</h3>
          <div className="skills-list">
            {tecnologias.map((tech) => (
              <span className="skill-pill" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section className="section" id="contact">
        <div className="contact-box">
          <p className="section-kicker">{t.contactKicker}</p>
          <h2 className="section-title">
            {t.contactTitle}
            <span className="accent">?</span>
          </h2>
          <p className="section-subtitle">{t.contactSubtitle}</p>

          <div className="contact-options">
            <article className="contact-card">
              <span className="contact-card-icon">✉</span>
              <div className="contact-card-content">
                <span className="contact-card-label">{t.emailLabel}</span>
                <strong>{email}</strong>
              </div>
              <a href={`mailto:${email}`} className="contact-card-action">
                {t.emailAction}
              </a>
            </article>

            <article className="contact-card">
              <span className="contact-card-icon">◇</span>
              <div className="contact-card-content">
                <span className="contact-card-label">{t.githubLabel}</span>
                <strong>Vinicius21454</strong>
              </div>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="contact-card-action"
              >
                {t.githubAction}
              </a>
            </article>

            <article className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
              </span>
              <div className="contact-card-content">
                <span className="contact-card-label">{t.whatsappLabel}</span>
                <strong>(19) 99682-8182</strong>
              </div>
              <a
                href={`https://web.whatsapp.com/send?phone=${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="contact-card-action"
              >
                {t.whatsappAction}
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>{t.footerText}</p>
        <a href="#home">{t.backToTop}</a>
      </footer>

      {/* MODAL DO PROJETO */}
      {projetoAtivo && (
        <div
          className="modal-overlay"
          onClick={fecharModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="modal-meta">
                  {projetoAtivo.numero} / {projetoAtivo.categoria}
                </p>
                <h2 className="modal-title" id="modal-project-title">
                  {projetoAtivo.titulo}
                  <span className="accent">.</span>
                </h2>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={fecharModal}
                aria-label={t.modalCloseLabel}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              {/* GALERIA DE IMAGENS */}
              <div className="modal-gallery">
                <div className="modal-main-image">
                  <img
                    src={projetoAtivo.imagens[imagemAtiva]}
                    alt={`${projetoAtivo.titulo} - ${imagemAtiva + 1}`}
                  />
                </div>

                {projetoAtivo.imagens.length > 1 && (
                  <div className="modal-thumbs">
                    {projetoAtivo.imagens.map((img, index) => (
                      <button
                        type="button"
                        key={img}
                        className={`modal-thumb ${
                          imagemAtiva === index ? "active" : ""
                        }`}
                        onClick={() => setImagemAtiva(index)}
                      >
                        <img
                          src={img}
                          alt={`${projetoAtivo.titulo} preview ${index + 1}`}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* DESCRIÇÃO E TECNOLOGIAS */}
              <div className="modal-info">
                <div className="modal-block">
                  <h3>{t.modalAboutTitle}</h3>
                  <p>{projetoAtivo.descricaoCompleta}</p>
                </div>

                <div className="modal-block">
                  <h3>{t.modalTechTitle}</h3>
                  <div className="tags">
                    {projetoAtivo.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-links">
                  {projetoAtivo.linkDemo && (
                    <a
                      href={projetoAtivo.linkDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      {t.modalLiveBtn}
                    </a>
                  )}
                  {projetoAtivo.linkGithub && (
                    <a
                      href={projetoAtivo.linkGithub}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                    >
                      {t.modalRepoBtn}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Conteudo;
