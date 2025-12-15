import React from 'react';
import ProductCard from './components/ProductCard'; 

function App() {
  
  const products = [
    { name: "Laptop Ultra-X", price: 18500000, isAvailable: true },
    { name: "Smartphone Mini P", price: 9990000, isAvailable: false },
    { name: "Mouse Ergonomis Pro", price: 450000, isAvailable: true },
    { name: "Speaker Bluetooth V3", price: 780000, isAvailable: false },
  ];

  return (
    <div style={{ padding: '40px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>Katalog Produk Digital</h1>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
        
        {/* Mapping data produk ke komponen ProductCard */}
        {products.map((product, index) => (
          <ProductCard 
            key={index} // Key harus unik untuk setiap item di list
            name={product.name} 
            price={product.price} 
            isAvailable={product.isAvailable} 
          />
        ))}
        
      </div>
    </div>
  );
}

export default App;