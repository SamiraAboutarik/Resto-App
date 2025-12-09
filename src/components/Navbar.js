import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-luxe sticky-top">
      <div className="container">
        <Link className="navbar-brand text-gradient" to="/">SaLuxe</Link>
        <button
          className="navbar-toggler border-0"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link luxe-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link luxe-link" to="/menu">Menu</Link></li>
            <li className="nav-item"><Link className="nav-link luxe-link" to="/about">About</Link></li>
          </ul>
          <Link to="/cart" className="btn btn-luxe position-relative">
            <i className="bi bi-cart"></i> Cart
            {cartCount > 0 && <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
