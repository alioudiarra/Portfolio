import "./Hero.css";

function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="container hero-content">
        <span className="hero-badge">
          <span className="hero-dot"></span>
          Disponible pour un stage
        </span>

        <p className="hero-hello">&gt; bonjour, je suis</p>
        <h1 className="hero-name">
          Aliou Diarra<span className="hero-cursor">_</span>
        </h1>
        <h2 className="hero-title">
          Étudiant en informatique · Développeur web
        </h2>
        <p className="hero-text">
         Développeur web franco-malien & étudiant à l'ECE. Du front React au back PHP/MySQL, je conçois des sites et des jeux web. En recherche de stage.
        </p>

        <div className="hero-buttons">
          <a href="#projets" className="btn btn-primary">
            Voir mes projets
          </a>
         <a href="/src/components/index.html" target="_blank" rel="noreferrer" className="btn btn-outline">
  Voir mon CV
</a>

        </div>

        <div className="hero-socials">
          <a href="https://github.com/Alioudiarra" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/aliou-diarra-dev/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;