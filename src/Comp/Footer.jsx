import React from 'react';
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { Link } from 'react-router-dom';
function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">
          
          {/* 1. Logo and Brief Info */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold text-success">EVEREST</h4>
            <p className="small text-secondary mt-3">
              Everest Experience and Assistance is a well-known company in Nepal providing 
              complete assistance for trips to Nepal's Himalayan regions.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/about" className="text-secondary text-decoration-none">About Us</Link></li>
              <li className="mb-2"><Link to="/Contact" className="text-secondary text-decoration-none">Contact Us</Link></li>
            </ul>
          </div>

          {/* 3. Contact Details */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p className="small text-secondary mb-2"> Kathmandu, Nepal</p>
            <p className="small text-secondary mb-2"> +977-98510 60902</p>
            <p className="small text-secondary mb-2"> info@everestassistance.com</p>
            <div className="mt-3">
              {/* Simple Icons using text or symbols */}
              <span className="me-3"><FaInstagram /></span>
              <span className="me-3"><FaFacebook /></span>
              <span className="me-3"><FaTwitter /></span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Line */}
        <hr className="bg-secondary" />
        <div className="text-center mt-3">
          <p className="small text-secondary mb-0">
            © 2024 Everest Experience and Assistance. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
