// pages/index.js
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  // Countdown timer for admissions deadline
  const [timeLeft, setTimeLeft] = useState({});
  const targetDate = new Date("2025-11-30T23:59:59");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft({ expired: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d1b2a] via-[#1b263b] to-[#415a77] text-white font-sans">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-teal-300 to-green-400"
        >
          Master’s in Chemistry 2025
        </motion.h1>
        <p className="mt-6 text-lg md:text-2xl max-w-2xl text-gray-300">
          Advance your knowledge in organic, inorganic, and physical chemistry.  
          Join a world-class program with research labs, industry mentors, and international collaborations.
        </p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-8 py-3 rounded-2xl text-lg font-semibold bg-gradient-to-r from-cyan-500 to-teal-500 shadow-lg shadow-cyan-400/40 hover:shadow-green-400/40 transition-all"
        >
          🧪 Apply Now
        </motion.button>
      </section>

      {/* Countdown Timer */}
      <section className="py-20 text-center bg-white/10 backdrop-blur-lg rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-8 text-cyan-300">
          Admission Deadline
        </h2>
        {timeLeft.expired ? (
          <p className="text-xl">⏳ Applications are now closed!</p>
        ) : (
          <div className="flex justify-center gap-6 text-2xl font-bold">
            <div className="bg-black/40 px-6 py-4 rounded-xl shadow-lg">
              {timeLeft.days} <span className="block text-sm">Days</span>
            </div>
            <div className="bg-black/40 px-6 py-4 rounded-xl shadow-lg">
              {timeLeft.hours} <span className="block text-sm">Hours</span>
            </div>
            <div className="bg-black/40 px-6 py-4 rounded-xl shadow-lg">
              {timeLeft.minutes} <span className="block text-sm">Min</span>
            </div>
            <div className="bg-black/40 px-6 py-4 rounded-xl shadow-lg">
              {timeLeft.seconds} <span className="block text-sm">Sec</span>
            </div>
          </div>
        )}
      </section>

      {/* Program Overview */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-8">Program Overview</h2>
        <p className="text-gray-300 leading-relaxed">
          Our Master’s in Chemistry program is designed for students who aim to push boundaries in chemical research.  
          Explore advanced coursework in spectroscopy, quantum chemistry, nanotechnology, and materials science.  
          Collaborate with leading professors and gain real-world lab experience.
        </p>
      </section>

      {/* Faculty Highlight */}
<section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
  <div className="max-w-lg mx-auto text-center">
    <motion.div
      className="flex justify-center"
      whileHover={{ scale: 1.05 }}
    >
      <img
        src="https://png.pngtree.com/png-clipart/20230913/original/pngtree-professor-clipart-cartoon-aging-scientist-in-glasses-and-coat-with-a-png-image_11076636.png"
        alt="Professor Sarah Johnson"
        className="w-48 h-48 rounded-full border-4 border-cyan-400 shadow-2xl object-cover bg-white"
      />
    </motion.div>
    <motion.h3 
      className="mt-8 text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      Dr. Sarah Johnson
    </motion.h3>
    <motion.p 
      className="mt-4 text-lg text-gray-300 leading-relaxed"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      PhD, MIT | Published 120+ papers | International Award Winner in Organic Chemistry
    </motion.p>
  </div>
</section>
      {/* Curriculum Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500/20 via-teal-600/20 to-green-500/20 text-center">
        <h2 className="text-4xl font-bold mb-10">What You’ll Study</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            "Advanced Organic Chemistry",
            "Molecular Spectroscopy",
            "Nanomaterials & Catalysis",
            "Quantum Chemistry & Computation",
            "Environmental & Green Chemistry",
            "Thesis Research & Publications",
          ].map((course, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="glass p-6 rounded-xl shadow-lg text-left"
            >
              <h3 className="text-xl font-semibold text-cyan-300">🔬 {course}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Admission Plans */}
<section className="py-20 text-center">
  <h2 className="text-4xl font-bold mb-10">Tuition & Scholarships</h2>
  <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
    {[
      { tier: "Domestic", price: "$4,000 / semester", features: ["Full Lab Access", "Faculty Mentorship"] },
      { tier: "International", price: "$6,500 / semester", features: ["Research Assistantship", "Accommodation Support"] },
      { tier: "Scholarship", price: "Up to 80% off", features: ["Merit & Need Based", "Limited Seats"] },
    ].map((plan, i) => (
      <motion.div
        key={i}
        whileHover={{ scale: 1.05 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-white/20 flex flex-col h-full"
      >
        {/* Card Content */}
        <div className="flex-grow">
          <h3 className="text-2xl font-bold text-cyan-300">{plan.tier}</h3>
          <p className="mt-4 text-3xl font-extrabold">{plan.price}</p>
          <ul className="mt-6 space-y-2 text-gray-300">
            {plan.features.map((f, j) => (
              <li key={j}>✅ {f}</li>
            ))}
          </ul>
        </div>

        {/* Apply Button always at bottom */}
        <button className="mt-8 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-600 shadow-md hover:shadow-xl w-full">
          Apply
        </button>
      </motion.div>
    ))}
  </div>
</section>

      {/* FAQ */}
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-lg">📌 Do I need a Chemistry background?</h4>
            <p className="text-gray-400">Yes, a Bachelor’s in Chemistry or related science is required.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg">📌 Is research funding available?</h4>
            <p className="text-gray-400">Yes, students can apply for funded research assistantships and grants.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg">📌 Can international students apply?</h4>
            <p className="text-gray-400">Absolutely. Visa and housing support are available.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-gray-400 border-t border-gray-700">
        © 2025 Master’s in Chemistry Program. All Rights Reserved.
      </footer>
    </div>
  );
}
