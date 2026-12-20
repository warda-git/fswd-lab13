import React from 'react';
export default function ProductCard({ product, addToCart }) {
  return (
    <div className="col-sm-6 col-lg-3">
      <div className="card product-card h-100 shadow-sm border-0">
        <div className="product-picture text-center py-4">{product.icon}</div>
        <div className="card-body d-flex flex-column">
          <span className="small text-secondary">{product.category}</span>
          <h5 className="mt-1">{product.name}</h5>
          <p className="small text-muted">{product.description}</p>
          <div className="mt-auto d-flex justify-content-between align-items-center">
            <b className="green">Rs. {product.price.toLocaleString()}</b>
            <button className="btn btn-dark btn-sm" onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
