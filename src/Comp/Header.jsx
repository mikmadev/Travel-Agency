import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
      <section className="border-bottom py-2 bg-white">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-4 d-flex align-items-center">
              <img style={{ height: '60px' }} src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/05/everest-new-logo-1.png" alt="" />
            </div>
            <div className="col-lg-6 col-md-4 text-end">
              <p className="small mb-0 text-muted">GOVT REGD. NO.:189158/74/075</p>
              <p className="small mb-0 text-muted">Call us, we are open 24/7</p>
              <div className="d-flex align-items-center justify-content-end">
                <span className="text-success fw-bold fs-4">+977-98510 60902</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row">
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
              <div className="container">

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                  <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                  <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                      <Link className="nav-link active fw-bold" aria-current="page" to="/">HOME</Link>
                    </li>

                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle fw-bold" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        ABOUT US
                      </a>
                      <ul className="dropdown-menu">
                        <li><Link className="dropdown-item" to="/about">Who We Are?</Link></li>
                        <li><Link className="dropdown-item" to="/btc">Booking Terms & Conditions</Link></li>
                        <li><Link className="dropdown-item" to="/wbwu">Why Book With Us</Link></li>
                      </ul>
                    </li>
                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle fw-bold" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        HELI TOUR
                      </a>
                      <ul className="dropdown-menu">
                        <li><Link className="dropdown-item" to="/Ebcpht">Everest Base Camp Private Heli Tour</Link></li>
                        <li><Link className="dropdown-item" to="Ebcfo">Everest Base Camp Fly Over</Link></li>
                        <li><Link className="dropdown-item" to="/Evfs">Everest View from Syangboche</Link></li>
                        <li><Link className="dropdown-item" to="/Lht">Langtang Heli tour</Link></li>
                       </ul>
                    </li>
                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle fw-bold" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        CHARTER
                      </a>
                      <ul className="dropdown-menu">
                        <li><Link className="dropdown-item" to="/Maratika">Maratika Heli Charter</Link></li>
                        <li><Link className="dropdown-item" to="/Muktinath">Mukti Nath Heli Charter</Link></li>
                       </ul>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link active fw-bold" aria-current="page" to="/review">REVIEWS</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link active fw-bold" aria-current="page" to="/Contact">CONTACT</Link>
                    </li>
                  </ul>

                </div>
              </div>
            </nav>
          </div>
        </div>
      </section>
    </>
  )
}

export default Header
