import React from "react";


const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <h1 alt="logo" className="text-xl py-3 font-bold">Online Shopping</h1>
          <p className="w-full md:w-2/3 text-gray-600">
           Welcome to Online Shopping – your go-to destination for trendy and high-quality fashion.
           We bring you the latest styles, from casual wear to elegant outfits, all at affordable prices.
            Shop with confidence and enjoy a seamless shopping experience with secure payments and 
            fast delivery
          </p>
        </div>
        <div>
            <p className="mb-5 font-medium text-xl">COMPANY</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>Home</li>
                <li>About</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>+92 307-7328383</li>
                <li>saqlaindawood@gmail.com</li>
                <li>INSTAGRAM = Saqlain_Daud</li>
            </ul>
        </div>
      </div>
      <div>
            <hr />
            <p className="py-5 text-sm text-center">Copyright 2025@ Daud.com - All Rights Reserved</p>
        </div>
    </div>
  );
};

export default Footer;
