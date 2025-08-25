import React, { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from './Footer';

function Schedule() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const schedule = [
    { day: 'Monday', activities: ['Yoga - 8:00 AM', 'HIIT - 10:00 AM', 'Zumba - 6:00 PM'] },
    { day: 'Tuesday', activities: ['Pilates - 8:00 AM', 'Boxing - 10:00 AM', 'CrossFit - 6:00 PM'] },
    { day: 'Wednesday', activities: ['Cardio - 8:00 AM', 'Strength Training - 10:00 AM', 'Dance Fit - 6:00 PM'] },
    { day: 'Thursday', activities: ['Yoga - 8:00 AM', 'Cycling - 10:00 AM', 'Bootcamp - 6:00 PM'] },
    { day: 'Friday', activities: ['Pilates - 8:00 AM', 'Boxing - 10:00 AM', 'Aerobics - 6:00 PM'] },
    { day: 'Saturday', activities: ['Open Gym - All Day'] },
    { day: 'Sunday', activities: ['Rest Day'] },
  ];

  return (
    <div className="bg-[#121212] text-white px-6 md:px-12 pt-24 min-h-screen">
      {/* Header */}
      <div className="about-header-container text-center mb-16" data-aos="zoom-out">
        <header className="about-header">
          <h1 className="text-4xl md:text-5xl font-extrabold text-orange-500">SCHEDULE</h1>
          <p className="text-gray-300 text-lg mt-4">You need help for the schedule?</p>
        </header>
      </div>

      {/* Schedule Table */}
      <div className="schedule-container mb-20" data-aos="fade-left">
        <h2 className="text-2xl font-semibold mb-6 text-orange-400">Gym Schedule</h2>
        <div className="overflow-x-auto">
          <table className="gym-schedule w-full border border-gray-600 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[#1e1e1e] text-orange-400">
                <th className="p-4 text-left border-b border-gray-600">Day</th>
                <th className="p-4 text-left border-b border-gray-600">Activities</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((entry, index) => (
                <tr key={index} className="border-b border-gray-700 hover:bg-[#1a1a1a]">
                  <td className="p-4 font-medium text-white">{entry.day}</td>
                  <td className="p-4">
                    <ul className="list-disc list-inside text-gray-300 space-y-1">
                      {entry.activities.map((activity, idx) => (
                        <li key={idx}>{activity}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Schedule;
