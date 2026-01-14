import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
function Ebcfo() {
    return (
        <>
            <div className="tour-header py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div>
                                    <h1 className="fw-bold text-dark" style={{ borderBottom: '3px solid #28a745', display: 'inline-block', paddingBottom: '5px' }}>
                                        Everest Base Camp Fly Over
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
                                        One Day Kathmandu-Lukla-Fly over-Land at Syngboche-Fly back to Kathmandu
                                    </h4>
                                    <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                        We will pick you up early in the morning from your hotel, Quickly we will provide you a boarding pass then we will fly to Lukla, Fly over to the Everest Himalayas. We will land at the <strong>Syngboche</strong> for the breakfast with the <strong>Mt. Everest view</strong> and fly back to the Kathmandu. We will pick you up from the airport and drop you to your hotel in Kathmandu.
                                    </p>
                                    <div className="badge bg-success p-2 mt-2 fs-6" style={{ width: 'fit-content' }}>
                                        Departure: Everyday (Guaranteed)
                                    </div>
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
                                                    <span className="small">Kathmandu to Mt. Everest fly over by Helicopter.</span>
                                                </li>
                                                <li className="mb-3 d-flex align-items-start">
                                                    <span className="text-success me-2">✔</span>
                                                    <span className="small">Airport-Hotel-Airport pick up and drop.</span>
                                                </li>
                                                <li className="mb-3 d-flex align-items-start">
                                                    <span className="text-success me-2">✔</span>
                                                    <span className="small">National park fees.</span>
                                                </li>
                                                <li className="mb-0 d-flex align-items-start">
                                                    <span className="text-success me-2">✔</span>
                                                    <span className="small">All airport taxes and government taxes.</span>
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
                                            <p className="small text-muted mb-0">
                                                {/* Yadi kunai list thapnu chha bhane yaha halnu hola */}
                                                Personal expenses, meals not mentioned, tips for crew, and travel insurance.
                                            </p>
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
                                        <h2 className="fw-bold mb-0">$3,600</h2>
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

export default Ebcfo
