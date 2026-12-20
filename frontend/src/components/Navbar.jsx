import React from 'react';
export default function Navbar({ count }) {
  return (
    <nav className="navbar navbar-dark bg-dark py-3">
      <div className="container d-flex justify-content-between">
        <a className="navbar-brand fw-bold" href="#home">Apna<span className="green">Cart</span></a>
        <div className="d-flex gap-2 align-items-center">
          <a className="nav-link text-light" href="#products">Products</a>
          <a className="nav-link text-light" href="#reviews">Reviews</a>
          <a className="btn btn-green" href="#cart">Cart ({count})</a>
        </div>
      </div>
    </nav>
  );
}
