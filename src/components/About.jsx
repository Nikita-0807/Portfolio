import React from "react";
import profile from "../assets/profile2.jpeg";

const About = () => {
  return (
    <section id="about" className="bg-[#0f172a] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Image */}
        <div className="w-60 h-70 rounded-2xl border-4 border-cyan-400 flex items-center justify-center overflow-hidden mx-auto">
          <img
            src={profile}
            alt="profile"
            className="w-full h-full object-scale-down "
          />
        </div>
       

        {/* About Content */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-300 leading-relaxed mb-4">
            Hello! I'm <span className="text-cyan-400 font-semibold">Nikita Chavan</span>, 
            an MCA student and aspiring Full Stack Developer passionate about building 
            modern web applications.
          </p>

          <p className="text-gray-300 leading-relaxed mb-4">
            I specialize in the <span className="text-cyan-400">Java</span> and 
            enjoy creating responsive and user-friendly web applications. I am currently 
            looking for an internship opportunity where I can apply my skills and learn 
            from real industry projects.
          </p>

          <p className="text-gray-300 leading-relaxed mb-6">
            My goal is to become a professional software developer and contribute to 
            innovative projects that solve real-world problems.
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-3">
             <span className="bg-cyan-500 px-4 py-2 rounded-lg text-sm">
              Java
            </span>
            <span className="bg-cyan-500 px-4 py-2 rounded-lg text-sm">
              HTML
            </span>
            <span className="bg-cyan-500 px-4 py-2 rounded-lg text-sm">
              CSS
            </span>
            <span className="bg-cyan-500 px-4 py-2 rounded-lg text-sm">
              JavaScript
            </span>
            <span className="bg-cyan-500 px-4 py-2 rounded-lg text-sm">
              React
            </span>
            <span className="bg-cyan-500 px-4 py-2 rounded-lg text-sm">
              Node.js
            </span>
            <span className="bg-cyan-500 px-4 py-2 rounded-lg text-sm">
              MongoDB
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;