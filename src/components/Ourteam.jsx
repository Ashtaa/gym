import React, { useEffect } from 'react';
import member1 from './../img/image1.png';
import member2 from './../img/trainer (1).jpg';
import member3 from './../img/trainer (2).jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from './Footer';

function Ourteam() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const teamMembers = [
    { name: 'John Doe', role: 'Fitness Trainer', image: member1 },
    { name: 'Jane Smith', role: 'Yoga Instructor', image: member2 },
    { name: 'Mike Johnson', role: 'Nutritionist', image: member3 },
    { name: 'Emily Davis', role: 'Personal Trainer', image: member1 },
  ];

  return (
    <div className="bg-[#121212] text-white px-6 md:px-12 pt-24 min-h-screen">
      {/* Header */}
      <div className="about-header-container text-center mb-16" data-aos="zoom-out">
        <header className="about-header">
          <h1 className="text-4xl md:text-5xl font-extrabold text-orange-500">OUR TEAM</h1>
          <p className="text-gray-300 text-lg mt-4">MEET OUR CREW?</p>
        </header>
      </div>

      {/* Team Section */}
      <div className="team-container mb-20">
        <h2 className="text-2xl font-semibold text-orange-400 mb-10 text-center">Meet Our Team</h2>

        <div className="team-grid grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <div
              className="team-card bg-[#1e1e1e] rounded-xl p-6 shadow-md flex flex-col items-center text-center"
              key={index}
              data-aos="zoom-in"
            >
              <img
                src={member.image}
                alt={member.name}
                className="team-image w-32 h-32 rounded-full object-cover mb-4 border-4 border-orange-500"
              />
              <h3 className="team-name text-xl font-bold text-white">{member.name}</h3>
              <p className="team-role text-gray-300">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Ourteam;
