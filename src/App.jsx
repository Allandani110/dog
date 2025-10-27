import React from 'react';
import './App.css';

function App() {
  const products = [
    { id: 1, name: "T-Shirt", price: 499 },
    { id: 2, name: "Cap", price: 249 },
    { id: 3, name: "Shoes", price: 999 }
  ];

  const addToCart = (name) => {
    alert(`${name} added to cart!`);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center', margin: '20px' }}>
      <h1>🛍 Mini Online Store</h1>
      <div id="product-list">
        {products.map(p => (
          <div key={p.id} className="product">
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p.name)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
