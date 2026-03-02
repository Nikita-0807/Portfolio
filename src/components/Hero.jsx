import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile1.jpeg";

function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 p-10">

      <motion.div 
        initial={{x:-100, opacity:0}}
        animate={{x:0, opacity:1}}
        transition={{duration:1}}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Hello, I'm <span className="text-purple-500">Nikita Chavan</span>
        </h1>

        <p className="text-gray-600 mb-6">
          Full Stack Developer passionate about building responsive
          web applications using modern technologies.
        </p>

        <div className="flex gap-4">
          <a href="#contact" className="bg-purple-500 text-white px-6 py-2 rounded-lg">
            Connect With Me
          </a>

          <a
            href="/NikitaR.pdf"
            className="border px-6 py-2 rounded-lg"
          >
            My Resume
          </a>
        </div>
      </motion.div>

      <motion.img
        src={profile}
        alt="profile"
        className="w-60 rounded-full shadow-lg"
        initial={{scale:0}}
        animate={{scale:1}}
        transition={{duration:1}}
      />
    </section>
  );
}

export default Hero;