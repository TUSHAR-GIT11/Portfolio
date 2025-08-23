const Home = () => {
  return (
    <div id="home" className="text-white w-full min-h-screen pt-20">
      <div className="w-52 h-52 rounded-full overflow-hidden mx-auto mt-20">
        <img
          src="/Tushar2.jpg"
          alt="Tushar"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mt-10 text-center">
        <div>
          <span className="text-red-500 text-xl sm:text-2xl md:text-3xl">My</span>{" "}
          <span className="text-white text-xl sm:text-2xl md:text-3xl">name is</span>
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl">Tushar Gupta</h1>
        </div>
        <div className="mt-2 text-xl sm:text-2xl md:text-3xl">
          <span>and I am a passionate</span>{" "}
          <span className="text-red-500">Full Stack</span>{" "}
          <span>Developer</span>
        </div>
        <div className="mt-2 text-xl sm:text-2xl md:text-3xl">
          <p>Building responsive and dynamic web applications</p>
          <p>Using JavaScript, React.js, Node.js and modern libraries</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
