import React from "react";
import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-white/5 text-white py-10 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container relative z-10 mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="font-display text-xl font-semibold uppercase tracking-[0.2em]">
          <span className="text-gradient-aurora">Rinchen Dawa</span>
        </h2>

        {/* Navigation Links - Responsive */}
        <nav className="font-mono flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Certificate", id: "certificate" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
            { name: "Contact", id: "contact" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="text-sm sm:text-base my-1 text-gray-400 transition hover:text-[#35c3ff]"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons - Responsive */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {[
            {
              icon: <FaTwitter />,
              link: "https://x.com/RinchenDawa18",
            },
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/rinchen-dawa",
            },
            {
              icon: <FaGithub />,
              link: "https://github.com/Rinchencoding",
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-gray-300 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#8245ec]/60 hover:text-white hover:shadow-glow-violet"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-500 mt-8">
          © 2026 Rinchen Dawa. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
