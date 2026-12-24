import { useEffect, useState } from "react";
import Info from "./Info";

const typingPhrases = [
  "Computer Science at USF",
  "Vision-language research",
  "Robotics simulation",
];

const Hero = ({ scrollToSection }) => {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = typingPhrases[phraseIndex];
    let timeout;

    if (!deleting && charIndex <= currentPhrase.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), 100);
    } else if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => setCharIndex(charIndex - 1), 50);
    } else if (!deleting && charIndex > currentPhrase.length) {
      timeout = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && charIndex < 0) {
      setDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
      setCharIndex(0);
    }

    setText(currentPhrase.substring(0, Math.max(charIndex, 0)));

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, phraseIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center bg-white text-gray-800 font-sans mt-20"
    >
      <div className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20 w-full max-w-6xl mx-auto px-6 sm:px-10 md:px-20 py-12">
        {/* Animated GIF */}
        <img
          src="cat_type.gif"
          alt="Typing cat"
          className="w-48 sm:w-64 md:w-80 lg:w-96 h-auto object-contain"
        />

        {/* Text Section */}
        <div className="text-left max-w-xl w-full space-y-6">
          <h2 className="min-h-14 text-lg sm:text-xl md:text-2xl font-light text-gray-700 tracking-wide">
            {text}
            <span className="blinking-cursor">|</span>
          </h2>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Hi, I’m Rodela Ghosh.</h1>
          <p className="text-base text-gray-700 leading-relaxed">
            I’m a computer science student at the University of South Florida.
            I love figuring out how AI models interpret images and text, building
            websites, and getting simulated robots to find their way around.
            I also enjoy making art and playing chess.
          </p>

          <div className="flex gap-4 sm:gap-6 flex-wrap pt-2">
            <button
              onClick={() => scrollToSection("projects")}
              className="border border-gray-400 px-4 py-2 rounded-full text-sm hover:bg-black hover:text-white hover:border-black transition-all duration-300"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection("research")}
              className="border border-gray-400 px-4 py-2 rounded-full text-sm hover:bg-black hover:text-white hover:border-black transition-all duration-300"
            >
              View Research
            </button>
          </div>
        </div>
      </div>

      <Info />
    </section>
  );
};

export default Hero;
