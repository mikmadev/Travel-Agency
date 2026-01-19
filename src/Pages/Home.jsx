import React from 'react'
import heli from '../assets/imgTT.jpg'
import { TiTick } from "react-icons/ti";
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'; // Animation ko lagi motion import gareko

function Home() {
  // Common Animation Settings
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <>
      <section className="overflow-hidden">
        {/* Banner Image Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="col-lg-12"
        >
          <img className='w-100' src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2022/04/everest-base-camp-helicopter-tour-1536x444.jpg" alt="" />
        </motion.div>

        <div className="container">
          <div className="row align-items-center">
            {/* Left Side Text Animation */}
            <motion.div
              className="col-lg-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className='mt-2 fw-bold'>A Complete Assistance..!</h1>
              <p className='text-muted small'>
                Everest Experience and Assistance is a well-known company in Nepal for providing you a complete assistance for trips to Nepal's Himalayan regions, conveys a resolute pledge to your safety and security in the air as well as on the ground. Working safely and economically by using B2, B3, B3+ helicopters that are specially designed to meet the specific needs of each of our customer all around Nepal and its Himalayas.
                <br /><br />
                Our permit is endorsed mainly on Helicopter evacuation from mountain regions, Mountain flying, Nonscheduled air transport, project operations.
                Everest Experience and and Assistance provides you emergency helicopter rescue, thrill flights to the Nepal's Himalayan regions, scenic tours including Everest Base Camp Helicopter Tour, midair photography, private charter with reliable service with unbeatable cost.
              </p>
              <Link to="/about">
                <button className="btn btn-view-more">View More</button>
              </Link>
            </motion.div>

            {/* Right Side TripAdvisor Card Animation */}
            <motion.div
              className="col-lg-6 d-flex justify-content-center align-items-center"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="card shadow-sm border-success p-4 mt-2" style={{ maxWidth: '450px', width: '100%', border: '2px solid #00af87' }}>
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
                <div className="mb-3">
                  <p className="small mb-1 fw-bold text-secondary">Tripadvisor Traveler Rating</p>
                  <div className="d-flex align-items-center">
                    <span className="small text-muted">168 reviews</span>
                  </div>
                </div>
                <div className="mb-3">
                  <p className="small mb-0 fw-bold text-secondary">Tripadvisor Ranking</p>
                  <p className="h5 mb-0">
                    <span className="fs-6">#</span>81 of 2802 Tours in Kathmandu
                  </p>
                </div>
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
                <div className="border-top pt-2 small">
                  <a href="#" className="text-dark fw-bold text-decoration-underline me-2">Read reviews</a>
                  <span className="text-muted">|</span>
                  <a href="#" className="text-dark fw-bold text-decoration-underline ms-2">Write a review</a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* The Best Helicopter Trips Section */}
        <section className="container py-5">
          <motion.div
            className="text-center mb-5"
            {...fadeInUp}
          >
            <h2 className="fw-bold">The Best Helicopter Trips of Nepal</h2>
            <hr style={{ width: '60px', border: '2px solid green', margin: 'auto' }} />
          </motion.div>

          <div className="row">
            {/* 1. Main Thulo Image Animation */}
            <motion.div
              className="col-lg-6 mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/gtkh">
                <div className="position-relative overflow-hidden rounded">
                  <span className="badge bg-success position-absolute top-0 start-0 mt-2 ms-0 px-3 py-2" style={{ borderRadius: '0 20px 20px 0', fontSize: '1.8rem', zIndex: 2 }}>$1,400</span>
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    src="https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/2024/06/Why-take-Gorakshep-to-Kathmandu-Helicopter-flight-630x630.jpg"
                    className="img-fluid w-100"
                    alt="Main Trip"
                    style={{ height: '420px', objectFit: 'cover' }}
                  />
                  <div className="position-absolute bottom-0 start-0 p-3 text-white fw-bold h4 bg-dark bg-opacity-25 w-100">
                    <h3>Gorakhshep to Kathmandu Helicopter</h3>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 2. Sano Cards Animation */}
            <div className="col-lg-6">
              <div className="row">
                {[
                  { to: "/Ebcpht", price: "$5,400", img: "2025/11/32-300x300.jpg", title: "Everest Base Camp Private Helicopter Tour" },
                  { to: "/Ebcfo", price: "$3,600", img: "2018/04/From-Dingboche-300x300.jpg", title: "Everest Base Camp Fly Over" },
                  { to: "/Evfs", price: "$3,400", img: "2018/04/Everest-View-from-Syangboche-300x300.jpg", title: "Everest View from Syangboche" },
                  { to: "/Lht", price: "$1,900", img: "2018/04/Langtang-Heli-tour-300x300.jpg", title: "Langtang Heli tour" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="col-md-6 mb-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={item.to}>
                      <div className="position-relative overflow-hidden rounded">
                        <span className="badge bg-success position-absolute top-0 start-0 mt-2 ms-0 px-3 py-2" style={{ borderRadius: '0 20px 20px 0', zIndex: 2 }}>{item.price}</span>
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          src={`https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/${item.img}`}
                          className="img-fluid w-100"
                          style={{ height: '200px', objectFit: 'cover' }}
                        />
                        <div className="position-absolute bottom-0 start-0 p-2 text-white small fw-bold bg-dark bg-opacity-25 w-100">
                          {item.title}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Book With Us Section */}
        <section className="container-fluid py-5 bg-light">
          <div className="row g-0">
            <motion.div
              className="col-lg-5 position-relative overflow-hidden"
              {...fadeInUp}
            >
              {/* Background Image */}
              <img
                src={heli}
                alt="Helicopter"
                className="w-100 h-100"
                style={{ objectFit: 'cover', minHeight: '500px' }}
              />

              {/* Overlay: Purai image cover garne, blur ali kam gariyo (2px) ani darkness pani kam (0.3) */}
              <div
                className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-white text-center px-3"
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.3)', // Blurriness ko darkness ali kam gareko
                  backdropFilter: 'blur(2px)',           // Blur lai halka (2px) banaiyo purai image bhari
                  WebkitBackdropFilter: 'blur(2px)'      // Safari browser ko lagi support
                }}
              >
                <h2 className="fw-bold mb-4">Why Book with Us</h2>
                <ul className="list-unstyled small fw-medium">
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
            </motion.div>

            <div className="col-lg-7 bg-white p-5">
              <div className="row">
                {[
                  { title: "Safety is our main concern.", text: "Our main concern is that how we finish our mission in safety way so we provide and apply well experience team and suitable Helicopter to complete the mission with safe and secure." },
                  { title: "Professional team and management.", text: "Our team is well trained and working on same field more than 10 years. We are proud to say that our mission success rate is 99.5%" },
                  { title: "Local based company.", text: "Our Head office is in Kathmandu, Thamel which is 7 K.M away from the domestic airport and we do have branch office in the airport of Kathmandu. Easy to operate the service quickly." },
                  { title: "Quick response and operation.", text: "Our hunting line is open 24 hours and also mobile phone is 24 hours. We have an airport assistance until its close. We response quick and operate quick." },
                  { title: "More than 10 years experienced team.", text: "Our team is experience in an evacuation field as well as helicopter tour flight more than 10 years." },
                  { title: "Choose your own distention.", text: "We land direct to the Hospital in serious condition as well as travelers can choose their own landing place since we operate most of Helicopter with B-3 Engine." }
                ].map((point, idx) => (
                  <motion.div
                    key={idx}
                    className="col-md-6 mb-4 d-flex"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <div className="me-3 fs-4" style={{ color: '#28a745' }}><TiTick /></div>
                    <div>
                      <h5 className="fw-bold">{point.title}</h5>
                      <p className="text-muted small">{point.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Deals and Discounts Section */}
        <section className="container py-5">
          <motion.div
            className="text-center mb-5"
            {...fadeInUp}
          >
            <h2 className="fw-bold">Deals and Discounts</h2>
            <hr style={{ width: '60px', border: '2px solid green', margin: 'auto' }} />
          </motion.div>

          <div className="row">
            {[
              { to: "/Ebcpht", off: "7%", old: "$5,800", price: "$5,400", title: "Everest Base Camp Private Helicopter Tour", img: "2025/11/32-410x250.jpg" },
              { to: "/Abcpht", off: "19%", old: "$2,850", price: "$2,300", title: "Annapurna Base Camp Private Heli Tour", img: "2018/04/why-book-with-us-banner2-410x250.jpg" },
              { to: "/Lht", off: "14%", old: "$2,200", price: "$1,900", title: "Langtang Heli tour", img: "2018/04/Langtang-Heli-tour-410x250.jpg" }
            ].map((deal, idx) => (
              <motion.div
                key={idx}
                className="col-md-4 mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="card shadow-sm border-0 h-100">
                  <div className="position-relative overflow-hidden">
                    <span className="badge bg-danger position-absolute top-0 end-0 mt-2 me-2 px-3 py-1" style={{ borderRadius: '20px 0 0 20px', zIndex: 2 }}>{deal.off} Off</span>
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      src={`https://cdn-amhao.nitrocdn.com/EKZsanvutUZPSNSefKkMroBKBpDwgpcY/assets/images/optimized/rev-52b6795/everestassistance.com/wp-content/uploads/${deal.img}`}
                      className="card-img-top"
                      alt={deal.title}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="position-absolute bottom-0 start-0 bg-success text-white px-3 py-1 fw-bold" style={{ borderRadius: '0 20px 20px 0' }}>
                      <small className="text-decoration-line-through me-2 opacity-75">{deal.old}</small> {deal.price}
                    </div>
                  </div>
                  <div className="card-body">
                    <h5 className="card-title fw-bold small">{deal.title}</h5>
                    <div className="text-muted small mb-3">
                      <span className="me-3">📍 Nepal</span>
                      <span>⏱ 1 Day</span>
                    </div>
                    <div className="text-center">
                      <Link to={deal.to} className="btn btn-outline-success rounded-pill px-4 btn-sm fw-bold">BOOK NOW</Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </section>
    </>
  )
}

export default Home;