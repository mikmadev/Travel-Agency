import React from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

function Abcpht() {
    return (
        <>
            <div className="tour-header py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div>
                                    <h1 className="fw-bold text-dark" style={{ borderBottom: '3px solid #28a745', display: 'inline-block', paddingBottom: '5px' }}>
                                        Annapurna Base Camp Private Heli Tour
                                    </h1>
                                    <p className="text-muted mt-2">Experience the heart of Annapurna in a single morning.</p>
                                </div>

                                {/* Green Duration Box */}
                                <div className="text-center shadow-sm" style={{ backgroundColor: '#28a745', color: 'white', borderRadius: '5px', minWidth: '70px' }}>
                                    <div className="p-2 fw-bold fs-3">1</div>
                                    <div className="bg-white text-success small py-1 border border-success fw-bold" style={{ borderRadius: '0 0 5px 5px' }}>
                                        Day
                                    </div>
                                </div>
                            </div>

                            {/* Image Slider */}
                            <div className="position-relative overflow-hidden rounded-3 shadow" style={{ height: '500px', backgroundColor: '#e9ecef' }}>
                                <Swiper
                                    navigation={true}
                                    loop={true}
                                    modules={[Navigation]}
                                    className="mySwiper h-100"
                                >
                                    <SwiperSlide>
                                        <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/From-Dingboche-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Annapurna Range" />
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Everest-Base-Camp-Fly-Over-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="ABC Base Camp" />
                                    </SwiperSlide>
                                </Swiper>
                            </div>

                            {/* Tour Overview Section */}
                            <section className="my-5">
                                <div className="card border-0 bg-light p-4 rounded-4 shadow-sm">
                                    <h4 className="fw-bold text-success mb-3">Tour Overview</h4>
                                    <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                        The Annapurna Base Camp (ABC) Private Heli Tour is a luxury one-day adventure. While trekking to ABC usually requires at least 6 days, this tour allows you to experience the base camp in a single morning.
                                    </p>
                                    
                                    <h4 className="fw-bold text-success mt-4 mb-3">Key Highlights</h4>
                                    <ul className="text-muted mb-0" style={{ lineHeight: '1.8', listStyleType: 'none', paddingLeft: 0 }}>
                                        <li> <strong>Private & Flexible:</strong> Set your own departure time.</li>
                                        <li> <strong>Customizable:</strong> Flights from Pokhara (standard) or Kathmandu.</li>
                                        <li> <strong>Stunning Views:</strong> Unique aerial perspective of Annapurna ranges and Pokhara lakes.</li>
                                    </ul>

                                    <div className="d-flex flex-wrap gap-2 mt-4">
                                        <span className="badge bg-success p-2 fs-6">Daily Departures</span>
                                        <span className="badge bg-primary p-2 fs-6">Pokhara / Kathmandu Start</span>
                                    </div>
                                </div>
                            </section>

                            {/* Logistics Grid */}
                            <section className="mb-5">
                                <h4 className="fw-bold text-dark mb-4">Logistics & Timeline</h4>
                                <div className="row g-3 text-center">
                                    <div className="col-md-4">
                                        <div className="p-3 border rounded-3 bg-white shadow-sm">
                                            <h6 className="fw-bold text-success">Flight Time</h6>
                                            <p className="small mb-0">Under 40 mins (One way)</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="p-3 border rounded-3 bg-white shadow-sm">
                                            <h6 className="fw-bold text-success">Ground Time</h6>
                                            <p className="small mb-0">30 mins at ABC</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="p-3 border rounded-3 bg-white shadow-sm">
                                            <h6 className="fw-bold text-success">Total Experience</h6>
                                            <p className="small mb-0">2.5 - 3 Hours</p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Cost Include & Exclude Section */}
                            <section className="row g-4">
                                <div className="col-md-6">
                                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                                        <div className="card-header bg-success text-white fw-bold py-3">Cost Include</div>
                                        <div className="card-body bg-white">
                                            <ul className="list-unstyled mb-0 small">
                                                <li className="mb-2">✔ Helicopter flight to ABC and back.</li>
                                                <li className="mb-2">✔ Hotel-Airport-Hotel transfers.</li>
                                                <li className="mb-2">✔ Annapurna National Park fees.</li>
                                                <li>✔ All government taxes.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                                        <div className="card-header bg-danger text-white fw-bold py-3">Cost Exclude</div>
                                        <div className="card-body bg-white">
                                            <ul className="list-unstyled mb-0 small text-muted">
                                                <li className="mb-2">✘ Personal expenses & tips.</li>
                                                <li className="mb-2">✘ Breakfast/Meals costs.</li>
                                                <li>✘ Travel insurance.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Sticky Booking Card */}
                        <div className="col-lg-3">
                        <div className="card shadow-sm border-light rounded-4 sticky-top" style={{ maxWidth: '350px' }}>
                            {/* 1. Price Section */}
                            <div className="card-body p-4 border-bottom">
                                <p className="text-muted small mb-1">From</p>
                                <div className="d-flex align-items-baseline">
                                    <h2 className="fw-bold mb-0">$2,300</h2>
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

export default Abcpht