import React from 'react';

function BookingTerms() {
  return (
    <div className="booking-terms py-5 bg-white">
      <div className="container">
        {/* Main Title */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-success">BOOKING TERMS & CONDITIONS</h1>
          <div style={{ width: '80px', height: '3px', backgroundColor: 'green', margin: '10px auto' }}></div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            
            {/* 1. Initial Booking Process */}
            <div className="mb-5">
              <p className="text-muted">
                Please write us an e-mail with your details of the trip which you wish to do, we’ll come up with the detailed costs of the preferred trip within the next <strong>08 hours</strong>.
              </p>
              <div className="p-3 bg-light border-start border-success border-4">
                <p className="mb-0">For booking any trip, <strong>we need your clear copy of passport</strong> and 20 % of advance deposit.</p>
              </div>
            </div>

            {/* 2. Payment & Reservation Details */}
            <div className="mb-5">
              <h4 className="fw-bold text-dark border-bottom pb-2">Payment & Reservation</h4>
              <ul className="mt-3">
                <li className="mb-2">Payments by Bank Transfer.</li>
                <li className="mb-2">Please email us the details after the advance transfer has been made.</li>
                <li className="mb-2">You will get the receipts after 12 HRS when your deposit is credited into our account.</li>
                <li className="mb-2">Please use our email address for sending your copy of passport.</li>
                <li className="mb-2"><strong>Reservation department:</strong> info@everestassistance.com</li>
              </ul>
            </div>

            {/* 3. Contact Details */}
            <div className="mb-5 row bg-light p-4 rounded g-3">
              <div className="col-md-6">
                <h6 className="fw-bold text-success">24 Hrs Emergency Assistance</h6>
                <p className="mb-1">+977-9801 360911</p>
                <p className="+977-9801 366911">+977-9801 366911</p>
              </div>
              <div className="col-md-6">
                <h6 className="fw-bold text-success">Our Landline</h6>
                <p className="mb-1">+977-1-4363372 / +977-1-4355727</p>
                <small className="text-muted">(10:00AM to 5:00 PM, Sunday to Friday)</small>
              </div>
            </div>

            {/* 4. Cancellation Policy Table */}
            <div className="mb-5">
              <h4 className="fw-bold text-dark border-bottom pb-2">Cancellation Fees</h4>
              <p className="small text-muted mt-2">If you cancel some or all portions of your booking, the following fees apply:</p>
              <table className="table table-bordered mt-3">
                <thead className="table-success">
                  <tr>
                    <th>Cancellation Period</th>
                    <th>Retention Fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>30 days or more prior to departure</td>
                    <td>20% of total booking cost</td>
                  </tr>
                  <tr>
                    <td>Between 29 and 20 days</td>
                    <td>40% of total booking cost</td>
                  </tr>
                  <tr>
                    <td>Between 19 and 10 days</td>
                    <td>65% of total booking cost</td>
                  </tr>
                  <tr>
                    <td>Between 9 and 4 days</td>
                    <td>85% of total booking cost</td>
                  </tr>
                  <tr className="table-danger">
                    <td>No show-fee</td>
                    <td><strong>100% of total booking cost</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 5. Refund Policy */}
            <div className="mb-5">
              <h4 className="fw-bold text-dark border-bottom pb-2">Full Refund Policy</h4>
              <p className="mt-3">A full refund will be provided in the following cases:</p>
              <ul>
                <li className="mb-2"><strong>Trip Cancellation by Traveller (48+ Hours Prior):</strong> If you have made the full payment and cancel your trip at least 48 hours before departure.</li>
                <li className="mb-2"><strong>Flight Cancellation Due to Weather:</strong> If your scheduled flight is canceled because of unfavorable weather conditions.</li>
              </ul>
              <p className="small fst-italic text-muted">Refund will not be provided once the trip is departure.</p>
            </div>

            {/* 6. Bank Details */}
            <div className="p-4 border rounded bg-white shadow-sm">
              <h4 className="fw-bold text-success border-bottom pb-2">Our Bank Details</h4>
              <div className="row mt-3">
                <div className="col-md-6">
                  <p className="mb-1"><strong>Bank Name:</strong> Himalayan Bank Ltd.</p>
                  <p className="mb-1"><strong>A/c Name:</strong> Everest Experience and Assistance Pvt. Ltd.</p>
                  <p className="mb-1"><strong>USD A/C Number:</strong> 1200 7322 970021</p>
                  <p className="mb-1"><strong>NPR A/C Number:</strong> 1200 7322 970013</p>
                </div>
                <div className="col-md-6">
                  <p className="mb-1"><strong>Swift Code:</strong> HIMANPKA</p>
                  <p className="mb-1"><strong>Address:</strong> Karmachari Sanchaya Kosh Building, Thamel, Kathmandu, Nepal</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingTerms;