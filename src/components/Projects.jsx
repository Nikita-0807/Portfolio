import React from "react";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";

function Projects() {

  const projectData = [
    {
      title: "SmartCafe",
      image: project1,
      github: "https://github.com/Nikita-0807/SmartCafe"
    },
    {
      title: "Online Book Store",
      image: project2,
      github: "https://github.com/Nikita-0807/Bookly-Online-Book-Store"
    }
  ];

  return (
    <section id="projects" className="p-10 bg-gray-100">

      <h2 className="text-3xl font-bold text-center mb-10">
        My Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {projectData.map((project, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">

            <img src={project.image} alt={project.title} />

            <div className="p-5">
              <h3 className="text-xl font-bold mb-3">
                {project.title}
              </h3>

              <a
                href={project.github}
                className="text-purple-600 font-semibold"
              >
                View on GitHub
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;