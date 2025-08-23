import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { SiRedux } from "react-icons/si";
import { BsBootstrapFill } from "react-icons/bs";
import { MdDevices } from "react-icons/md";
import { FaNodeJs } from "react-icons/fa";
import { SiDjango } from "react-icons/si";
import { SiExpress, SiMongodb } from "react-icons/si";
import { SiMysql } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import { SiC } from "react-icons/si";
import { DiJava, DiPython } from "react-icons/di";

const Skills = () => {
  return (
    <div className="mt-25 px-4 md:px-10">
    
      <h1 className="flex justify-center text-4xl underline">Skills</h1>

    
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-25 max-w-6xl mx-auto">
        
        <div className="border p-6 rounded-lg bg-[#111827] w-full">
          <h1 className="text-3xl text-center mb-4">Front-End</h1>

      
          <div className="flex flex-wrap justify-center gap-3">
            <SkillCard
              icon={<FaHtml5 className="text-orange-400 text-5xl" />}
              name="HTML"
            />
            <SkillCard
              icon={<FaCss3Alt className="text-blue-500 text-5xl" />}
              name="CSS"
            />
            <SkillCard
              icon={<SiJavascript className="text-yellow-400 text-5xl" />}
              name="JavaScript"
            />
          </div>

    
          <div className="flex flex-wrap justify-center gap-3 mt-3">
            <SkillCard
              icon={<FaReact className="text-blue-500 text-5xl" />}
              name="React"
            />
            <SkillCard
              icon={<SiRedux className="text-purple-600 text-5xl" />}
              name="Redux"
            />
          </div>

        
          <div className="flex flex-wrap justify-center gap-3 mt-3">
            <SkillCard
              icon={<BsBootstrapFill className="text-purple-400 text-5xl" />}
              name="Bootstrap 5"
            />
            <SkillCard
              icon={<MdDevices className="text-4xl" />}
              name="Media Query"
            />
          </div>
        </div>

    
        <div className="border p-6 rounded-lg bg-[#111827] w-full">
          <h1 className="text-3xl text-center mb-4">Back-End</h1>

    
          <div className="flex flex-wrap justify-center gap-3">
            <SkillCard
              icon={<FaNodeJs className="text-green-500 text-5xl" />}
              name="Node.js"
            />
            <SkillCard
              icon={<SiDjango className="text-green-400 text-5xl" />}
              name="Django"
            />
          </div>

          
          <div className="flex flex-wrap justify-center gap-3 mt-3">
            <SkillCard
              icon={<SiExpress className="text-gray-300 text-5xl" />}
              name="Express.js"
            />
            <SkillCard
              icon={<SiMongodb className="text-green-500 text-5xl" />}
              name="MongoDB"
            />
          </div>

      
          <div className="flex justify-center mt-3">
            <SkillCard
              icon={<SiMysql className="text-blue-400 text-5xl" />}
              name="MySQL"
            />
          </div>
        </div>
      </div>

      
    
      <div className="mt-10 border p-6 rounded-lg bg-[#111827] mx-auto w-full max-w-2xl">
        <h1 className="text-3xl text-center mb-4">Others</h1>

      
        <div className="flex flex-wrap justify-center gap-3">
          <SkillCard icon={<FaGithub className="text-5xl" />} name="GitHub" />
          <SkillCard
            icon={<SiC className="text-blue-500 text-5xl" />}
            name="C"
          />
        </div>

      
        <div className="flex flex-wrap justify-center gap-3 mt-3">
          <SkillCard
            icon={<DiJava className="text-red-500 text-5xl" />}
            name="Java"
          />
          <SkillCard
            icon={<DiPython className="text-yellow-500 text-5xl" />}
            name="Python"
          />
        </div>

    
        <div className="flex justify-center mt-3">
          <SkillCard
            icon={
              <img
                src="/postman.svg"
                alt="Postman"
                className="w-14 h-14 rounded-full"
              />
            }
            name="Postman"
          />
        </div>
      </div>
    </div>
  );
};

const SkillCard = ({ icon, name }) => (
  <div className="flex flex-row items-center border-1 px-4 py-2 rounded-md bg-[#1f2937] shadow-md hover:scale-105 transition">
    {icon}
    <span className="text-xl ml-2">{name}</span>
  </div>
);

export default Skills;
