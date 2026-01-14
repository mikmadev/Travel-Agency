import React from 'react';

function WhoWeAre() {
  return (
    <div className="who-we-are-page">
      {/* 1. Header Banner Section */}
      <section className="bg-success text-white py-5 mb-5 text-center">
        <div className="container">
          <h1 className="fw-bold display-4">Who We Are</h1>
          <p className="lead">Your Trusted Partner in the Himalayas</p>
        </div>
      </section>

      {/* 2. Main Content Section */}
      <section className="container mb-5">
        <div className="row align-items-center">
          {/* Left: Text Content */}
          <div className="col-lg-7">
            <h2 className="fw-bold text-success mb-4">A Complete Assistance..!</h2>
            <p className="text-muted">
              Everest Experience and Assistance is a well-known company in Nepal for providing you a complete assistance for trips to Nepal’s Himalayan regions, conveys a resolute pledge to your safety and security in the air as well as on the ground. Working safely and economically by using B2, B3, B3+ helicopters that are specially designed to meet the specific needs of each of our customers all around Nepal and its Himalayas.
            </p>
            <p className="text-muted">
              Our permit is endorsed mainly on Helicopter evacuation from mountain regions, Mountain flying, Non scheduled air transport, project operations.
            </p>
            <div className="bg-light p-3 border-start border-success border-4 mb-4">
              <p className="fst-italic mb-0">
                "Everest Experience and Assistance endeavors the proposal for you with hassle free, quick and convenient helicopter charter in Nepal. You are just a call away from our quick assistance."
              </p>
            </div>
          </div>

          {/* Right: Image Section */}
          <div className="col-lg-5">
            <img 
              src="https://everestassistance.com/wp-content/uploads/2025/12/Helicopter-Ride-in-Nepal-with-Prices-1200x540.jpg" /* Yaha tapai ko team ya office ko image halnus */
              alt="Our Team" 
              className="img-fluid rounded shadow-lg" 
              style={{ minHeight: '300px', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* 3. Detailed Services Section (Cards) */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm p-4">
                <h5 className="fw-bold">Specialist Service</h5>
                <p className="small text-muted">Located at Thamel, Kathmandu, we are specialists in Heli-charter services near the International airport.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm p-4">
                <h5 className="fw-bold">Premium Experience</h5>
                <p className="small text-muted">Modern low-hour helicopters (B3+) and highly experienced pilots for an unmatched premium service.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm p-4">
                <h5 className="fw-bold">Our Values</h5>
                <p className="small text-muted">Our staff are known for their fairness, honesty, and motivation to go an additional mile.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Final Closing Text */}
      <section className="container py-5">
        <div className="row">
          <div className="col-12">
            <p className="text-muted">
              Everest Experience and Assistance provides you a emergency helicopter rescue, thrill flights to the Nepal’s Himalayan range, scenic tours, midair photography, private charter with reliable service with unbeatable cost. No delays for check-in and queues, no inconvenience. Just relax in comfort, just enjoy the views and your qualified pilot will get you to your destination quickly and safely.
            </p>
            <p className="fw-bold text-success">
              We look forward in meeting you and providing you an unforgettable helicopter experience either for emergency assistance or Heli trips to Nepal’s Himalayas.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WhoWeAre;