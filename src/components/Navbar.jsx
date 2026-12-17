import "./Navbar.css";

function Navbar(){
    return(
       <header className="navbar">
        <div className="container navbar-inner">
            <a href="#accueil" className="navbar-logo">aliou.dev</a>
            <nav className="navbar-links">
                 <a href="#a-propos">01 à propos</a>
          <a href="#projets">02 projets</a>
          <a href="#contact">03 contact</a>
        </nav>
      </div>
    </header>


        


        
    );
}
export default Navbar