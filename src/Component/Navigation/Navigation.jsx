import React from 'react';
import { Link } from 'react-router-dom';
import '../Navigation/Navigation.css'
import logo from '../Navigation/Group.png';
import logo1 from '../Navigation/Frame.png';
import logo2 from '../Navigation/Frame1.png';
import logo3 from '../Navigation/Frame2.png';
import logo4 from '../Navigation/Vector.png';

const Navigation = () => {
  return (
    <div style={{ width: '100%' }}>
      <div style={{ backgroundColor: 'rgba(31,31,31,1)' }}>
        <marquee behavior="slide" style={{ color: 'white' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <span>Welcome to our store Hiscraves</span>
            <span>Contact us: 9142148072</span>
            <span>Email: shikhalawjeeminurai1828@gmail.com</span>
          </div>
        </marquee>
      </div>

      <header>
        <nav style={{
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          height: '80px',
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 120px',
          boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.1)',
          position: 'sticky'
        }}>
          
          <img src={logo} alt="logo" width="40" style={{ marginTop: '4px' }} />
          <h4 style={{ color: 'rgba(28,28,28,1)' }}>Logo Here</h4>

          <div style={{ display: 'flex', gap: '25px', marginTop: '4px' }}>
            <Link to="/search"><img src={logo1} alt="Search" width="24" className='icon'  /></Link>
            <Link to="/wishlist"><img src={logo2} alt="Wishlist" width="24"  className='icon'/></Link>
            <Link to="/cart"><img src={logo3} alt="Cart" width="24" className='icon' /></Link>
            <Link to="/profile"><img src={logo4} alt="Profile" width="20" className='icon' style={{ marginRight: '2px' }} /></Link>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navigation;
