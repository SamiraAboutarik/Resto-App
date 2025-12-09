import React from "react";

export default function Loader() {
  return (
    <div className="loader-overlay d-flex align-items-center justify-content-center">
      <div className="text-center fade-in">

        {/* Logo Animation */}
        <div className="position-relative mb-4">
          {/* Ping background */}
          <div className="ping-bg position-absolute rounded-4"></div>

          {/* Main Icon Box */}
          <div className="loader-icon rounded-4 d-flex align-items-center justify-content-center shadow-lg bounce">
            <i className="bi bi-stars text-white fs-1"></i>
          </div>
        </div>

        {/* Text */}
        <h2 className="loader-title mb-2">SaLuxe</h2>
        <p className="text-muted">Préparation de votre expérience...</p>

        {/* Loading Bar */}
        <div className="progress mx-auto mt-4" style={{ width: "260px", height: "8px" }}>
          <div
            className="progress-bar luxebar"
            role="progressbar"
          ></div>
        </div>
      </div>
    </div>
  );
}
