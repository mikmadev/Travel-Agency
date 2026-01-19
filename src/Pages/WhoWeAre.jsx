import React from 'react';
import { motion } from 'framer-motion'; // Animation import gareko

function WhoWeAre() {
  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7 }
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="who-we-are-page overflow-hidden">
      {/* 1. Header Banner Section - Fade In Animation */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="bg-success text-white py-5 mb-5 text-center"
      >
        <div className="container">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="fw-bold display-4"
          >
            Who We Are
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="lead"
          >
            Your Trusted Partner in the Himalayas
          </motion.p>
        </div>
      </motion.section>

      {/* 2. Main Content Section */}
      <section className="container mb-5">
        <div className="row align-items-center">
          {/* Left: Text Content Animation */}
          <motion.div 
            className="col-lg-7"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="fw-bold text-success mb-4">A Complete Assistance..!</h2>
            <p className="text-muted">
              Everest Experience and Assistance is a well-known company in Nepal for providing you a complete assistance for trips to Nepal’s Himalayan regions, conveys a resolute pledge to your safety and security in the air as well as on the ground. Working safely and economically by using B2, B3, B3+ helicopters that are specially designed to meet the specific needs of each of our customers all around Nepal and its Himalayas.
            </p>
            <p className="text-muted">
              Our permit is endorsed mainly on Helicopter evacuation from mountain regions, Mountain flying, Non scheduled air transport, project operations.
            </p>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-light p-3 border-start border-success border-4 mb-4 shadow-sm"
            >
              <p className="fst-italic mb-0">
                "Everest Experience and Assistance endeavors the proposal for you with hassle free, quick and convenient helicopter charter in Nepal. You are just a call away from our quick assistance."
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Image Section Animation */}
          <motion.div 
            className="col-lg-5"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.img 
              whileHover={{ scale: 1.03 }}
              src="https://everestassistance.com/wp-content/uploads/2025/12/Helicopter-Ride-in-Nepal-with-Prices-1200x540.jpg" 
              alt="Our Team" 
              className="img-fluid rounded shadow-lg" 
              style={{ minHeight: '300px', objectFit: 'cover' }}
            />
          </motion.div>
        </div>
      </section>

      {/* 3. Detailed Services Section (Cards) - Staggered Animation */}
      <section className="bg-light py-5">
        <motion.div 
          className="container"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          <div className="row text-center">
            {[
              { title: "Specialist Service", text: "Located at Thamel, Kathmandu, we are specialists in Heli-charter services near the International airport." },
              { title: "Premium Experience", text: "Modern low-hour helicopters (B3+) and highly experienced pilots for an unmatched premium service." },
              { title: "Our Values", text: "Our staff are known for their fairness, honesty, and motivation to go an additional mile." }
            ].map((service, idx) => (
              <motion.div key={idx} className="col-md-4 mb-4" variants={fadeInUp}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="card h-100 border-0 shadow-sm p-4"
                >
                  <h5 className="fw-bold text-success">{service.title}</h5>
                  <p className="small text-muted">{service.text}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 4. Final Closing Text */}
      <motion.section 
        className="container py-5 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <p className="text-muted lead">
              Everest Experience and Assistance provides you a emergency helicopter rescue, thrill flights to the Nepal’s Himalayan range, scenic tours, midair photography, private charter with reliable service with unbeatable cost. No delays for check-in and queues, no inconvenience. Just relax in comfort, just enjoy the views and your qualified pilot will get you to your destination quickly and safely.
            </p>
            <motion.p 
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="fw-bold text-success fs-5 mt-4"
            >
              We look forward in meeting you and providing you an unforgettable helicopter experience either for emergency assistance or Heli trips to Nepal’s Himalayas.
            </motion.p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default WhoWeAre;