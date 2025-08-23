import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-900 text-white px-6 py-4 fixed top-0 left-0 z-50">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold">MyLogo</div>

        
        <button
          className="md:hidden text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

    
        <div className="hidden md:flex space-x-8 text-lg">
          <a href="#home" className="hover:bg-blue-500 px-2 py-1 rounded-sm transition">Home</a>
          <a href="#about" className="hover:bg-blue-500 px-2 py-1 rounded-sm transition">About</a>
          <a href="#skills" className="hover:bg-blue-500 px-2 py-1 rounded-sm transition">Skills</a>
          <a href="#contact" className="hover:bg-blue-500 px-2 py-1 rounded-sm transition">Contact</a>
        </div>
      </div>

  
      {isOpen && (
        <div className="md:hidden absolute left-0 mt-5 bg-black p-4 rounded shadow-lg flex flex-col space-y-5 text-left w-full z-50">
          <a
            href="#home"
            className="hover:bg-gray-600 w-full px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="#about"
            className="hover:bg-gray-600 w-full px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a
            href="#skills"
            className="hover:bg-gray-600 w-full px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            Skills
          </a>
          <a
            href="#contact"
            className="hover:bg-gray-600 w-full px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
