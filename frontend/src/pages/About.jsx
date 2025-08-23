import React from "react";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript, SiExpress, SiElectron, SiFirebase, SiMongodb } from "react-icons/si";

export default function About() {
  return (
    <div className="px-5 sm:px-10 pt-20 pb-20">
      
      <div className="text-center">
        <h1 className="text-5xl font-bold underline">About</h1>
      </div>

      <div className="flex flex-col lg:flex-row items-start justify-center gap-16 mt-25">
        
  
        <div className="lg:w-1/2 flex justify-center">
          <img
            src="/3d About1.png"
            alt="image"
            className="max-w-xl w-full rounded-2xl shadow-lg mt-20"
          />
        </div>

    
        <div className="lg:w-1/2 flex flex-col pl-0 lg:pl-12">
          <h1 className="text-3xl font-bold mb-4">Hello, My Name is Tushar Gupta</h1>
          <h2 className="text-4xl font-semibold mb-2">What I do</h2>
          <p className="text-lg leading-relaxed mt-7 mb-6">
            CRAZY FULL STACK WEB DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK
          </p>

      
          <div className="flex flex-wrap gap-6 mt-4 justify-start">
            <div className="flex flex-col items-center">
              <FaHtml5 className="text-orange-600 text-5xl" />
              <span>HTML5</span>
            </div>
            <div className="flex flex-col items-center">
              <FaCss3Alt className="text-blue-600 text-5xl" />
              <span>CSS3</span>
            </div>
            <div className="flex flex-col items-center">
              <SiJavascript className="text-yellow-500 text-5xl" />
              <span>JavaScript</span>
            </div>
            <div className="flex flex-col items-center">
              <FaReact className="text-blue-400 text-5xl" />
              <span>React.js</span>
            </div>
            <div className="flex flex-col items-center">
              <FaNodeJs className="text-green-600 text-5xl" />
              <span>Node.js</span>
            </div>
            <div className="flex flex-col items-center">
              <SiExpress className="text-gray-700 text-5xl" />
              <span>Express.js</span>
            </div>
            <div className="flex flex-col items-center">
              <SiElectron className="text-blue-500 text-5xl" />
              <span>Electron.js</span>
            </div>
            <div className="flex flex-col items-center">
              <SiFirebase className="text-yellow-400 text-5xl" />
              <span>Firebase</span>
            </div>
            <div className="flex flex-col items-center">
              <SiMongodb className="text-green-500 text-5xl" />
              <span>MongoDB</span>
            </div>
          </div>

    
          <div className="mt-7">
            <p className="text-2xl">
              I am a self-taught programmer with a passion for learning and exploring new technologies. 
              I have a strong background in FrontEnd and BackEnd Development and improving full-stack 
              development and am always eager to expand my skillset and take on new challenges. 
              In my free time, I enjoy sipping on a cup of tea (or coffee) and watching a game of cricket. 
              As a dedicated and driven individual, I am constantly seeking out opportunities to grow and improve as a programmer.
            </p>
          </div>

  
          <div className="mt-9 text-2xl space-y-3">
            <p>⚡ Develop highly interactive Front-end / User Interfaces for your web applications.</p>  
            <p>⚡ Deals with the internal content of the system, the server technologies - database, architecture, software logic.</p>  
            <p>⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks.</p> 
            <p>⚡ Integration of third party services such as Firebase</p>
          </div>
        </div>
      </div>
    </div>
  );
}
