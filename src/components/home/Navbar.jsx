import React from "react";
import Logo from "/src/assets/logo.png";
import { Link } from "react-router-dom";
// import "../css/navbar.css";
export const Navbar = () => {
  return (
    <>
      <nav className="bg-red-400 flex items-center justify-center h-15">
        <div className="w-50">
          <img src={Logo} alt="Logo" />
        </div>
        <div className="flex justify-center items-center gap-4">
          <div>
            <Link to="/">Home</Link>
          </div>
          <div>
            <Link to="/about">About</Link>
          </div>
          <div>
            <Link to="/staff">Staff</Link>
          </div>
          <div>
            <Link to="/gallery">Gallery</Link>
          </div>
          <div>
            <Link to="/testimonials">Testimonials</Link>
          </div>
          <div>
            <Link to="/contactUs">ContactUs</Link>
          </div>
          <div>
            <Link to="/explore">Explore</Link>
          </div>
        </div>
      </nav>
    </>
  );
};
