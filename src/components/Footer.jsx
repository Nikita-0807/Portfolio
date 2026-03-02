import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-20">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-xl font-semibold text-purple-400 mb-4">
          Connect With Me
        </h2>

        {/* Horizontal Icons */}
        <div className="flex justify-center items-center gap-8 text-3xl mb-4">

          <a
            href="https://github.com/Nikita-0807"
            target="_blank"
            rel="noreferrer"
            className="hover:text-purple-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/nikita-chavan0807"
            target="_blank"
            rel="noreferrer"
            className="hover:text-purple-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:chavanniku@gmail.com"
            className="hover:text-purple-400 transition"
          >
            <FaEnvelope />
          </a>

        </div>

        <p className="text-gray-400 text-sm">
          © 2026 Nikita Chavan | All Rights Reserved
        </p>

      </div>
    </footer>
  );
}

export default Footer;