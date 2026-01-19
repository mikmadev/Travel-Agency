import React from 'react';
import { motion } from 'framer-motion'; // Animation import garyau

function WhyBookWithUs() {
  // Animation Variants (Euta euta card staggered way ma aune)
  const cardVariants = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const containerVariants = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1 // 0.1 second ko gap ma card haru aunchhan
      }
    }
  };

  return (
    <div className="why-book-with-us py-5 overflow-hidden">
      <div className="container">
        {/* Title Section Animation */}
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="fw-bold text-success">Why Book With Us?</h1>
          <p className="text-muted">Discover why hundreds of travelers trust Everest Experience and Assistance</p>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ height: '3px', backgroundColor: 'green', margin: '10px auto' }}
          ></motion.div>
        </motion.div>

        {/* Cards Section with Stagger Animation */}
        <motion.div 
          className="row g-4"
          variants={containerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          
          {/* Point 1 to 9 - Map use garera clean banako */}
          {[
            { title: "Safe and Secure", text: "Our teams are well experienced and very skilled in this line of work for many years. We are one of the most trust worthy service providers available in the market.", bg: "bg-light" },
            { title: "Quick operation", text: "We offer you a very hassle free and smooth service throughout your journey with us. You don’t have to worry about any sorts of delays.", bg: "bg-light" },
            { title: "Best price guaranteed", text: "Our service costs are very reasonably priced. We guarantee that you will get the best value for money with us.", bg: "bg-light" },
            { title: "Your money is 100% Secure", text: "You don’t have to worry in terms of your money because we assure you that you will receive everything you have paid for.", bg: "" },
            { title: "Local Operators (12 Years)", text: "Local operators in this area for 12 years. You need not worry about anything related to local problems of the area.", bg: "" },
            { title: "99.9 % Success Rate", text: "Our system of working has remained 99.9% successful missions over the course of our service life.", bg: "" },
            { title: "24 hours in service", text: "Our services are open 24 hours a day. You can contact us anytime of the day on our contact details.", bg: "bg-light" },
            { title: "Personal care", text: "Treating our customers right from beginning to end. We take good care throughout the journey.", bg: "bg-light" },
            { title: "100 % Refund Policy", text: "If we are unable to complete the mission successfully, we will provide 100% refund to the price paid.", bg: "bg-light" }
          ].map((item, index) => (
            <motion.div key={index} className="col-md-6 col-lg-4" variants={cardVariants}>
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
                className={`card h-100 shadow-sm border-0 p-4 ${item.bg}`}
              >
                <h5 className="fw-bold text-success">✓ {item.title}</h5>
                <p className="small text-muted mb-0">{item.text}</p>
              </motion.div>
            </motion.div>
          ))}

          {/* Point 10: Special Emergency Case (Full Width) */}
          <motion.div 
            className="col-md-12"
            variants={cardVariants}
          >
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="card shadow-sm border-0 p-4 bg-success text-white"
            >
              <h5 className="fw-bold">✓ Extreme Emergencies? We land directly at the hospital.</h5>
              <p className="mb-0">In case of extreme emergencies, we will directly land the helicopter at the hospital’s premises to ensure timely treatment of the client.</p>
            </motion.div>
          </motion.div>

        </motion.div>

        {/* Additional Commitments Section Animation */}
        <motion.div 
          className="mt-5 p-4 border rounded"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h5 className="fw-bold mb-3 text-success">Additional Commitments:</h5>
          <ul className="row list-unstyled">
            <li className="col-md-6 mb-2">1) Local agent of many reputed travel agencies.</li>
            <li className="col-md-6 mb-2">2) Working partner of Nepal’s reputed Helicopters Company.</li>
            <li className="col-md-6 mb-2">3) Highest standards of helicopter, teams and gears.</li>
            <li className="col-md-6 mb-2">4) All our customers are fully insured.</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

export default WhyBookWithUs;