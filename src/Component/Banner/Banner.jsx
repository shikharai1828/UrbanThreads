import React from 'react'
import banner from '../Banner/banner.png'
import '../Banner/Banner'

const Banner = () => {
  return (
    <div className='Banner' > 
         <img src={banner}  className='img-fluid' alt="banner" height="632px" max-width="100%"   />
    </div>
  )
}

export default Banner