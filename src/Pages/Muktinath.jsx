import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
function Muktinath() {
    return (
        <>
            <div className="tour-header py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div>
                                    <h1 className="fw-bold text-dark" style={{ borderBottom: '3px solid #28a745', display: 'inline-block', paddingBottom: '5px' }}>
                                        Mukti Nath Heli Charter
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
                                            <img src="https://everestassistance.com/wp-content/uploads/2018/04/background-1350x900-43.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 1" />
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Everest-Base-Camp-Fly-Over-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 2" />
                                        </SwiperSlide>

                                    </Swiper>
                                </div>


                            </div>
                            <section className="mb-5">
                                <div className="card border-0 bg-light p-4 rounded-4 shadow-sm border-start border-success border-5">
                                    <h2 className="fw-bold text-dark mb-3"> Muktinath Helicopter Tour</h2>
                                    <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                        The most efficient way to visit the sacred <strong>Muktinath Temple (3,710m)</strong> in Mustang. This site is uniquely revered by both Hindus as a "Place of Liberation" and Buddhists as a site of 100 waters and Dakini goddesses.
                                    </p>
                                    <div className="d-flex flex-wrap gap-2 mt-2">
                                        <span className="badge bg-success p-2 fs-6 text-white"> Altitude: 3,710m</span>
                                    </div>
                                </div>
                            </section>

                            {/* 2. Booking & Cost (Grid Layout for 2 Locations) */}
                            <section className="mb-5">
                                <h4 className="fw-bold mb-3"> Booking & Cost (2026 Prices)</h4>
                                <div className="row g-3">
                                    {/* From Pokhara */}
                                    <div className="col-md-6">
                                        <div className="card h-100 border-0 shadow-sm rounded-4 bg-white p-3 border-top border-success border-4">
                                            <h6 className="fw-bold text-success">From Pokhara (~2 Hrs)</h6>
                                            <p className="small mb-1"><strong>Sharing:</strong> $600 – $750 / person</p>
                                            <p className="small mb-0"><strong>Private:</strong> $2,800 – $3,000 (5 pax)</p>
                                        </div>
                                    </div>
                                    {/* From Kathmandu */}
                                    <div className="col-md-6">
                                        <div className="card h-100 border-0 shadow-sm rounded-4 bg-white p-3 border-top border-success border-4">
                                            <h6 className="fw-bold text-success">From Kathmandu (~3.5 Hrs)</h6>
                                            <p className="small mb-1"><strong>Sharing:</strong> $1,000 – $1,200 / person</p>
                                            <p className="small mb-0"><strong>Private:</strong> $4,800 – $5,350 (5 pax)</p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* 3. Itinerary Section */}
                            <section className="mb-5">
                                <h4 className="fw-bold mb-4"> Itinerary (Standard 3-Hour Trip)</h4>
                                <div className="ms-2 border-start border-2 border-success ps-4">
                                    <div className="mb-4">
                                        <h6 className="fw-bold">Morning Pickup & Scenic Flight</h6>
                                        <p className="small text-muted">Fly over Annapurna and Dhaulagiri ranges with a brief refueling stop at Pokhara or Jomsom if needed.</p>
                                    </div>
                                    <div className="mb-4 bg-white p-3 border rounded-3 shadow-sm">
                                        <h6 className="fw-bold text-success">Landing & Darshan (45–60 min)</h6>
                                        <ul className="small text-muted ps-3 mb-0">
                                            <li>Land at Ranipauwa helipad followed by a short hike/horse ride.</li>
                                            <li>Perform Darshan, Puja, and take a holy bath under 108 water spouts.</li>
                                            <li>Visit Mebar Lha Gomba to see the "miraculous fire" (Jwala Mai).</li>
                                        </ul>
                                    </div>
                                    <div className="mb-0">
                                        <h6 className="fw-bold">Return Flight</h6>
                                        <p className="small text-muted">Fly back to your starting city and transfer back to your hotel.</p>
                                    </div>
                                </div>
                            </section>

                            {/* 4. Why This Tour & Essentials */}
                            <section className="row g-4">
                                <div className="col-md-7">
                                    <h4 className="fw-bold mb-3"> Why This Tour?</h4>
                                    <div className="p-3 border rounded-3 bg-light shadow-sm small text-muted">
                                        <p className="mb-2"> <strong>Avoid the Road:</strong> Skip the 2-day grueling drive over rough dirt roads.</p>
                                        <p className="mb-2"> <strong>Ideal for Seniors:</strong> Easiest way for elderly pilgrims to visit.</p>
                                        <p className="mb-0"> <strong>Sacred Fossils:</strong> Find Shaligram stones in nearby Kali Gandaki riverbed.</p>
                                    </div>
                                </div>
                                <div className="col-md-5">
                                    <h4 className="fw-bold mb-3">Quick Essentials</h4>
                                    <div className="p-3 border rounded-3 bg-success text-white">
                                        <p className="small mb-1"> <strong>Included:</strong> Heli, transfers, ACAP permit, taxes.</p>
                                        <p className="small mb-0"> <strong>Excluded:</strong> Meals, horse rides, puja materials.</p>
                                        <p className="small mt-2 mb-0 fw-bold text-warning">Note: High winds ground helis by midday; early morning is best.</p>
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
                                        <h2 className="fw-bold mb-0">$2,600</h2>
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

export default Muktinath
