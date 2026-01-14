import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
function Ebcpht() {
    return (
        <div className="tour-header py-4">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8">
                        {/* 1. Title and Duration Badge Section */}
                        <div className="d-flex justify-content-between align-items-start mb-4">
                            <div>
                                <h1 className="fw-bold text-dark" style={{ borderBottom: '3px solid #28a745', display: 'inline-block', paddingBottom: '5px' }}>
                                    Everest Base Camp Helicopter Tour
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

                        {/* 2. Image Placeholder for Swiper */}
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
                                        <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/DSC_0324-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 1" />
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/everest-helicopter-tour-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 2" />
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/DSC_0320-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 3" />
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                            {/* ------------------------------------------------ */}


                            {/* Gallery Button (Bottom Right Overlay) */}

                        </div>
                        <section className="mb-5">
                            <h4 className="fw-bold mb-4 mt-2">- Tour Itinerary (4–5 Hours)</h4>
                            <div className="itinerary-timeline ms-2 border-start border-2 border-success ps-4">
                                <div className="mb-4 position-relative">
                                   <p className="mb-0 text-muted">The flight typically departs between <strong>6:30 AM and 7:00 AM</strong> from Kathmandu.</p>
                                </div>
                                <div className="mb-4">
                                    <h6 className="fw-bold">Kathmandu to Lukla (45 min)</h6>
                                    <p className="small text-muted">Fly over ancient landmarks to the gateway of Everest for refueling.</p>
                                </div>
                                <div className="mb-4">
                                    <h6 className="fw-bold">Lukla to Pheriche & Flyover (20 min)</h6>
                                    <p className="small text-muted">Scenic flight over Namche Bazaar. At Pheriche, the group splits into shuttles (max 3 people) to ensure safety and window seats for everyone.</p>
                                </div>
                                <div className="mb-4 border-start border-success border-3 ps-3 bg-light p-2">
                                    <h6 className="fw-bold text-success">Everest Flyover</h6>
                                    <p className="small mb-0">Soar over Everest Base Camp and the Kala Patthar viewpoint for the best photos of Mt. Everest, Lhotse, and Nuptse.</p>
                                </div>
                                <div className="mb-4">
                                    <h6 className="fw-bold">Breakfast at Hotel Everest View (30–60 min)</h6>
                                    <p className="small text-muted">Land at the world’s highest hotel (3,880m) for champagne breakfast with 360° mountain views.</p>
                                </div>
                                <div className="mb-0">
                                    <h6 className="fw-bold">Return Flight</h6>
                                    <p className="small text-muted">Refuel at Lukla and fly back to Kathmandu.</p>
                                </div>
                            </div>
                        </section>

                        {/* 2. Why Choose This Tour Section */}
                        <section className="mb-5 bg-light p-4 rounded-4 shadow-sm">
                            <h4 className="fw-bold mb-3">- Why Choose This Tour?</h4>
                            <div className="row g-3">
                                <div className="col-md-6"><p className="small mb-2"><strong>No Trekking Required:</strong> Reach 5,364m without the 12-day hike.</p></div>
                                <div className="col-md-6"><p className="small mb-2"> <strong>Guaranteed Window Seat:</strong> Shuttles from Pheriche for everyone.</p></div>
                                <div className="col-md-6"><p className="small mb-2"> <strong>Safety First:</strong> Experienced pilots, B3 helicopters, oxygen onboard.</p></div>
                                <div className="col-md-6"><p className="small mb-2"> <strong>Success Rate:</strong> 99.9% mission completion & 100% refund policy.</p></div>
                            </div>
                        </section>

                        {/* 3. Best Time to Fly Table */}
                        <section className="mb-5">
                            <h4 className="fw-bold mb-3">- Best Time to Fly</h4>
                            <div className="table-responsive">
                                <table className="table table-bordered align-middle">
                                    <thead className="table-success">
                                        <tr className="small">
                                            <th>Season</th>
                                            <th>Temp (Day)</th>
                                            <th>Highlights</th>
                                        </tr>
                                    </thead>
                                    <tbody className="small">
                                        <tr><td>Spring (Mar-May)</td><td>15°C to 22°C</td><td>Clear skies, blooming rhododendrons, peak season.</td></tr>
                                        <tr><td>Autumn (Sept-Nov)</td><td>14°C to 18°C</td><td>Best visibility, stable weather, local festivals.</td></tr>
                                        <tr><td>Winter (Dec-Feb)</td><td>4°C to 10°C</td><td>Snowy "Winter Wonderland" views; crisp air.</td></tr>
                                        <tr><td>Summer (Jun-Aug)</td><td>21°C to 25°C</td><td>Lush green landscapes; high chance of rain.</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* 4. Quick Essentials & Contact */}
                        <section className="mb-5 row g-4">
                            <div className="col-md-6">
                                <div className="p-3 border rounded-3 h-100">
                                    <h5 className="fw-bold"> Quick Essentials</h5>
                                    <p className="small mb-1"><strong>Included:</strong> Transfers, heli charter, oxygen, 13% VAT.</p>
                                    <p className="small"><strong>Bring:</strong> Jacket, sunglasses, sunscreen, camera, passport copy.</p>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="p-3 border rounded-3 h-100 bg-dark text-white">
                                    <h5 className="fw-bold text-success"> Booking Info</h5>
                                    <p className="small mb-1"> +977 9801 360911</p>
                                    <p className="small mb-1"> info@everestassistance.com</p>
                                    <p className="small mb-0 text-warning fw-bold">Cost: $1,200 (Sharing) | $4,800 (Private)</p>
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
                                    <h2 className="fw-bold mb-0">$1,250</h2>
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
    );
}

export default Ebcpht;