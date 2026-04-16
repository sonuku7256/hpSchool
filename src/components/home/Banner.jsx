import React from "react";
// import hero from "../assets/hero-cover-1.png";
export const Banner = () => {
  return (
    <>
      <section className="flex">
        <div className="w-1/2 p-4 mt-20 ml-9">
          <div className="banner-welcome p-2 ">
            <h2>Welcome</h2>
          </div>
          <div className="h-25 font-bold italic ">
            <h1 className="text-4xl">Best Learning Opportunities</h1>
          </div>
          <div className="text-[#6B6B6D]">
            <p className="w-1/2">
              Our goal is to make online education work for everyone
            </p>
          </div>
          <div className="flex mt-3">
            <div>
              <ul className="bg-[#E84B23] px-4 p-1 border rounded hover:bg-blue-500 text-white">
                <li>
                  <a href="#">About Us</a>
                </li>
              </ul>
            </div>
            <div className="ml-3">
              <ul className="px-2 p-1 border rounded text-[#E84B23] hover:text-[black] font-bold">
                <li>
                  <a href="#">Contect Us</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="w-1/ p-8">
          {/* <img src={hero} alt="img" /> */}
        </div>
      </section>
    </>
  );
};
