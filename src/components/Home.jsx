import React from "react";
import { Link } from "react-router-dom";
import heroImage from "./../img/image1.png"; // Replace with a gym-themed image if needed

const Home = () => {
  return (
    <div className="bg-[#121212] text-white min-h-screen flex flex-col items-center justify-center px-6 md:px-12 pt-24 md:pt-32 relative">
      {/* Background Image or Hero Section */}
      <div className="w-full max-w-7xl grid md:grid-cols-2 gap-10 items-center">
        {/* Text Section */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-orange-500">
            Push Your Limits
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Join FFL Training Center and transform your body, mind, and strength. Our coaches will guide you every step of the way.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/join"
              className="bg-orange-500 hover:bg-orange-600 transition px-6 py-3 rounded-md text-white font-semibold"
            >
              Join Now
            </Link>
            <Link
              to="/tutorial"
              className="border border-orange-500 text-orange-500 hover:bg-orange-600 hover:text-white transition px-6 py-3 rounded-md font-semibold"
            >
              Free Trial
            </Link>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full">
          <img
            src={heroImage}
            alt="Gym Hero"
            className="rounded-lg shadow-xl w-full object-cover max-h-[800px]"
          />
        </div>
      </div>

      {/* Optional Decorative Shape or Background Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/70 via-black/50 to-transparent z-[-1]"></div>
    </div>
  );
};

export default Home;
