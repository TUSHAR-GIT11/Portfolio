import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

function App() {
  const [bgColor, setBgColor] = useState("rgb(0,0,0)");

  const handleMouseMove = (e) => {
    const x = Math.round((e.clientX / window.innerWidth) * 255);
    const y = Math.round((e.clientY / window.innerHeight) * 255);

    
    setBgColor(`rgb(${x}, ${y}, 150)`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{ backgroundColor: bgColor }}
      className="text-white min-h-screen w-screen transition-colors duration-200"
    >
      <Navbar />

      <section id="home">
        <Home />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}

export default App;
