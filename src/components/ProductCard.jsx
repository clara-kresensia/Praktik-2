import React from 'react';

// --- Fungsi Helper ---

/**
 * Memformat angka menjadi string mata uang Rupiah (misal: 1250000 -> Rp1.250.000)
 */
const formatPriceToRupiah = (amount) => {
  if (typeof amount !== 'number') {
    return 'N/A';
  }

  // Intl.NumberFormat adalah metode standar untuk format mata uang
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0, 
  }).format(amount);
};


// --- Komponen Utama ---

/**
 * Component ProductCard
 * Menerima props: name (string), price (number), isAvailable (Boolean)
 */
const ProductCard = ({ name, price, isAvailable }) => {
  
  // Style dasar untuk Card
  const cardStyle = {
    border: '1px solid #e0e0e0',
    padding: '15px',
    borderRadius: '10px',
    maxWidth: '300px',
    margin: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    backgroundColor: '#ffffff'
  };

  // Logika Conditional Rendering
  const priceOrStatusElement = isAvailable ? (
    // Kondisi 1: Tersedia (Harga Normal)
    <p style={{ 
      fontWeight: '700', 
      color: '#0070f3', // Warna biru yang umum digunakan untuk harga
      fontSize: '1.2em' 
    }}>
      {formatPriceToRupiah(price)}
    </p>
  ) : (
    // Kondisi 2: Stok Habis (Style Gray)
    <p style={{ 
      color: '#888888', // Warna abu-abu
      fontStyle: 'italic', 
      fontSize: '1.1em' 
    }}>
      Stok Habis
    </p>
  );

  // Menggunakan Fragment (<>...</>) untuk struktur
  return (
    <>
      <div style={cardStyle}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '1.4em', color: '#333' }}>
          {name}
        </h4>
        
        {priceOrStatusElement}
        
      </div>
    </>
  );
};

export default ProductCard;