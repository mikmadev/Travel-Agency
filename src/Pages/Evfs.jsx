import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
function Evfs() {
    return (
        <>
            <div className="tour-header py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div>
                                    <h1 className="fw-bold text-dark" style={{ borderBottom: '3px solid #28a745', display: 'inline-block', paddingBottom: '5px' }}>
                                        Everest View from Syangboche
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
                                            <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/From-Dingboche-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 1" />
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Everest-Base-Camp-Fly-Over-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 2" />
                                        </SwiperSlide>

                                    </Swiper>
                                </div>


                            </div>
                            <section className="mb-5">
                                <div className="card border-0 bg-light p-4 rounded-4 shadow-sm">
                                    <h4 className="fw-bold text-success mb-3">
                                        Everest View from Syangboche
                                    </h4>
                                    <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                        Our Everest view from Syangboche tour package includes flying to <strong>Syangboche</strong>, a best view point of Mt. Everest. We will fly to Lukla for fueling and then fly to Syangboche. We will have a lovely breakfast at Syangboche with Everest view and after that we will fly back to Kathmandu.
                                    </p>

                                    <div className="d-flex flex-wrap gap-2 mt-3">
                                        <span className="badge bg-success p-2 fs-6"> Total Time: 2.5 Hours</span>
                                        <span className="badge bg-primary p-2 fs-6"> Best Value: Low Price</span>
                                    </div>

                                    <p className="mt-4 mb-0 small text-dark fw-bold">
                                        "Suitable for taking a look at the Mt. Everest from Low altitude with low price by Helicopter ride."
                                    </p>
                                    <p className="small text-muted mt-2 fst-italic">
                                        *Everyday as per the booking dates and also the flexible dates submitted by you, it is Guaranteed.
                                    </p>
                                </div>
                            </section>

                            {/* 2. Cost Include & Exclude Section */}
                            <section className="row g-4">
                                {/* Cost Include */}
                                <div className="col-md-6">
                                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                                        <div className="card-header bg-success text-white fw-bold py-3">
                                            Cost Include
                                        </div>
                                        <div className="card-body bg-white">
                                            <ul className="list-unstyled mb-0">
                                                <li className="mb-3 d-flex align-items-start">
                                                    <span className="text-success me-2">✔</span>
                                                    <span className="small">Helicopter sightseeing flight to Syangboche and back.</span>
                                                </li>
                                                <li className="mb-3 d-flex align-items-start">
                                                    <span className="text-success me-2">✔</span>
                                                    <span className="small">National park fees.</span>
                                                </li>
                                                <li className="mb-3 d-flex align-items-start">
                                                    <span className="text-success me-2">✔</span>
                                                    <span className="small">All airport and government taxes.</span>
                                                </li>
                                                <li className="mb-0 d-flex align-items-start">
                                                    <span className="text-success me-2">✔</span>
                                                    <span className="small">Hotel-Airport-Hotel pick up and drop.</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* Cost Exclude */}
                                <div className="col-md-6">
                                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                                        <div className="card-header bg-danger text-white fw-bold py-3">
                                            Cost Exclude
                                        </div>
                                        <div className="card-body bg-white">
                                            <p className="small text-muted mb-3">
                                                Items not mentioned in the 'Cost Include' section.
                                            </p>
                                            <ul className="list-unstyled mb-0">
                                                <li className="mb-2 d-flex align-items-start small">
                                                    <span className="text-danger me-2">✘</span> Breakfast/Meals costs.
                                                </li>
                                                <li className="mb-2 d-flex align-items-start small">
                                                    <span className="text-danger me-2">✘</span> Personal expenses & tips.
                                                </li>
                                                <li className="d-flex align-items-start small">
                                                    <span className="text-danger me-2">✘</span> Travel insurance.
                                                </li>
                                            </ul>
                                        </div>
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
                                        <h2 className="fw-bold mb-0">$3,400</h2>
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

export default Evfs
