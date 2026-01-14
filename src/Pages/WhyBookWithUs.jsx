import React from 'react';

function WhyBookWithUs() {
  return (
    <div className="why-book-with-us py-5">
      <div className="container">
        {/* Title Section */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-success">Why Book With Us?</h1>
          <p className="text-muted">Discover why hundreds of travelers trust Everest Experience and Assistance</p>
          <div style={{ width: '80px', height: '3px', backgroundColor: 'green', margin: '10px auto' }}></div>
        </div>

        <div className="row g-4">
          
          {/* Point 1: Safe and Secure */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4 bg-light">
              <h5 className="fw-bold text-success">✓ Safe and Secure</h5>
              <p className="small text-muted mb-0">Our teams are well experienced and very skilled in this line of work for many years. We are one of the most trust worthy service providers available in the market.</p>
            </div>
          </div>

          {/* Point 2: Quick operation */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4 bg-light">
              <h5 className="fw-bold text-success">✓ Quick operation</h5>
              <p className="small text-muted mb-0">We offer you a very hassle free and smooth service throughout your journey with us. You don’t have to worry about any sorts of delays.</p>
            </div>
          </div>

          {/* Point 3: Best price guaranteed */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4 bg-light">
              <h5 className="fw-bold text-success">✓ Best price guaranteed</h5>
              <p className="small text-muted mb-0">Our service costs are very reasonably priced. We guarantee that you will get the best value for money with us.</p>
            </div>
          </div>

          {/* Point 4: Money Secure */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4">
              <h5 className="fw-bold text-success">✓ Your money is 100% Secure</h5>
              <p className="small text-muted mb-0">You don’t have to worry in terms of your money because we assure you that you will receive everything you have paid for.</p>
            </div>
          </div>

          {/* Point 5: Local Operators */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4">
              <h5 className="fw-bold text-success">✓ Local Operators (12 Years)</h5>
              <p className="small text-muted mb-0">Local operators in this area for 12 years. You need not worry about anything related to local problems of the area.</p>
            </div>
          </div>

          {/* Point 6: Success Rate */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4">
              <h5 className="fw-bold text-success">✓ 99.9 % Success Rate</h5>
              <p className="small text-muted mb-0">Our system of working has remained 99.9% successful missions over the course of our service life.</p>
            </div>
          </div>

          {/* Point 7: 24 Hours */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4 bg-light">
              <h5 className="fw-bold text-success">✓ 24 hours in service</h5>
              <p className="small text-muted mb-0">Our services are open 24 hours a day. You can contact us anytime of the day on our contact details.</p>
            </div>
          </div>

          {/* Point 8: Personal Care */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4 bg-light">
              <h5 className="fw-bold text-success">✓ Personal care</h5>
              <p className="small text-muted mb-0">Treating our customers right from beginning to end. We take good care throughout the journey.</p>
            </div>
          </div>

          {/* Point 9: Refund Policy */}
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 p-4 bg-light">
              <h5 className="fw-bold text-success">✓ 100 % Refund Policy</h5>
              <p className="small text-muted mb-0">If we are unable to complete the mission successfully, we will provide 100% refund to the price paid.</p>
            </div>
          </div>

          {/* Point 10: Emergency Landing */}
          <div className="col-md-12">
            <div className="card shadow-sm border-0 p-4 bg-success text-white">
              <h5 className="fw-bold">✓ Extreme Emergencies? We land directly at the hospital.</h5>
              <p className="mb-0">In case of extreme emergencies, we will directly land the helicopter at the hospital’s premises to ensure timely treatment of the client.</p>
            </div>
          </div>

        </div>

        {/* Remaining Points Summary */}
        <div className="mt-5 p-4 border rounded">
          <h5 className="fw-bold mb-3">Additional Commitments:</h5>
          <ul className="row list-unstyled">
            <li className="col-md-6 mb-2">1) Local agent of many reputed travel agencies.</li>
            <li className="col-md-6 mb-2">2) Working partner of Nepal’s reputed Helicopters Company.</li>
            <li className="col-md-6 mb-2">3) Highest standards of helicopter, teams and gears.</li>
            <li className="col-md-6 mb-2">4) All our customers are fully insured.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default WhyBookWithUs;