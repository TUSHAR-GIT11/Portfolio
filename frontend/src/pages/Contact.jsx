import { useState } from "react";
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";
import axios from "axios";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/user/data", formData);
      if (res.status === 200) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (err) {
      console.log(err);
      setStatus("Failed to send message. Try again.");
    }
  };

  return (
<div className="flex justify-center text-center min-h-screen bg-black px-4 pt-28 sm:pt-36">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-lg lg:max-w-lg mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Let's Connect</h1>
        <h2 className="text-lg sm:text-2xl text-gray-300 mb-10">
          Got an idea or project in mind? Let’s collaborate and bring it to life!
        </h2>

        
        <form className="flex flex-col gap-4 max-w-md mx-auto" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full max-w-xs mx-auto bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-md mt-2 transition"
          >
            Send Message
          </button>
        </form>

        {status && <p className="text-white mt-4">{status}</p>}

        
        <div className="flex justify-center mt-10 gap-6">
          <a
            href="https://www.linkedin.com/in/tushargupta11/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 text-white p-4 rounded-full hover:bg-blue-600 transition"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="https://github.com/TUSHAR-GIT11"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 text-white p-4 rounded-full hover:bg-gray-600 transition"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="mailto:tushargupta10th@gmail.com"
            className="bg-gray-800 text-white p-4 rounded-full hover:bg-red-500 transition"
          >
            <FaEnvelope size={24} />
          </a>
          <a
            href="https://instagram.com/__tushar.gupta__"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 text-white p-4 rounded-full hover:bg-pink-500 transition"
          >
            <FaInstagram size={24} />
          </a>
        </div>
      </div>
    </div>
  );
}
