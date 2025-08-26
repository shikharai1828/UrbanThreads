import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';
import '../Products/ProductGrid.css';

import Img1 from './Img1.png';
import Img2 from './Img2.png';
import Img3 from './Img3.png';
import Img4 from './Img4.png';

const products = [
  { name: "Men Henley Neck Full Sleeve Red Wine", price: 399, original_price: 1299, image: Img1 },
  { name: "Men Henley Neck Full Sleeve Red Wine", price: 399, original_price: 1299, image: Img2 },
  { name: "Men Henley Neck Full Sleeve Red Wine", price: 399, original_price: 1299, image: Img3 },
  { name: "Men Henley Neck Full Sleeve Red Wine", price: 399, original_price: 1299, image: Img4 }
];

const ProductGrid = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
      <div className="view-all">
        <button className="btn" onClick={() => navigate("/all-products")}>
          View All
        </button>
      </div>
    </>
  );
};

export default ProductGrid;
