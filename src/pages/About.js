import React from "react";

export default function About() {
  return (
    <section className="about-section py-5 text-white">
      <div className="container">

        {/* HEADER */}
        <div className="text-center mb-5 fade-in">
          <h2 className="display-5 fw-bold text-white">
            À Propos de{" "}
            <span className="luxetext">SaLuxe</span>
          </h2>

          <p className="text-light mx-auto" style={{ maxWidth: "650px" }}>
            Une histoire de passion, d'excellence et de dévouement à l'art culinaire
          </p>
        </div>

        {/* STORY SECTION */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6 slide-right">
            <h4 className="text-warning mb-3">Notre Histoire</h4>

            <p className="text">
              Fondé en 2015, SaLuxe est né d’une vision simple mais ambitieuse :
              rendre l’excellence gastronomique accessible à tous, où qu’ils soient.
            </p>

            <p className="text">
              Nos chefs étoilés travaillent chaque jour pour créer des expériences
              culinaires mémorables, en combinant techniques traditionnelles et innovations modernes.
            </p>

            <p className="text">
              Chaque plat est une célébration de saveurs, préparé avec des
              ingrédients soigneusement sélectionnés.
            </p>
          </div>

          <div className="col-md-6">
            <div className="story-img shadow-lg slide-left">
              <img
                src="https://images.unsplash.com/photo-1616671276441-2f2c277b8bf9?auto=format&fit=crop&w=800&q=80"
                alt="Chef"
                className="img-fluid rounded-4"
              />
              <div className="img-overlay"></div>
            </div>
          </div>
        </div>

        {/* VALUES GRID */}
        <div className="row g-4">
          {/* PASSION */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="value-card">
              <div className="value-icon">
                <i className="bi bi-heart-fill"></i>
              </div>
              <h5 className="text-warning mb-2">Passion</h5>
              <p className="p small">
                L'amour de la cuisine guide chacune de nos créations.
              </p>
            </div>
          </div>

          {/* TEAM */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="value-card">
              <div className="value-icon">
                <i className="bi bi-people-fill"></i>
              </div>
              <h5 className="text-warning mb-2">Équipe</h5>
              <p className="p  small">
                Des professionnels dévoués à votre satisfaction.
              </p>
            </div>
          </div>

          {/* DURABILITY */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="value-card">
              <div className="value-icon">
                <i className="bi bi-leaf-fill"></i>
              </div>
              <h5 className="text-warning mb-2">Durabilité</h5>
              <p className="p  small">
                Engagement envers l’environnement et les producteurs locaux.
              </p>
            </div>
          </div>

          {/* EXCELLENCE */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="value-card">
              <div className="value-icon">
                <i className="bi bi-trophy-fill"></i>
              </div>
              <h5 className="text-warning mb-2">Excellence</h5>
              <p className="p small">
                Qualité premium dans chaque assiette.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
