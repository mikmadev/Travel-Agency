import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation(); // Active page thaha pauna

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    if (window.innerWidth < 992) {
      const navbar = document.getElementById('navbarSupportedContent');
      if (navbar?.classList.contains('show')) {
        const bootstrap = window.bootstrap;
        new bootstrap.Collapse(navbar).hide();
      }
    }
  };

  // Active link check garne function
  const isActive = (path) => location.pathname === path ? 'text-success border-bottom border-2 border-success' : 'text-dark';

  return (
    <>
      {/* Top Header Section - Hide on Sticky */}
      <AnimatePresence>
        {!isSticky && (
          <motion.section 
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="border-bottom py-2 bg-white d-none d-lg-block"
          >
            <div className="container">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <Link to="/">
                    <img style={{ height: '55px' }} src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/05/everest-new-logo-1.png" alt="Logo" />
                  </Link>
                </div>
                <div className="col-md-6 text-end">
                  <span className="small text-muted me-3">GOVT REGD. NO.:189158/74/075</span>
                  <a href="tel:+9779851060902" className="text-success fw-bold fs-5 text-decoration-none">+977-98510 60902</a>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Navbar Section */}
      <nav className={`navbar navbar-expand-lg bg-white ${isSticky ? 'fixed-top shadow-sm py-2' : 'py-3'}`} style={{ transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)' }}>
        <div className="container">
          {/* Mobile Logo (Only shows when sticky or on mobile) */}
          {(isSticky || window.innerWidth < 992) && (
            <Link className="navbar-brand d-lg-none" to="/">
              <img style={{ height: '40px' }} src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/05/everest-new-logo-1.png" alt="Logo" />
            </Link>
          )}

          <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
            <span className="navbar-toggler-icon" />
          </button>
          
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
              <li className="nav-item">
                <Link className={`nav-link fw-bold px-2 ${isActive('/')}`} to="/" onClick={handleNavClick}>HOME</Link>
              </li>

              <li className="nav-item dropdown custom-dropdown">
                <a className="nav-link dropdown-toggle fw-bold text-dark px-2" href="#" role="button" data-bs-toggle="dropdown">
                  ABOUT US
                </a>
                <ul className="dropdown-menu border-0 shadow-lg p-3 rounded-3">
                  <li><Link className="dropdown-item rounded-2 py-2" to="/about" onClick={handleNavClick}>Who We Are?</Link></li>
                  <li><Link className="dropdown-item rounded-2 py-2" to="/btc" onClick={handleNavClick}>Booking Terms & Conditions</Link></li>
                  <li><Link className="dropdown-item rounded-2 py-2" to="/wbwu" onClick={handleNavClick}>Why Book With Us</Link></li>
                </ul>
              </li>

              <li className="nav-item dropdown custom-dropdown">
                <a className="nav-link dropdown-toggle fw-bold text-dark px-2" href="#" role="button" data-bs-toggle="dropdown">
                  HELI TOUR
                </a>
                <ul className="dropdown-menu border-0 shadow-lg p-3 rounded-3" style={{minWidth: '250px'}}>
                  <li><Link className="dropdown-item rounded-2 py-2" to="/Ebcpht" onClick={handleNavClick}>Everest Base Camp Private Heli</Link></li>
                  <li><Link className="dropdown-item rounded-2 py-2" to="/Ebcfo" onClick={handleNavClick}>Everest Base Camp Fly Over</Link></li>
                  <li><Link className="dropdown-item rounded-2 py-2" to="/Evfs" onClick={handleNavClick}>Everest View from Syangboche</Link></li>
                  <li><Link className="dropdown-item rounded-2 py-2" to="/Lht" onClick={handleNavClick}>Langtang Heli tour</Link></li>
                  <li><Link className="dropdown-item rounded-2 py-2" to="/Gtkh" onClick={handleNavClick}>Gorakhshep to Kathmandu</Link></li>
                </ul>
              </li>

              <li className="nav-item dropdown custom-dropdown">
                <a className="nav-link dropdown-toggle fw-bold text-dark px-2" href="#" role="button" data-bs-toggle="dropdown">
                  CHARTER
                </a>
                <ul className="dropdown-menu border-0 shadow-lg p-3 rounded-3">
                  <li><Link className="dropdown-item rounded-2 py-2" to="/Maratika" onClick={handleNavClick}>Maratika Heli Charter</Link></li>
                  <li><Link className="dropdown-item rounded-2 py-2" to="/Muktinath" onClick={handleNavClick}>Mukti Nath Heli Charter</Link></li>
                </ul>
              </li>

              <li className="nav-item">
                <Link className={`nav-link fw-bold px-2 ${isActive('/review')}`} to="/review" onClick={handleNavClick}>REVIEWS</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link fw-bold px-2 ${isActive('/Contact')}`} to="/Contact" onClick={handleNavClick}>CONTACT</Link>
              </li>
            </ul>
            
            {/* Book Now Button in Header */}
            <div className="ms-lg-3 d-none d-lg-block">
              <Link to="/Contact" className="btn btn-success rounded-pill px-4 fw-bold shadow-sm">BOOK NOW</Link>
            </div>
          </div>
        </div>
      </nav>
      {/* Spacer taaki content navbar ko muni na chhopiyos */}
      {isSticky && <div style={{ height: '70px' }}></div>}
    </>
  )
}

export default Header