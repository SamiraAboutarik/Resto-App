import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>SaLuxe</h5>
            <p>Experience the finest dining with our premium dishes.</p>
          </div>
          <div className="col-md-4">
            <h5>Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light">Home</a></li>
              <li><a href="/menu" className="text-light">Menu</a></li>
              <li><a href="/about" className="text-light">About</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Contact</h5>
            <p>Email: info@samiraluxe.com</p>
            <p>Phone: +1 234 567 890</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;