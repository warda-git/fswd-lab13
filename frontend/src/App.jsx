import React from 'react';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Reviews from './components/Reviews';

// Sample products for this lab (no backend needed).
const sampleProducts = [
  { id: 1, name: 'Wireless Earbuds', price: 3499, icon: '🎧', category: 'Audio', description: 'For calls, music and university.' },
  { id: 2, name: 'Power Bank', price: 2999, icon: '🔋', category: 'Accessories', description: 'Charge your phone on the go.' },
  { id: 3, name: 'Smart Watch', price: 4999, icon: '⌚', category: 'Gadgets', description: 'Steps, time and notifications.' },
  { id: 4, name: 'Bluetooth Speaker', price: 2499, icon: '🔊', category: 'Audio', description: 'Music for every gathering.' }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(sampleProducts);

  // Load real products from NestJS when the page opens.
  useEffect(() => {
    fetch('/api/products')
      .then(response => response.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data.map(p => ({
            ...p,
            icon: '🛍️',
            category: 'ApnaCart',
            description: 'Available in Pakistan'
          })));
        }
      })
      .catch(() => console.log('Using sample products'));
  }, []);
  const [message, setMessage] = useState('');

  function addToCart(product) {
    const found = cart.find(item => item.id === product.id);
    if (found) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    setMessage(`${product.name} added to cart!`);
  }

  function changeQty(id, amount) {
    setCart(cart.map(item => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter(item => item.qty > 0));
  }

  function removeItem(id) {
    setCart(cart.filter(item => item.id !== id));
  }

  function checkout() {
    setCart([]);
    setMessage('Order placed! This is a demo checkout (no payment taken).');
  }

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      <Navbar count={count} />
      <Hero />
      {message && (
        <div className="container mt-3">
          <div className="alert alert-success d-flex justify-content-between">
            <span>{message}</span><button className="btn-close" onClick={() => setMessage('')}></button>
          </div>
        </div>
      )}
      <section id="products" className="container py-5">
        <p className="green fw-bold text-center">POPULAR PICKS</p>
        <h2 className="fw-bold text-center mb-4">Our Products</h2>
        <div className="row g-4">{products.map(product => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}</div>
      </section>
      <Reviews />
      <Cart cart={cart} changeQty={changeQty} removeItem={removeItem} total={total} checkout={checkout} />
      <footer className="bg-dark text-light text-center py-4">© 2026 ApnaCart • React Components & State Management Lab</footer>
    </>
  );
}
