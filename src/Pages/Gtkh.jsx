import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

function Gtkh() {
    return (
        <>
            <div className="tour-header py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div>
                                    <h1 className="fw-bold text-dark" style={{ borderBottom: '3px solid #28a745', display: 'inline-block', paddingBottom: '5px' }}>
                                        Gorakshep to Kathmandu Helicopter Flight
                                    </h1>
                                    <p className="text-muted mt-2">Fast 65-minute alternative to a 4–5 day trek.</p>
                                </div>

                                {/* Green Duration Box */}
                                <div className="text-center shadow-sm" style={{ backgroundColor: '#28a745', color: 'white', borderRadius: '5px', minWidth: '70px' }}>
                                    <div className="p-2 fw-bold fs-3">65</div>
                                    <div className="bg-white text-success small py-1 border border-success fw-bold" style={{ borderRadius: '0 0 5px 5px' }}>
                                        Mins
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
                                        <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Everest-Base-Camp-Fly-Over-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Gorakshep Aerial View" />
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/From-Dingboche-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Heli over Khumbu" />
                                    </SwiperSlide>
                                </Swiper>
                            </div>

                            {/* Description Section */}
                            <section className="my-5">
                                <div className="card border-0 bg-light p-4 rounded-4 shadow-sm">
                                    <h4 className="fw-bold text-success mb-3">Flight Highlights</h4>
                                    <ul className="text-muted mb-4" style={{ lineHeight: '1.8', listStyleType: 'none', paddingLeft: 0 }}>
                                        <li> <strong>Aerial Views:</strong> Glimpses of Mt. Everest, Lhotse, Nuptse, and Ama Dablam.</li>
                                        <li> <strong>Landmarks:</strong> Bird’s-eye views of EBC, Kala Patthar, and Tengboche Monastery.</li>
                                        <li> <strong>Landscape:</strong> Fly over Khumbu Glacier and turquoise lakes.</li>
                                    </ul>
                                    
                                    <h4 className="fw-bold text-success mb-3">Why Choose This Flight?</h4>
                                    <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                        Avoid the physical strain of retracing rugged trails through Lobuche and Namche Bazaar. This flight reduces a multi-day trek to just over an hour, making it ideal for those with limited time or physical exhaustion.
                                    </p>

                                    <div className="d-flex flex-wrap gap-2 mt-3">
                                        <span className="badge bg-success p-2 fs-6">Altitude: 5,164m</span>
                                        <span className="badge bg-primary p-2 fs-6">Duration: 1 Hour 5 Mins</span>
                                    </div>
                                </div>
                            </section>

                            {/* Itinerary Section */}
                            <section className="mb-5">
                                <h4 className="fw-bold text-dark mb-4">Itinerary & Logistics</h4>
                                <div className="row g-3">
                                    <div className="col-md-4">
                                        <div className="p-3 border rounded-3 bg-white shadow-sm text-center">
                                            <h6 className="fw-bold text-success">Phase 1</h6>
                                            <p className="small mb-0">Gorakshep to Pheriche (15 mins)</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="p-3 border rounded-3 bg-white shadow-sm text-center">
                                            <h6 className="fw-bold text-success">Phase 2</h6>
                                            <p className="small mb-0">Pheriche to Lukla (15 mins)</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="p-3 border rounded-3 bg-white shadow-sm text-center">
                                            <h6 className="fw-bold text-success">Phase 3</h6>
                                            <p className="small mb-0">Lukla to Kathmandu (40 mins)</p>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Sticky Booking Card */}
                        <div className="col-lg-4">
                            <div className="card shadow-sm border-light rounded-4 sticky-top" style={{ top: '100px', zIndex: '10' }}>
                                <div className="card-body p-4 border-bottom">
                                    <p className="text-muted small mb-1">Group Sharing (Per Person)</p>
                                    <div className="d-flex align-items-baseline">
                                        <h2 className="fw-bold mb-0 text-success">$1,200</h2>
                                        <span className="text-muted ms-2">/ Adult</span>
                                    </div>
                                    <p className="small text-muted mt-2">Up to 5 passengers per flight.</p>
                                </div>

                                <div className="card-body p-4">
                                    <button className="btn btn-success w-100 rounded-pill py-3 fw-bold mb-3 fs-5" style={{ backgroundColor: '#28a745', border: 'none' }}>
                                        Book Now
                                    </button>
                                    <div className="text-center">
                                        <a href="mailto:everestassistance911@gmail.com" className="text-success fw-bold text-decoration-underline small">
                                            Make Enquiry
                                        </a>
                                    </div>
                                    <hr />
                                    <div className="mt-3">
                                        <h6 className="fw-bold small">Private Charter</h6>
                                        <p className="text-muted small">Exclusive use of the aircraft for individuals or private groups.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Gtkh