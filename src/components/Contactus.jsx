import React, { useEffect } from 'react';
import Footer from './Footer';
import AOS from "aos";
import "aos/dist/aos.css";

function Contactus() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div className="bg-[#121212] text-white px-6 md:px-12 pt-24 min-h-screen">
      {/* Header Section */}
      <div className="about-header-container text-center mb-16" data-aos="zoom-out">
        <header className="about-header">
          <h1 className="text-4xl md:text-5xl font-extrabold text-orange-500">Contact Us</h1>
          <p className="text-gray-300 text-lg mt-4">Don't hesitate to reach us?</p>
        </header>
      </div>

      {/* Contact Content */}
      <div className="contact-container max-w-3xl mx-auto mb-20 space-y-10" data-aos="fade-up">
        <div>
          <h2 className="text-2xl font-semibold text-orange-400 mb-4">Contact Us</h2>
          <p className="text-gray-300">
            We’d love to hear from you! Feel free to reach out using the form below or through our contact details.
          </p>
        </div>

        {/* Contact Details */}
        <div className="contact-details space-y-4">
          <div className="contact-item flex items-center gap-4">
            <i className="fas fa-phone-alt text-orange-400"></i>
            <span className="text-gray-300">+1 (123) 456-7890</span>
          </div>
          <div className="contact-item flex items-center gap-4">
            <i className="fas fa-envelope text-orange-400"></i>
            <span className="text-gray-300">info@gymwebsite.com</span>
          </div>
          <div className="contact-item flex items-center gap-4">
            <i className="fas fa-map-marker-alt text-orange-400"></i>
            <span className="text-gray-300">123 Fitness Street, Fitville</span>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form space-y-6">
          <div className="form-group">
            <label htmlFor="name" className="block mb-2 font-medium">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-2 rounded-md bg-[#1e1e1e] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-2 rounded-md bg-[#1e1e1e] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="block mb-2 font-medium">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="w-full px-4 py-2 rounded-md bg-[#1e1e1e] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="submit-button bg-orange-500 hover:bg-orange-600 transition px-6 py-3 rounded-md text-white font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
}

export default Contactus;
