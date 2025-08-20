import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <div className="navbar">
      {/* Left Side */}
      <div className="nav-left">
        {/* Netflix Logo */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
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
        <input type="text" placeholder="Search" />
        <img
          src="https://i.pravatar.cc/30"
          className="profile"
          alt="Profile"
        />
      </div>
    </div>
  );
};

export default Header;
