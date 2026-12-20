import React from 'react';
export default function Hero() {
  return (
    <section id="home" className="hero py-5">
      <div className="container row align-items-center mx-auto g-4">
        <div className="col-md-7">
          <p className="green fw-bold">SHOP LOCAL, SHOP EASY</p>
          <h1 className="display-4 fw-bold">Har Zaroorat,<br />Ek Hi Jagah.</h1>
          <p className="lead">Tech accessories at prices that make sense. Delivered across Pakistan.</p>
          <a className="btn btn-dark btn-lg" href="#products">Shop Now →</a>
        </div>
        <div className="col-md-5">
          <div className="hero-box text-center p-5 rounded-4">
            <div className="display-1">🛍️</div>
            <h3 className="green">ApnaCart</h3>
            <p className="mb-0">Easy shopping • Local prices</p>
          </div>
        </div>
      </div>
    </section>
  );
}
