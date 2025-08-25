import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import aboutimg from './../img/img3.jpg';
import Footer from './Footer';

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div className="about-main-container bg-[#121212] text-white px-6 md:px-12 pt-24">
      {/* Header Section */}
      <div className="about-header-container text-center mb-16" data-aos="zoom-out">
        <header className="about-header">
          <h1 className="text-4xl md:text-5xl font-extrabold text-orange-500">About us</h1>
          <p className="text-gray-300 text-lg mt-4">Any thing you need to know about our gym?</p>
        </header>
      </div>

      {/* Content Section */}
      <div className="about-content-container grid md:grid-cols-2 gap-12 items-center mb-20">
        {/* Left Content */}
        <div className="about-content-left space-y-6" data-aos="fade-left">
          <h3 className="text-3xl font-bold">
            Welcome to <span className="text-orange-500">Our Gym!</span>
          </h3>
          <p className="text-gray-300 text-lg leading-relaxed">
            At our gym, we are committed to helping you achieve your fitness goals in a supportive
            and motivating environment. Whether you're a beginner or an experienced athlete, we offer
            state-of-the-art equipment, expert trainers, and a variety of classes to suit your needs.
            Our mission is to inspire and empower you to lead a healthier, stronger, and more confident
            life. Join our community and experience a place where fitness meets fun, and everyone is
            encouraged to reach their full potential. Your journey to better health starts here—let’s
            achieve greatness together!
          </p>
        </div>

        {/* Image Section */}
        <div className="about-image" data-aos="fade-right">
          <img
            src={aboutimg}
            alt="About Gym"
            className="rounded-lg shadow-lg w-full object-cover max-h-[500px]"
          />
        </div>
      </div>

      {/* Stats Section */}
      <div className="about-bottom-container grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-20">
        <div className="p-6 bg-[#1e1e1e] rounded-lg shadow-md" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-orange-500">150+</h1>
          <p className="text-gray-300 mt-2">EQUIPMENTS</p>
        </div>
        <div className="p-6 bg-[#1e1e1e] rounded-lg shadow-md" data-aos="fade-up" data-aos-delay="100">
          <h1 className="text-4xl font-bold text-orange-500">10+</h1>
          <p className="text-gray-300 mt-2">CERTIFIED TRAINERS</p>
        </div>
        <div className="p-6 bg-[#1e1e1e] rounded-lg shadow-md" data-aos="fade-up" data-aos-delay="200">
          <h1 className="text-4xl font-bold text-orange-500">50+</h1>
          <p className="text-gray-300 mt-2">SATISFIED MEMBERS</p>
        </div>
        <div className="p-6 bg-[#1e1e1e] rounded-lg shadow-md" data-aos="fade-up" data-aos-delay="300">
          <h1 className="text-4xl font-bold text-orange-500">2+</h1>
          <p className="text-gray-300 mt-2">YEARS OF EXPERIENCE</p>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default About;
