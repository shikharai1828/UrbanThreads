import React from 'react'
import Image1 from '../Collection/Image1.png'
import Image2 from '../Collection/Image2.png'
import Image3 from '../Collection/Image3.png'
import Image4 from '../Collection/Image4.png'
import Image5 from '../Collection/Image5.png'

const Category = () => {
  return (<>
    <div className="container my-5">

      {/* Heading */}
      <div className="row heading-container text-center mb-4">
        <div className="col-12 d-flex align-items-center justify-content-center">
          <div className="line1 flex-grow-1 d-none d-md-block"></div>
          <h3 className="heading-text mx-3">Trending T-Shirts</h3>
          <div className="line2 flex-grow-1 d-none d-md-block"></div>
        </div>
      </div>

      {/* First Row */}
      <div className="row justify-content-center g-3">
        <div className="col-12 col-md-6 col-lg-6">
          <img src={Image1} alt="logo" className="img-fluid rounded shadow-sm" />
        </div>
        <div className="col-12 col-md-6 col-lg-6">
          <img src={Image2} alt="logo" className="img-fluid rounded shadow-sm" />
        </div>
      </div>

      {/* Second Row */}
      <div className="row justify-content-center g-3 mt-3">
        <div className="col-12 col-md-6 col-lg-4">
          <img src={Image3} alt="logo" className="img-fluid rounded shadow-sm" />
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <img src={Image4} alt="logo" className="img-fluid rounded shadow-sm" />
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <img src={Image5} alt="logo" className="img-fluid rounded shadow-sm" />
        </div>
      </div>
    </div>
    </>
  )
}

export default Category
