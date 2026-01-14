import React from 'react'

function Contact() {
  return (
    <>
    <div className="contact-page py-5 bg-white">
      <div className="container">
        
        {/* 1. Contact Info Grid (image_16e4f0.png anusar) */}
        <div className="row g-4 text-center mb-5">
          {/* Phone */}
          <div className="col-md-4">
            <div className="p-3">
              <i className="bi bi-telephone-fill fs-2 text-dark"></i>
              <h5 className="fw-bold mt-2">Phone</h5>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#28a745', margin: '5px auto' }}></div>
              <p className="small text-muted mb-0 mt-3">+977-9801 360911 (Mukti)</p>
              <p className="small text-muted mb-0">+977-9801 366911 (Subash)</p>
              <p className="small text-muted">+977-014701299 (landline)</p>
            </div>
          </div>

          {/* Email */}
          <div className="col-md-4">
            <div className="p-3">
              <i className="bi bi-envelope-fill fs-2 text-dark"></i>
              <h5 className="fw-bold mt-2">Email</h5>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#28a745', margin: '5px auto' }}></div>
              <p className="small text-muted mb-0 mt-3">info@everestassistance.com</p>
              <p className="small text-muted">everestassistance911@gmail.com</p>
            </div>
          </div>

          {/* Location */}
          <div className="col-md-4">
            <div className="p-3">
              <i className="bi bi-geo-alt-fill fs-2 text-dark"></i>
              <h5 className="fw-bold mt-2">Location</h5>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#28a745', margin: '5px auto' }}></div>
              <p className="small text-muted mt-3">Saat Ghumti Marg 3, Thamel,<br/> Kathmandu, Nepal</p>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="col-md-4">
            <div className="p-3">
              <i className="bi bi-whatsapp fs-2 text-dark"></i>
              <h5 className="fw-bold mt-2">WhatsApp</h5>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#28a745', margin: '5px auto' }}></div>
              <p className="small text-muted mb-0 mt-3">+977-9851060902 (Mukti)</p>
              <p className="small text-muted">+977-9801 366911 (Subash)</p>
            </div>
          </div>

          {/* Skype */}
          <div className="col-md-4">
            <div className="p-3">
              <i className="bi bi-skype fs-2 text-dark"></i>
              <h5 className="fw-bold mt-2">Skype</h5>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#28a745', margin: '5px auto' }}></div>
              <p className="small text-muted mt-3">info@everestassistance.com</p>
            </div>
          </div>

          {/* Viber */}
          <div className="col-md-4">
            <div className="p-3">
              <i className="bi bi-telephone-outbound fs-2 text-dark"></i>
              <h5 className="fw-bold mt-2">Viber</h5>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#28a745', margin: '5px auto' }}></div>
              <p className="small text-muted mb-0 mt-3">+977-9801 360911 (Mukti)</p>
              <p className="small text-muted">+977-9801 366911 (Subash)</p>
            </div>
          </div>
        </div>

        <hr className="my-5 opacity-25" />

        {/* 2. Contact Form Section (image_16e52c.png anusar) */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="text-center mb-4">
              <h3 className="fw-bold">Leave Us Your Info</h3>
              <div style={{ width: '50px', height: '3px', backgroundColor: '#28a745', margin: '10px auto' }}></div>
            </div>

            <div className="card p-4 shadow-sm border-0 bg-white" style={{ border: '1px solid #eee' }}>
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Full Name <span className="text-danger">*</span></label>
                    <input type="text" className="form-control" placeholder="Your Name" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Email <span className="text-danger">*</span></label>
                    <input type="email" className="form-control" placeholder="Your Email" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Country</label>
                    <select className="form-select text-muted">
                      <option defaultValue>Country</option>
                      <option>Nepal</option>
                      <option>USA</option>
                      <option>India</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Phone</label>
                    <input type="tel" className="form-control" placeholder="Phone Number" />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-bold">Your Message</label>
                    <textarea className="form-control" rows="5" placeholder="Write your message here..."></textarea>
                  </div>
                  <div className="col-12 mt-4">
                    <button type="submit" className="btn btn-success px-5 py-2 rounded-pill fw-bold" style={{ backgroundColor: '#48a274', border: 'none' }}>
                      Submit
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
    </>
  )
}

export default Contact
