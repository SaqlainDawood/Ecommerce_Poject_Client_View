import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import Newsletter from '../components/Newsletter'

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text={"ABOUT"} text2={"US"} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          src={assets.about_img}
          alt="about_img"
          className="w-full md:max-w-[450px]"
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/3 text-gray-600">
          <p>
          Welcome to Online Shopping, your ultimate fashion destination! We offer a carefully selected
           collection of trendy and high-quality clothing for every occasion. Whether you are looking for
            casual, formal, or seasonal styles, we provide a seamless shopping experience with secure
             payments, fast delivery, and excellent customer service. Our goal is to make fashion accessible
              and enjoyable for everyone!
          </p>
          <p>
            We believe that shopping should be effortless and enjoyable. That is why we focus on providing
           stylish, comfortable, and affordable fashion with a hassle-free online shopping experience.
            Our team is dedicated to bringing you the latest trends while ensuring top-notch quality
             and customer satisfaction.
          </p>
          <b className="text-gray-800">OUR MISSION</b>
          <p>
          Our mission is to redefine online shopping by offering fashionable, high-quality clothing with 
          unbeatable convenience. We are committed to providing a diverse range of styles, ensuring that 
          everyone finds something they love. With secure payments, reliable delivery, and exceptional 
          customer support, we aim to build a trusted and stylish shopping experience for our customers.
          </p>
        </div>
      </div>
      <div className="text-4xl py-4">
        <Title text={"WHY"} text2={"CHOOSE US"} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>QUANTITY INSURANCE:</b>
        <p className="text-gray-600">
        We ensure that every product meets high-quality standards before reaching you.
         Our commitment to excellence means that you receive durable, stylish, and 
         comfortable clothing every time you shop with us.
        </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>CONVENIENCE:</b>
        <p className="text-gray-600">
        Enjoy a hassle-free shopping experience from the comfort of your home. Our user-friendly
        website, secure payment options, and fast delivery make online shopping easier than ever.
        </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>EXCEPTIONAL CUSTOMER SERVICE:</b>
        <p className="text-gray-600">
        Our dedicated team is always ready to assist you with any queries, ensuring a smooth and 
        satisfying shopping journey. Your satisfaction is our top priority!
        </p>
        </div>
      </div>
      <Newsletter />
    </div>
  );
};

export default About;
