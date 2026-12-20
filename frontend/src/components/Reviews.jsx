import React from 'react';
export default function Reviews() {
  const reviews = [
    { name: 'Hira — Islamabad', text: 'Earbuds ka sound bohat acha hai. Worth the price!', stars: '★★★★★' },
    { name: 'Ahmed — Rawalpindi', text: 'Simple website, products easily mil gaye.', stars: '★★★★★' },
    { name: 'Sana — Lahore', text: 'Good collection and reasonable prices.', stars: '★★★★☆' }
  ];
  return (
    <section id="reviews" className="bg-light py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Customer Reviews</h2>
        <div className="row g-3">
          {reviews.map((review, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 border-0 shadow-sm p-4">
                <div className="green">{review.stars}</div>
                <p className="mt-2">“{review.text}”</p>
                <b className="mt-auto">{review.name}</b>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
