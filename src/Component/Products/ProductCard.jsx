import { useState } from 'react';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { faShareAlt } from '@fortawesome/free-solid-svg-icons';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';

import '../Products/ProductCard.css';

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
const ProductCard = ({ image, name, price,original_price }) => {
  const [selectedSize, setSelectedSize] = useState(null);

  return (
    <div className="product-card">
      <div className='image-container'>
        <img src={image} alt={name} className="product-image" />
          <div className="overlay">
            <FontAwesomeIcon icon={faHeart }className='fa-icon' />
            <FontAwesomeIcon icon={faShareAlt}className='fa-icon'/>
            <FontAwesomeIcon icon={faShoppingCart} className='fa-icon' />
    
  </div>

      </div>
      <h6 className="product-name">{name}</h6>
      <div className="price-section">
      <span className="product-price">₹{price}</span>
      <span className="org-price">₹{original_price}</span>
    
</div>
<div className="size-selector">
        {sizes.map((size) => (
          <button
            key={size}
            className={`size-box ${selectedSize === size ? 'selected' : ''}`}
            onClick={() => setSelectedSize(size)}
          >
            {size}
          </button>
        ))}
      </div>
      



    </div>
  );
};

export default ProductCard;
