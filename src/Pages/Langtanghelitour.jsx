import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
function Langtanghelitour() {
    return (
        <>
            <div className="tour-header py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div>
                                    <h1 className="fw-bold text-dark" style={{ borderBottom: '3px solid #28a745', display: 'inline-block', paddingBottom: '5px' }}>
                                        Langtang Helicopter Tour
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
                                            <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Langtang-Heli-tour-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 1" />
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Everest-Base-Camp-Fly-Over-1024x690.jpg" className="w-100 h-100 object-fit-cover" alt="Slide 2" />
                                        </SwiperSlide>

                                    </Swiper>
                                </div>


                            </div>
                            <section className="mb-5">
        <div className="card border-0 bg-light p-4 rounded-4 shadow-sm">
          <h2 className="fw-bold text-success mb-3">Langtang Helicopter Tour</h2>
          <p className="text-muted" style={{ lineHeight: '1.8' }}>
            The Langtang Helicopter Tour is the fastest way to reach the heart of the Himalayas from Kathmandu. Located in the north, <strong>Langtang National Park</strong> offers dramatic landscapes of glaciers, pine forests, and 7,000m peaks.
          </p>
          <div className="d-flex flex-wrap gap-2 mt-2">
            <span className="badge bg-success p-2 fs-6"> Total Time: 1.5 – 2 Hours</span>
            <span className="badge bg-info p-2 fs-6 text-dark"> Max Altitude: 3,870m</span>
          </div>
        </div>
      </section>

      {/* 2. Itinerary Timeline Section */}
      <section className="mb-5">
        <h4 className="fw-bold mb-4"> Itinerary (1.5 – 2 Hours Total)</h4>
        <div className="ms-2 border-start border-2 border-success ps-4 position-relative">
          <div className="mb-4">
            <h6 className="fw-bold">Departure (6:30 AM – 7:30 AM)</h6>
            <p className="small text-muted">Take off from Kathmandu Domestic Airport.</p>
          </div>
          <div className="mb-4">
            <h6 className="fw-bold text-success">Scenic Flight (30 min)</h6>
            <p className="small text-muted">Fly north over vibrant Kathmandu Valley, rolling green hills, and deep river gorges.</p>
          </div>
          <div className="mb-4 bg-white p-3 border rounded-3 shadow-sm">
            <h6 className="fw-bold">Landing at Kyanjin Gompa (3,870m)</h6>
            <p className="small text-muted mb-2">Spend 30–45 minutes on the ground exploring:</p>
            <ul className="small text-muted ps-3">
              <li>Visit the historic Kyanjin Monastery.</li>
              <li>Taste local yak cheese at the famous Cheese Factory.</li>
              <li>Enjoy 360° views of Langtang Lirung (7,227m), Dorje Lakpa, and Ganesh Himal.</li>
            </ul>
          </div>
          <div className="mb-0">
            <h6 className="fw-bold">Return Flight</h6>
            <p className="small text-muted">Fly back to Kathmandu, arriving by 9:30 AM.</p>
          </div>
        </div>
      </section>

      {/* 3. Booking & Why Choose Section */}
      <section className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm rounded-4 bg-dark text-white p-4">
            <h5 className="fw-bold text-success"> Booking & Cost</h5>
            <p className="small mb-2"><strong>Sharing:</strong> $200 – $500 / person</p>
            <p className="small mb-2"><strong>Private:</strong> $1,500 – $2,400 (5 pax)</p>
            <p className="small text-warning mb-0">Availability: Daily / Flexible</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm rounded-4 p-4 border-start border-success border-4">
            <h5 className="fw-bold"> Why This Tour?</h5>
            <ul className="list-unstyled small text-muted mb-0">
              <li className="mb-2"> <strong>Effortless:</strong> 30 min to reach the top.</li>
              <li className="mb-2"> <strong>Proximity:</strong> Closest range to Kathmandu.</li>
              <li className="mb-0"> <strong>Safety:</strong> Trained pilots & medical kits.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Seasonal Table */}
      <section className="mb-5">
        <h4 className="fw-bold mb-3"> Best Time to Visit</h4>
        <div className="table-responsive">
          <table className="table table-sm table-bordered align-middle text-center">
            <thead className="table-success small">
              <tr>
                <th>Season</th>
                <th>Highlights</th>
              </tr>
            </thead>
            <tbody className="small">
              <tr><td>Autumn</td><td>Best Visibility. Clear blue skies & stable weather.</td></tr>
              <tr><td>Spring</td><td>Nature at Peak. Vibrant rhododendron forests.</td></tr>
              <tr><td>Winter</td><td>Snowy Landscapes. Heavily snow-capped mountains.</td></tr>
              <tr className="table-light"><td>Summer</td><td>Not Recommended due to rain/clouds.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Essentials Section */}
      <section className="bg-light p-4 rounded-4 shadow-sm mb-4">
        <h5 className="fw-bold"> Quick Essentials</h5>
        <div className="row g-3 mt-1">
          <div className="col-md-4">
            <p className="small mb-0"><strong> Clothing:</strong> Down jacket, gloves, and a beanie.</p>
          </div>
          <div className="col-md-4">
            <p className="small mb-0"><strong> Protection:</strong> Sunglasses & SPF 30+ sunscreen.</p>
          </div>
          <div className="col-md-4">
            <p className="small mb-0"><strong> Health:</strong> Brief stay makes it safe for seniors/children.</p>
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
                                        <h2 className="fw-bold mb-0">$1,900</h2>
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

export default Langtanghelitour
