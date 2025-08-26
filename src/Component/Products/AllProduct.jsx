import React, { useEffect, useState } from 'react';

const AllProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading products...</h2>;
  }

  return (
    <div style={{ padding: "20px", width:"100%"
    }}>
      <h1 style={{ textAlign: "center" }}>All Products</h1>
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", 
        gap: "20px",
        marginTop: "20px"
      }}>
        {products.map((product) => (
          <div 
            key={product.id} 
            style={{ 
              border: "1px solid #ddd", 
              borderRadius: "10px", 
              padding: "15px", 
              textAlign: "center" 
            }}
          >
            <img 
              src={product.image} 
              alt={product.title} 
              style={{ width: "150px", height: "150px", objectFit: "contain" }} 
            />
            <h3 style={{ fontSize: "16px", margin: "10px 0" }}>{product.title}</h3>
            <p style={{ fontWeight: "bold" }}>₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProduct;
