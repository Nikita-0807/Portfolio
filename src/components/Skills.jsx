import React from "react";
import {
FaHtml5,
FaCss3Alt,
FaJs,
FaReact,
FaNodeJs,
FaGitAlt,
FaGithub,
FaJava
} from "react-icons/fa";

import { SiExpress, SiMongodb, SiTailwindcss } from "react-icons/si";

function Skills() {

const skills = [
{ icon:<FaJava />, name:"Java"},
{ icon:<FaHtml5 />, name:"HTML" },
{ icon:<FaCss3Alt />, name:"CSS" },
{ icon:<FaJs />, name:"JavaScript" },
{ icon:<FaReact />, name:"React" },
{ icon:<FaNodeJs />, name:"Node.js" },
{ icon:<SiExpress />, name:"Express.js" },
{ icon:<SiMongodb />, name:"MongoDB" },
{ icon:<FaGitAlt />, name:"Git" },
{ icon:<FaGithub />, name:"GitHub" },
{ icon:<SiTailwindcss />, name:"Tailwind CSS" }
];

return (

<section id="skills" className="py-16">

<h2 className="text-3xl font-bold text-center text-purple-500 mb-10">
My Skills
</h2>

<div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">

{skills.map((skill,index)=>(

<div
key={index}
className="flex flex-col items-center bg-gray-900 text-white p-6 rounded-xl hover:scale-110 transition"
>

<div className="text-4xl text-purple-400 mb-2">
{skill.icon}
</div>

<p>{skill.name}</p>

</div>

))}

</div>

</section>
);
}

export default Skills;