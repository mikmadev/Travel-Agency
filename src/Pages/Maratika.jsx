import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
function Maratika() {
    return (
        <>
            <div className="tour-header py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div>
                                    <h1 className="fw-bold text-dark" style={{ borderBottom: '3px solid #28a745', display: 'inline-block', paddingBottom: '5px' }}>
                                        Maratika Heli Charter
                                    </h1>
                                </div>

                                {/* Green Duration Box (Right Side) */}
                                <div className="text-center shadow-sm" style={{ backgroundColor: '#28a745', color: 'white', borderRadius: '5px', minWidth: '60px' }}>
                                    <div className="p-2 fw-bold fs-3">1</div>
                                    <div className="bg-white text-success small py-1 border border-success fw-bold" style={{ borderRadius: '0 0 5px 5px' }}>
                                        Day
                                    </div>
                                </div>
                            </div>
                            <div className="position-relative overflow-hidden rounded-3 shadow" style={{ height: '500px', backgroundColor: '#e9ecef' }}>

                                {/* ----- Yaha Tapai ko Swiper Component Bascha ----- */}
                                <div className="d-flex justify-content-center align-items-center h-100">
                                    <Swiper
                                        navigation={true}
                                        loop={true}
                                        modules={[Navigation]}
                                        className="mySwiper h-100"
                                    >
                                        <SwiperSlide>
                                            <img src="https://everestassistance.com/wp-content/uploads/2018/04/Maratika-Heli-tour-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 1" />
                                        </SwiperSlide>
                                       

                                    </Swiper>
                                </div>
                            </div>
<section className="mb-5">
        <div className="card border-0 bg-light p-4 rounded-4 shadow-sm border-start border-success border-5">
          <h2 className="fw-bold text-dark mb-3"> Maratika (Halesi Mahadev) Heli Charter</h2>
          <p className="text-muted" style={{ lineHeight: '1.8' }}>
            A sacred pilgrimage to the Khotang district. This trip allows you to visit the <strong>Maratika Monastery</strong> and the famous <strong>Halesi Mahadev Cave</strong>, a site revered by both Hindus and Buddhists for long life and Lord Shiva.
          </p>
          <div className="d-flex flex-wrap gap-2 mt-2">
            
            <span className="badge bg-success p-2 fs-6"> 3 Hours Round Trip</span>
          </div>
        </div>
      </section>

      {/* 2. Itinerary Section */}
      <section className="mb-5">
        <h4 className="fw-bold mb-4"> Itinerary Details</h4>
        <div className="ms-2 border-start border-2 border-success ps-4">
          <div className="mb-4">
            <h6 className="fw-bold">Hotel Pickup & Airport Transfer</h6>
            <p className="small text-muted">Early morning transfer to Kathmandu Domestic Airport.</p>
          </div>
          <div className="mb-4">
            <h6 className="fw-bold">Flight to Khotang (~50 min)</h6>
            <p className="small text-muted">Scenic flight to the Halesi region with a brief refueling stop at Lamidanda if needed.</p>
          </div>
          <div className="mb-4 bg-white p-3 border rounded-3 shadow-sm">
            <h6 className="fw-bold text-success">Landing & Exploration (1–2 Hours)</h6>
            <ul className="small text-muted ps-3 mb-0">
              <li>Perform religious rituals and prayer ceremonies.</li>
              <li>Explore the three mysterious caves: <strong>Shiva, Nandi, and Bhairav.</strong></li>
              <li>Visit the sacred Maratika Monastery.</li>
            </ul>
          </div>
          <div className="mb-0">
            <h6 className="fw-bold">Return Flight</h6>
            <p className="small text-muted">Fly back to Kathmandu and transfer back to your hotel.</p>
          </div>
        </div>
      </section>

      {/* 3. Booking & Why This Charter */}
      <section className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm rounded-4 bg-dark text-white p-4 text-center">
            <h5 className="fw-bold text-success mb-3"> Booking & Cost</h5>
            <div className="mb-2">
              <span className="d-block small opacity-75">Private Charter</span>
              <span className="fw-bold text-warning fs-5">$2,800 – $3,500</span>
            </div>
            <div className="mb-0">
              <span className="d-block small opacity-75">Group Sharing</span>
              <span className="fw-bold text-warning fs-5">$700 – $900</span>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm rounded-4 p-4 bg-light">
            <h5 className="fw-bold"> Why Choose This?</h5>
            <ul className="list-unstyled small text-muted mb-0">
              <li className="mb-2"> <strong>Time-Saving:</strong> Avoid 10–12 hours of grueling drive.</li>
              <li className="mb-2"> <strong>Spiritual:</strong> Site of Guru Rinpoche's immortality.</li>
              <li className="mb-0"> <strong>Accessible:</strong> Only 5 min walk from landing to cave.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Best Time & Essentials */}
      <section className="row g-4">
        <div className="col-md-7">
          <h4 className="fw-bold mb-3"> Best Time to Visit</h4>
          <div className="p-3 border rounded-3 bg-white shadow-sm">
            <p className="small mb-2"><strong>Festivals:</strong> Shivaratri, Ram Navami, & Teej (Very vibrant but crowded).</p>
            <p className="small mb-0"><strong>Weather:</strong> Year-round, but <strong>Spring & Autumn</strong> offer the clearest flight paths.</p>
          </div>
        </div>
        <div className="col-md-5">
          <h4 className="fw-bold mb-3"> Essentials</h4>
          <div className="p-3 border rounded-3 bg-light">
            <p className="small mb-1"> <strong>Included:</strong> Heli, transfers, taxes.</p>
            <p className="small mb-0"> <strong>Excluded:</strong> Donations, meals, insurance.</p>
          </div>
        </div>
      </section>
                        </div>
                        <div className="col-lg-3">
                            <div className="card shadow-sm border-light rounded-4 sticky-top" style={{ maxWidth: '350px' }}>
                                {/* 1. Price Section */}
                                <div className="card-body p-4 border-bottom">
                                    <p className="text-muted small mb-1">From</p>
                                    <div className="d-flex align-items-baseline">
                                        <h2 className="fw-bold mb-0">$3,500</h2>
                                        <span className="text-muted ms-2">/ Adult</span>
                                    </div>
                                </div>

                                {/* 2. Action Section */}
                                <div className="card-body p-4 text-center">
                                    {/* Book Now Button */}
                                    <button className="btn btn-success w-100 rounded-pill py-3 fw-bold mb-3 fs-5" style={{ backgroundColor: '#48a274', border: 'none' }}>
                                        Book Now
                                    </button>

                                    {/* Make Enquiry Link */}
                                    <a href="#" className="text-success fw-bold text-decoration-underline small">
                                        Make Enquiry
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Maratika
