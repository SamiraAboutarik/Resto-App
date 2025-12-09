import React from "react";

const Home = () => {
  return (
    <div className="home-page">

      {/* ==================== HERO SECTION ==================== */}
      <section className="hero-section position-relative d-flex align-items-center justify-content-center text-center">
        <img
          src="https://images.unsplash.com/photo-1744776411221-702f2848b0b2?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Restaurant"
          className="hero-bg"
        />

        <div className="hero-overlay"></div>

        <div className="hero-content container position-relative">
          <div className="badge-luxe mb-4">
            <i className="bi bi-stars me-2"></i> Expérience Gastronomique Premium
          </div>

          <h1 className="hero-title mb-4">
            Bienvenue au  
            <span className="luxury-gradient"> SaLuxe </span>
          </h1>

          <p className="hero-subtitle mx-auto mb-5">
            Une cuisine raffinée où chaque plat est une œuvre d’art.  
            Saveurs exquises, ingrédients premium et service d’exception.
          </p>

          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <a href="/menu" className="btn btn-luxe px-5 py-3">Découvrir le Menu</a>
            <a href="/about" className="btn btn-outline-luxe px-5 py-3">En savoir plus</a>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-wheel"></div>
        </div>
      </section>

      {/* ==================== FEATURES ==================== */}
      <section className="features-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-4">
            Pourquoi choisir  
            <span className="luxury-gradient"> SaLuxe?</span>
          </h2>

          <p className="text-muted text-center mb-5">
            Une expérience culinaire unique qui allie tradition et innovation
          </p>

          <div className="row g-4 justify-content-center">

            {/* Feature 1 */}
            <div className="col-md-4">
              <div className="feature-card text-center p-4">
                <div className="icon-box mb-3">
                  <i className="bi bi-award"></i>
                </div>
                <h4 className="fw-bold">Chefs Étoilés</h4>
                <p className="text-muted">
                  Des plats d’exception créés par des chefs primés.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="col-md-4">
              <div className="feature-card text-center p-4">
                <div className="icon-box mb-3">
                  <i className="bi bi-clock-history"></i>
                </div>
                <h4 className="fw-bold">Service Rapide</h4>
                <p className="text-muted">
                  Un service fluide et professionnel pour une expérience parfaite.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="col-md-4">
              <div className="feature-card text-center p-4">
                <div className="icon-box mb-3">
                  <i className="bi bi-gem"></i>
                </div>
                <h4 className="fw-bold">Qualité Premium</h4>
                <p className="text-muted">
                  Ingrédients frais et soigneusement sélectionnés.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
