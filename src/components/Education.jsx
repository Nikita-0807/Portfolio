import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const education = [
  { degree: "MCA", college: "Savitribai Phule Pune University", year: "2024 - 2026" },
  { degree: "BCA", college: "Shivaji University", year: "2021 - 2024" },
  { degree: "12th (HSC)", college: "Shivaji University", year: "2021" },
  { degree: "10th (SSC)", college: "Shivaji University", year: "2019" },
];

function Education() {
  return (
    <section id="education" className="py-20 bg-gray-900 text-white">
      <h2 className="text-3xl font-bold text-center text-purple-400 mb-12">
        Education
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
        {education.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 bg-gray-800 p-4 rounded-xl shadow-lg hover:scale-105 transition duration-300"
          >
            <div className="text-purple-400 text-3xl">
              <FaGraduationCap />
            </div>
            <div>
              <h3 className="font-semibold">{item.degree}</h3>
              <p className="text-gray-400 text-sm">{item.college}</p>
              <span className="text-purple-400 text-xs">{item.year}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;