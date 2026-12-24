import { FaYoutube, FaChessKnight } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-white text-gray-900 font-sans">

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center px-6 md:px-20 py-16 max-w-6xl mx-auto gap-8">
        {/* Left side: picture and "about." */}
        <div className="flex flex-col items-center md:items-start md:w-1/3">
          <h1 className="font-bold text-3xl mb-4">about.</h1>
          <img 
            src="Jumping.jpg" 
            alt="Rodela" 
            className="w-40 h-40 rounded-full object-cover"
          />
        </div>

        {/* Right side: text */}
        <div className="md:w-2/3 text-center md:text-left">
            <img src = "intro.jpg" className="mb-2"/>
          <p className="text-base md:text-lg leading-relaxed">
            I’m an honors student in Tampa and a researcher at USF’s RAISE Lab.
            I like designing experiments that reveal what information a model actually uses.
            I’m especially curious about how robots learn what to pay attention to as
            they interact with unfamiliar environments.
          </p>
        </div>
      </section>

      <section className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-10 text-center">
          Beyond the lab
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div className="bg-gray-100 p-6 rounded-xl shadow-lg hover:shadow-gray-400 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2">Peer tutoring</h3>
            <p className="text-gray-700 text-sm">
              At USF’s Bellini College, I help students debug programs, work through proofs and make sense of algorithms.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-lg hover:shadow-gray-400 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                Art and volunteering
                </h3>

                <p className="text-gray-700 text-sm">
                I share my artwork on YouTube. At USF, I’ve also volunteered as a peer health educator.
                </p>
                <a
                    aria-label="Art on YouTube" href="https://www.youtube.com/@artooze9707"
                    className="inline-flex items-center justify-center w-8 h-8  text-sm"
                >
                    <FaYoutube className="text-lg text-black hover:text-orange-500" />
                </a>

            
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-lg hover:shadow-gray-400 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2">Chess</h3>
            <p className="text-gray-700 text-sm">
              I play chess online. You can find me on Chess.com as rutichur.
            </p>
            <a
                    aria-label="Chess profile" href="https://www.chess.com/member/rutichur"
                    className="inline-flex items-center justify-center w-8 h-8  text-sm"
                >
                    <FaChessKnight className="text-lg text-black hover:text-orange-500" />
             </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
