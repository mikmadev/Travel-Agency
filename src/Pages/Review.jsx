import React from 'react';

function Reviews() {
  const reviewData = [
    {
      id: 1,
      name: "John Doe",
      country: "USA",
      rating: 5,
      date: "Jan 2026",
      text: "An absolute life-changing experience! The Everest Heli tour was seamless. The pilot was very professional and the views were breathtaking.",
      img: "https://i.pravatar.cc/150?u=1"
    },
    {
      id: 2,
      name: "Sarah Jenkins",
      country: "Australia",
      rating: 5,
      date: "Dec 2025",
      text: "The Langtang tour was quick yet magical. Booking with Everest Experience was the best decision. Highly recommended for families!",
      img: "https://i.pravatar.cc/150?u=2"
    },
    {
      id: 3,
      name: "Amit Sharma",
      country: "India",
      rating: 5,
      date: "Nov 2025",
      text: "Muktinath yatra was so peaceful. For elderly parents, this helicopter service is a blessing. Everything was on time.",
      img: "https://i.pravatar.cc/150?u=3"
    }
  ];

  return (
    <div className="reviews-page py-5 bg-light">
      <div className="container">
        {/* Title Section */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-success">What Our Clients Say</h1>
          <p className="text-muted">Real stories from travelers who explored the Himalayas with us.</p>
          <div style={{ width: '60px', height: '3px', backgroundColor: '#28a745', margin: '10px auto' }}></div>
        </div>

        <div className="row g-4">
          {reviewData.map((review) => (
            <div className="col-lg-4 col-md-6" key={review.id}>
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4">
                {/* Stars */}
                <div className="text-warning mb-2">
                  {"★".repeat(review.rating)}
                </div>
                
                {/* Review Text */}
                <p className="card-text text-muted fst-italic mb-4">
                  "{review.text}"
                </p>

                {/* User Info */}
                <div className="mt-auto d-flex align-items-center">
                  <img 
                    src={review.img} 
                    alt={review.name} 
                    className="rounded-circle me-3" 
                    style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                  />
                  <div>
                    <h6 className="fw-bold mb-0">{review.name}</h6>
                    <small className="text-muted">{review.country} • {review.date}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-5">
          <p className="mb-3 fw-bold">Want to share your experience?</p>
          <button className="btn btn-success rounded-pill px-4 py-2 shadow-sm" style={{ backgroundColor: '#48a274', border: 'none' }}>
            Write a Review
          </button>
        </div>
      </div>
    </div>
  );
}

export default Reviews;