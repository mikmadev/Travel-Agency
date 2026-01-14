import React from 'react'
import heli from '../assets/heliforhome.jpeg'
import { TiTick } from "react-icons/ti";
import { Link } from 'react-router-dom';
function Home() {
  return (
    <>
      <section>
        <div className="col-lg-12">
          <img className='w-100' src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2022/04/everest-base-camp-helicopter-tour-1536x444.jpg" alt="" />
        </div>
        <div className="container">
          <div className="row  align-items-center">
            <div className="col-lg-6">
              <h1 className='mt-2 fw-bold'>A Complete Assistance..!</h1>
              <p className='text-muted small'>Everest Experience and Assistance is a well-known company in Nepal for providing you a complete assistance for trips to Nepal's Himalayan regions, conveys a resolute pledge to your safety and security in the air as well as on the ground. Working safely and economically by using B2, B3, B3+ helicopters that are specially designed to meet the specific needs of each of our customer all around Nepal and its Himalayas.

                Our permit is endorsed mainly on Helicopter evacuation from mountain regions, Mountain flying, Nonscheduled air transport, project operations.
                Everest Experience and and Assistance provides you emergency helicopter rescue, thrill flights to the Nepal's Himalayan regions, scenic tours including Everest Base Camp Helicopter Tour, midair photography, private charter with reliable service with unbeatable cost.</p>
              <Link to="/about"><button className="btn btn-view-more">
                View More
              </button></Link>
            </div>
            <div className="col-lg-6 d-flex justify-content-center align-items-center">
              <div className="card shadow-sm border-success p-4 mt-2" style={{ maxWidth: '450px', width: '100%', border: '2px solid #00af87' }}>
                {/* Header Section */}
                <div className="d-flex align-items-center mb-2">
                  <img
                    src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg"
                    alt="Tripadvisor"
                    style={{ height: '25px' }}
                  />
                </div>

                <h2 className="fw-bold text-decoration-underline h4 mb-3">
                  Everest Experience and Assistance
                </h2>

                {/* Rating Section */}
                <div className="mb-3">
                  <p className="small mb-1 fw-bold text-secondary">Tripadvisor Traveler Rating</p>
                  <div className="d-flex align-items-center">


                    <span className="small text-muted">168 reviews</span>
                  </div>
                </div>

                {/* Ranking Section */}
                <div className="mb-3">
                  <p className="small mb-0 fw-bold text-secondary">Tripadvisor Ranking</p>
                  <p className="h5 mb-0">
                    <span className="fs-6">#</span>81 of 2802 Tours in Kathmandu
                  </p>
                </div>

                {/* Reviews Section */}
                <div className="mb-3">
                  <p className="small mb-2 fw-bold text-secondary">Recent Traveler Reviews</p>
                  <ul className="list-unstyled small">
                    <li className="mb-1">"Recommended"</li>
                    <li className="mb-1">"Excellent Experience"</li>
                    <li className="mb-1">"Extremely helpful flight company"</li>
                    <li className="mb-1">"Perfect trip"</li>
                    <li className="mb-1">"Heliflight Gokyo Kathmandu excellent service"</li>
                  </ul>
                </div>

                {/* Footer Links */}
                <div className="border-top pt-2 small">
                  <a href="#" className="text-dark fw-bold text-decoration-underline me-2">Read reviews</a>
                  <span className="text-muted">|</span>
                  <a href="#" className="text-dark fw-bold text-decoration-underline ms-2">Write a review</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="container py-5">
          {/* Title Section */}
          <div className="text-center mb-5">
            <h2 className="fw-bold">The Best Helicopter Trips of Nepal</h2>
            <hr style={{ width: '60px', border: '2px solid green', margin: 'auto' }} />
          </div>

          <div className="row">

            {/* 1. Main Thulo Image (Left Side) */}
            <div className="col-lg-6 mb-4">
              <div className="position-relative">
                <img
                  src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2024/06/Why-take-Gorakshep-to-Kathmandu-Helicopter-flight-630x630.jpg"  /* Yaha tapai ko thulo image halnus */
                  className="img-fluid rounded w-100"
                  alt="Main Trip"
                  style={{ height: '420px', objectFit: 'cover' }}
                />
                <div className="position-absolute bottom-0 start-0 p-3 text-white fw-bold h4">
                  Helicopter to Everest View Hotel
                </div>
              </div>
            </div>

            {/* 2. Sano 4 ota Cards (Right Side) */}
            <div className="col-lg-6">
              <div className="row">

                {/* Sano Card 1 */}
                <div className="col-md-6 mb-3">
                  <div className="position-relative">
                    <span className="badge bg-success position-absolute top-0 start-0 mt-2 ms-0 px-3 py-2" style={{ borderRadius: '0 20px 20px 0' }}>$5,400</span>
                    <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2025/11/32-300x300.jpg" className="img-fluid rounded w-100" style={{ height: '200px', objectFit: 'cover' }} />
                    <div className="position-absolute bottom-0 start-0 p-2 text-white small fw-bold bg-dark bg-opacity-25 w-100">
                      Everest Base Camp Private Helicopter Tour
                    </div>
                  </div>
                </div>

                {/* Sano Card 2 */}
                <div className="col-md-6 mb-3">
                  <div className="position-relative">
                    <span className="badge bg-success position-absolute top-0 start-0 mt-2 ms-0 px-3 py-2" style={{ borderRadius: '0 20px 20px 0' }}>$3,600</span>
                    <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/From-Dingboche-300x300.jpg" className="img-fluid rounded w-100" style={{ height: '200px', objectFit: 'cover' }} />
                    <div className="position-absolute bottom-0 start-0 p-2 text-white small fw-bold bg-dark bg-opacity-25 w-100">
                      Everest Base Camp Fly Over
                    </div>
                  </div>
                </div>

                {/* Sano Card 3 */}
                <div className="col-md-6 mb-3">
                  <div className="position-relative">
                    <span className="badge bg-success position-absolute top-0 start-0 mt-2 ms-0 px-3 py-2" style={{ borderRadius: '0 20px 20px 0' }}>$3,400</span>
                    <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Everest-View-from-Syangboche-300x300.jpg" className="img-fluid rounded w-100" style={{ height: '200px', objectFit: 'cover' }} />
                    <div className="position-absolute bottom-0 start-0 p-2 text-white small fw-bold bg-dark bg-opacity-25 w-100">
                      Everest View from Syangboche
                    </div>
                  </div>
                </div>

                {/* Sano Card 4 */}
                <div className="col-md-6 mb-3">
                  <div className="position-relative">
                    <span className="badge bg-success position-absolute top-0 start-0 mt-2 ms-0 px-3 py-2" style={{ borderRadius: '0 20px 20px 0' }}>$1,900</span>
                    <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Langtang-Heli-tour-300x300.jpg" className="img-fluid rounded w-100" style={{ height: '200px', objectFit: 'cover' }} />
                    <div className="position-absolute bottom-0 start-0 p-2 text-white small fw-bold bg-dark bg-opacity-25 w-100">
                      Langtang Heli tour
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>
        <section className="container-fluid py-5 bg-light">
          <div className="row g-0">

            {/* LEFT SIDE: Image with Text Overlay */}
            <div className="col-lg-5 position-relative">
              {/* Image ko src khali chha, yaha tapai ko helicopter image halnus */}
              <img
                src={heli}
                alt="Helicopter"
                className="w-100 h-100"
                style={{ objectFit: 'cover', minHeight: '500px' }}
              />

              {/* Image mathi ko Title ra List */}
              <div className="position-absolute top-50 start-50 translate-middle text-white text-center w-100 px-3">
                <h2 className="fw-bold mb-4">Why Book with Us</h2>
                <ul className="list-unstyled small">
                  <li className="mb-1">-Safe and Secure</li>
                  <li className="mb-1">-Quick operation</li>
                  <li className="mb-1">-Best price guaranteed</li>
                  <li className="mb-1">-Your money is 100% Secure.</li>
                  <li className="mb-1">-Local Operator</li>
                  <li className="mb-1">-12 years in business</li>
                  <li className="mb-1">-99.9 % of successful missions.</li>
                  <li className="mb-1">-24 hours in service.</li>
                  <li className="mb-1">-Personal care from beginning to end of mission.</li>
                  <li className="mb-1">-100 % Refund policy in case of incomplete missions.</li>
                  <li className="mb-1">-Land directly at the hospital in case of extreme emergencies.</li>
                  <li className="mb-1">-Local agent of many reputed travel agencies.</li>
                  <li className="mb-1">-Working partner of Nepal's reputed Helicopters Company.</li>
                  <li className="mb-1">-Providing highest standards of helicopter, teams and gears for all missions.</li>
                  <li className="mb-1">-Customers are insured.</li>
                </ul>
              </div>
            </div>

            {/* RIGHT SIDE: Information Grid */}
            <div className="col-lg-7 bg-white p-5">
              <div className="row">

                {/* Point 1 */}
                <div className="col-md-6 mb-4 d-flex">
                  <div className="me-3 fs-4" style={{ color: '#28a745' }}><TiTick /></div>
                  <div>
                    <h5 className="fw-bold">Safety is our main concern.</h5>
                    <p className="text-muted small">Our main concern is that how we finish our mission in safety way so we provide and apply well experience team and suitable Helicopter to complete the mission with safe and secure.</p>
                  </div>
                </div>

                {/* Point 2 */}
                <div className="col-md-6 mb-4 d-flex">
                  <div className="me-3 fs-4" style={{ color: '#28a745' }}><TiTick /></div>
                  <div>
                    <h5 className="fw-bold">Professional team and management.</h5>
                    <p className="text-muted small">Our team is well trained and working on same field more than 10 years. We are proud to say that our mission success rate is 99.5%</p>
                  </div>
                </div>

                {/* Point 3 */}
                <div className="col-md-6 mb-4 d-flex">
                  <div className="me-3 fs-4" style={{ color: '#28a745' }}><TiTick /></div>
                  <div>
                    <h5 className="fw-bold">Local based company.</h5>
                    <p className="text-muted small">Our Head office is in Kathmandu, Thamel which is 7 K.M away from the domestic airport and we do have branch office in the airport of Kathmandu. Easy to operate the service quickly.</p>
                  </div>
                </div>

                {/* Point 4 */}
                <div className="col-md-6 mb-4 d-flex">
                  <div className="me-3 fs-4" style={{ color: '#28a745' }}><TiTick /></div>
                  <div>
                    <h5 className="fw-bold">Quick response and operation.</h5>
                    <p className="text-muted small">Our hunting line is open 24 hours and also mobile phone is 24 hours. We have an airport assistance until its close. We response quick and operate quick.</p>
                  </div>
                </div>

                {/* Point 5 */}
                <div className="col-md-6 mb-4 d-flex">
                  <div className="me-3 fs-4" style={{ color: '#28a745' }}><TiTick /></div>
                  <div>
                    <h5 className="fw-bold">More than 10 years experienced team.</h5>
                    <p className="text-muted small">Our team is experience in an evacuation field as well as helicopter tour flight more than 10 years.</p>
                  </div>
                </div>

                {/* Point 6 */}
                <div className="col-md-6 mb-4 d-flex">
                  <div className="me-3 fs-4" style={{ color: '#28a745' }}><TiTick /></div>
                  <div>
                    <h5 className="fw-bold">Choose your own distention.</h5>
                    <p className="text-muted small">We land direct to the Hospital in serious condition as well as travelers can choose their own landing place since we operate most of Helicopter with B-3 Engine.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>
        <section className="container py-5">
          {/* Title Section */}
          <div className="text-center mb-5">
            <h2 className="fw-bold">Deals and Discounts</h2>
            <hr style={{ width: '60px', border: '2px solid green', margin: 'auto' }} />
          </div>

          <div className="row">

            {/* Card 1: Everest */}
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="position-relative">
                  {/* Red Discount Tag (Top Right) */}
                  <span className="badge bg-danger position-absolute top-0 end-0 mt-2 me-2 px-3 py-1" style={{ borderRadius: '20px 0 0 20px' }}>7% Off</span>

                  <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2025/11/32-410x250.jpg" className="card-img-top" alt="Everest Tour" style={{ height: '200px', objectFit: 'cover' }} />

                  {/* Green Price Tag (Bottom Left) */}
                  <div className="position-absolute bottom-0 start-0 bg-success text-white px-3 py-1 fw-bold" style={{ borderRadius: '0 20px 20px 0' }}>
                    <small className="text-decoration-line-through me-2 opacity-75">$5,800</small> $5,400
                  </div>
                </div>

                <div className="card-body">
                  <h5 className="card-title fw-bold small">Everest Base Camp Private Helicopter Tour</h5>
                  <div className="text-muted small mb-3">
                    <span className="me-3">📍 Nepal</span>
                    <span>⏱ 1 Day</span>
                  </div>
                  <div className="text-center">
                    <button className="btn btn-outline-success rounded-pill px-4 btn-sm fw-bold">BOOK NOW</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Annapurna */}
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="position-relative">
                  <span className="badge bg-danger position-absolute top-0 end-0 mt-2 me-2 px-3 py-1" style={{ borderRadius: '20px 0 0 20px' }}>19% Off</span>
                  <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/why-book-with-us-banner2-410x250.jpg" className="card-img-top" alt="Annapurna Tour" style={{ height: '200px', objectFit: 'cover' }} />
                  <div className="position-absolute bottom-0 start-0 bg-success text-white px-3 py-1 fw-bold" style={{ borderRadius: '0 20px 20px 0' }}>
                    <small className="text-decoration-line-through me-2 opacity-75">$2,850</small> $2,300
                  </div>
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold small">Annapurna Base Camp Private Heli Tour</h5>
                  <div className="text-muted small mb-3">
                    <span className="me-3">📍 Nepal</span>
                    <span>⏱ 1 Day</span>
                  </div>
                  <div className="text-center">
                    <button className="btn btn-outline-success rounded-pill px-4 btn-sm fw-bold">BOOK NOW</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Langtang */}
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="position-relative">
                  <span className="badge bg-danger position-absolute top-0 end-0 mt-2 me-2 px-3 py-1" style={{ borderRadius: '20px 0 0 20px' }}>14% Off</span>
                  <img src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2018/04/Langtang-Heli-tour-410x250.jpg" className="card-img-top" alt="Langtang Tour" style={{ height: '200px', objectFit: 'cover' }} />
                  <div className="position-absolute bottom-0 start-0 bg-success text-white px-3 py-1 fw-bold" style={{ borderRadius: '0 20px 20px 0' }}>
                    <small className="text-decoration-line-through me-2 opacity-75">$2,200</small> $1,900
                  </div>
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold small">Langtang Heli tour</h5>
                  <div className="text-muted small mb-3">
                    <span className="me-3">📍 Nepal</span>
                    <span>⏱ 1 Day</span>
                  </div>
                  <div className="text-center">
                    <button className="btn btn-outline-success rounded-pill px-4 btn-sm fw-bold">BOOK NOW</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      </section>
    </>
  )
}

export default Home
