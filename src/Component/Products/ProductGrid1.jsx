import React from 'react';
import ProductGrid from '../Products/ProductGrid';
import '../Products/Product.css';

const ProductGrid1 = () => {
  return (
    <div>
       <div className="heading-container1">
        <div className="line1"></div>
        <h3 className="heading-text">Featured Products</h3>
        <div className="line2"></div>
      </div>
      <ProductGrid />
    </div>
  );
};

export default ProductGrid1;
