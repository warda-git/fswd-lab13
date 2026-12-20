import React from 'react';
export default function Cart({ cart, changeQty, removeItem, total, checkout }) {
  return (
    <section id="cart" className="container py-5">
      <h2 className="fw-bold mb-4">Your Shopping Cart</h2>
      <div className="card border-0 shadow-sm p-4">
        {cart.length === 0 ? <p className="text-muted mb-0">Your cart is empty. Add something you like!</p> : (
          <>
            {cart.map(item => (
              <div key={item.id} className="row align-items-center g-2 py-3 border-bottom">
                <div className="col-md-5"><b>{item.name}</b><div className="small text-muted">Rs. {item.price.toLocaleString()} each</div></div>
                <div className="col-md-4">
                  <button className="btn btn-outline-dark btn-sm" onClick={() => changeQty(item.id, -1)}>−</button>
                  <span className="mx-3">{item.qty}</span>
                  <button className="btn btn-outline-dark btn-sm" onClick={() => changeQty(item.id, 1)}>+</button>
                </div>
                <div className="col-md-3 text-md-end">
                  <b>Rs. {(item.price * item.qty).toLocaleString()}</b>
                  <button className="btn btn-link text-danger ms-2" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            ))}
            <div className="d-flex justify-content-between align-items-center mt-4">
              <h4>Total: Rs. {total.toLocaleString()}</h4>
              <button className="btn btn-green" onClick={checkout}>Checkout</button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
