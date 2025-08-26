import React from 'react';
import './Collection.css';

import Img1 from '../Category/Img1.png';
import Img2 from '../Category/Img2.png';
import Img3 from '../Category/Img3.png';
import Img4 from '../Category/Img4.png';
import Img5 from '../Category/Img5.png';
import Img6 from '../Category/Img6.png';

const categories = [
  { name: "Men's T-Shirts", image: Img1 },
  { name: "Women's Wear", image: Img2 },
  { name: "Winter Collections", image: Img3 },
  { name: "Hooded T-Shirts", image: Img4 },
  { name: "Polo Neck T-Shirts", image: Img5 },
  { name: "Full Sleeves T-Shirts", image: Img6 }
];

const Collection = () => {
  return (
    <div className="container my-5">
      <div className="row g-4">
        {categories.map((category, index) => (
          <div className="col-6 col-md-4 col-lg-2 text-center" key={index}>
            <div className="card h-100 shadow-sm border-0">
              <img
                src={category.image}
                alt={category.name}
                className="card-img-top img-fluid p-2"
              />
              <div className="card-body p-2">
                <p className="card-text fw-semibold">{category.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collection;
