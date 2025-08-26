import React from 'react'
import banner1 from '../Banner1/Banner1.png'
import '../Banner1/Banner1.css'

const Banner1 = () => {
  return (
    <div className='Banner1'>
      <img src={banner1} className='img-fluid' alt="banner" height="498px" width="100%"   />
    </div>
  )
}

export default Banner1;