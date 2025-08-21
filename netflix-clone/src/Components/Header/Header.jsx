import React from 'react';
import './Header.css';
import logo from '../../assets/assets/logo.png'
import search_icon from '../../assets/assets/search_icon.svg'
import bell_icon from '../../assets/assets/bell_icon.svg'
import profile_img from '../../assets/assets/profile_img.png'
import caret_icon from '../../assets/assets/caret_icon.svg'

const Header = () => {
  return (
    <div className="navbar">
      {/* Left Side */}
      <div className="nav-left">
        {/* Netflix Logo */}
        <img
          src={logo}
          className="logo"
          alt="Netflix Logo"
        />

        {/* Navigation Links */}
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">TV Shows</a>
          <a href="#">Movies</a>
          <a href="#">New & Popular</a>
          <a href="#">My List</a>
        </div>

      </div>

      {/* Right Side */}
      <div className="nav-right">
        <img src={search_icon} alt="" />
        <p>Children</p>
        <img src={bell_icon} alt="" />
        <div className="nav-profile">
          <img src={profile_img} alt="" />
          <img src={caret_icon} alt="" />
          <div className="dropdown">
          <p>Sign Out of Netflix</p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
