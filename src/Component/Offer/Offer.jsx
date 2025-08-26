import React from 'react';
import offer1 from '../Offer/diamond1.png';
import offer2 from '../Offer/discount1.png';
import '../Offer/Offer.css';

const Offer = () => {
  return (
    <div className="offer-section container my-5">
      <div className="row g-4 justify-content-center">
        
        {/* First Offer */}
        <div className="col-12 col-md-6">
          <div className="offer-card1 text-center p-4 shadow-sm rounded">
            <img src={offer1} alt="offer" className="img-fluid mb-3" />
            <p className="offer-text-small">Hurry Up!</p>
            <p className="offer-text-big">85% OFF</p>
            <p className="offer-text-small">Sale</p>
            <button 
              className="btn btn-dark mt-3 px-4 py-2"
              onClick={() => window.scrollTo({ top: 1050, behavior: "smooth" })}
            >
              Shop Now
            </button>
          </div>
        </div>

        {/* Second Offer */}
        <div className="col-12 col-md-6">
          <div className="offer-card2 text-center p-4 shadow-sm rounded">
            <img src={offer2} alt="offer" className="img-fluid mb-3" />
            <p className="offer-text-small">Hurry Up!</p>
            <p className="offer-text-big">75% OFF</p>
            <p className="offer-text-small">Sale</p>
            <button 
              className="btn btn-dark mt-3 px-4 py-2"
              onClick={() => window.scrollTo({ top: 2170, behavior: "smooth" })}
            >
              Shop Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Offer;
