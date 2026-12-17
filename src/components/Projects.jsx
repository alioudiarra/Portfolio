import "./Projects.css";

const ME = { name: "Aliou", github: "https://github.com/alioudiarra" };

const projects = [
  // --- PROJETS RÉELS (affichés en cards) ---
  {
    id: "odyssee",
    status: "completed",
    title: "Odyssée",
    description: "Explorateur de pays interactif.",
    details:
      "Application web qui permet d'explorer les pays du monde : recherche, filtres et fiche détaillée pour chaque pays. Projet réalisé en équipe avec React.",
    tags: ["React", "API","Équipe"],
    image: "/src/components/Capture d'écran 2026-12-14 152752.png",
    team: [
      ME,
      { name: "Serkan", github: "https://github.com/Serkaa0" },
      { name: "Jordan", github: "https://github.com/John-Laporte" },
    ],
    github: "https://github.com/DevAppOf/odyssee",
    demo: "https://odyssee-delta.vercel.app/",
  },
  {
    id: "G-Host",
    status: "completed",
    title: "G-HOST",
    description:
      "Panel web qui crée, pilote et surveille des serveurs Garry's Mod dans des conteneurs Docker",
    details:
      "Panel web pour créer, piloter et surveiller des serveurs Garry's Mod dans des conteneurs Docker, sur le modèle des hébergeurs de serveurs de jeu (MTXSERV, Pterodactyl). Projet d'équipe, v1.0.0 rendu le lundi 14 décembre 2026.",
    tags: ["React", "TypeScript", "Docker", "Équipe", "API"],
    image: "/src/components/Capture d'écran 2026-12-17 182055.png",
    team: [
      ME,
      { name: "Serkan", github: "https://github.com/Serkaa0" },
      { name: "Jordan", github: "https://github.com/John-Laporte" },
      { name: "Arthur", github: "https://github.com/Ayusoon" },
    ],
    github: "#",
    demo: "",
  },

  // --- PROJETS EN COURS (affichés en dossiers) ---
  {
    id: "mali-decouverte",
    status: "in-progress",
    title: "Mali Découverte",
    description: "Site vitrine sur le tourisme au Mali.",
    details:
      "Site vitrine pour présenter le tourisme au Mali : lieux à visiter, culture et informations pratiques. Développé en PHP avec une base MySQL. Projet en cours.",
    tags: ["PHP", "MySQL"],
    team: [ME],
    github: "#",
    demo: "",
  },
  {
    id: "jeu-en-c",
    status: "in-progress",
    title: "Jeu en C",
    description: "Projet de jeu développé en langage C.",
    details:
      "Un jeu vidéo développé en langage C que je vais réaliser prochainement.",
    tags: ["C", "À venir"],
    team: [ME],
    github: "#",
    demo: "",
  },
];

function ProjectModal({ project, toggleId }) {
  const isInProgress = project.status === "in-progress";

  return (
    <div className="project-modal">
      <label
        htmlFor={toggleId}
        className="project-backdrop"
        aria-label="Fermer"
      ></label>

      <div className="project-modal-card">
        <label
          htmlFor={toggleId}
          className="project-close"
          aria-label="Fermer"
        >
          ✕
        </label>

               <div className="project-modal-media">
          {isInProgress ? (
            <span className="project-modal-hourglass" role="img" aria-label="Sablier">
              ⏳
            </span>
          ) : (
            project.image && (
              <img
                src={project.image}
                alt={`Aperçu du projet ${project.title}`}
              />
            )
          )}
        </div>


        <div className="project-modal-body">
          {isInProgress && (
            <span className="project-status-badge">En cours</span>
          )}

          <h3 className="project-modal-title">{project.title}</h3>
          <p className="project-modal-lead">{project.description}</p>
          <p className="project-details">{project.details}</p>

          <ul className="project-tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <h4 className="project-subtitle">
            {project.team.length > 1
              ? "Réalisé par"
              : "Réalisé par moi seul"}
          </h4>
          <ul className="project-team">
            {project.team.map((member) => (
              <li key={member.name}>
                <a href={member.github} target="_blank" rel="noreferrer">
                  {member.name} · GitHub
                </a>
              </li>
            ))}
          </ul>

          <div className="project-links">
            {project.github && project.github !== "#" && (
              <a href={project.github} target="_blank" rel="noreferrer">
                Code du projet
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer">
                Démo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RealProjectCard({ project }) {
  const toggleId = `project-${project.id}`;

  return (
    <article className="project-card">
      <input type="checkbox" id={toggleId} className="project-toggle" />

      <label htmlFor={toggleId} className="project-open">
        <div className="project-image">
          {project.image && (
            <img
              src={project.image}
              alt={`Aperçu du projet ${project.title}`}
              loading="lazy"
            />
          )}
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <span className="project-hint">Voir plus +</span>
      </label>

      <ProjectModal project={project} toggleId={toggleId} />
    </article>
  );
}

function InProgressFolder({ project }) {
  const toggleId = `project-${project.id}`;

  return (
    <div className="project-folder-wrapper">
      <input type="checkbox" id={toggleId} className="project-toggle" />

      <label htmlFor={toggleId} className="project-folder">
        <span className="folder-tab" aria-hidden="true"></span>
        <div className="folder-body">
          <span className="folder-icon" aria-hidden="true">📁</span>
          <span className="folder-title">{project.title}</span>
        </div>
      </label>

      <ProjectModal project={project} toggleId={toggleId} />
    </div>
  );
}

function Projects() {
  const realProjects = projects.filter((p) => p.status === "completed");
  const inProgressProjects = projects.filter((p) => p.status === "in-progress");

  return (
    <section id="projets" className="projects">
      <div className="container">
        <h2 className="section-title">02 // projets</h2>

        {/* Projets réels en cards */}
        <div className="projects-grid">
          {realProjects.map((project) => (
            <RealProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Projets en cours sous forme de dossiers */}
        {inProgressProjects.length > 0 && (
          <div className="in-progress-section">
            <h3 className="in-progress-heading">Projets en cours</h3>
            <div className="folders-grid">
              {inProgressProjects.map((project) => (
                <InProgressFolder key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
