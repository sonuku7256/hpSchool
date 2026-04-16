import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Banner } from "./components/home/Banner";
import { Navbar } from "./components/home/Navbar";
import { Home } from "./components/pages/Home";
import { About } from "./components/pages/About";
import { Staff } from "./components/pages/Staff";
import { Gallery } from "./components/pages/Gallery";
import { Testimonials } from "./components/pages/Testimonials";
import { ContectUs } from "./components/pages/ContectUs";
import { Explore } from "./components/pages/Explore";

export const App = () => {
  return (
    <>
      <BrowserRouter>
        <Banner />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contactUs" element={<ContectUs />} />
          <Route path="/explore" element={<Explore />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};
