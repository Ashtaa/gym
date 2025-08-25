import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-[#121212] text-white py-10 px-6 md:px-20">
      <div className="max-w-7xl mx-auto text-center space-y-6">
        <h3 className="text-2xl font-bold text-orange-500">FFL Training Center</h3>
        <p className="text-gray-400">
          Stay connected with us on social media for the latest updates and fitness tips.
        </p>
        <div className="flex justify-center space-x-6 text-xl text-white">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500 transition"
          >
            <FaFacebook />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500 transition"
          >
            <FaTwitter />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500 transition"
          >
            <FaLinkedin />
          </a>
        </div>
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} FFL Training Center. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
