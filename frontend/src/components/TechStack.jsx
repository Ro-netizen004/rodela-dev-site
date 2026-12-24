import { createElement } from "react";
import {
  FaPython, FaRobot, FaLinux, FaDocker, FaReact, FaNodeJs, FaGitAlt,
  FaGithub, FaJsSquare, FaCode, FaDatabase, FaMicrochip, FaServer,
  FaSlidersH, FaFileCode,
} from "react-icons/fa";
import {
  SiPytorch, SiNumpy, SiCplusplus, SiTailwindcss, SiSupabase,
  SiExpress, SiMongodb, SiScikitlearn, SiPostman, SiPostgresql,
  SiHuggingface,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import Timeline from "./Timeline";

const categories = [
  ["Programming", [
    ["Python", FaPython], ["C++", SiCplusplus], ["C#", FaCode],
    ["JavaScript", FaJsSquare], ["SQL", FaDatabase],
  ]],
  ["AI & Machine Learning", [
    ["PyTorch", SiPytorch], ["Hugging Face", SiHuggingface],
    ["Scikit-learn", SiScikitlearn],
  ]],
  ["Robotics & Simulation", [
    ["MuJoCo", FaRobot], ["MJCF", FaFileCode], ["Feedback Control", FaSlidersH],
  ]],
  ["Research Computing", [
    ["NumPy", SiNumpy], ["Linux", FaLinux], ["Slurm", FaServer],
    ["GPU Computing", FaMicrochip],
  ]],
  ["Web Development", [
    ["React", FaReact], ["Node.js", FaNodeJs], ["Express", SiExpress],
    ["Tailwind CSS", SiTailwindcss],
  ]],
  ["Databases", [
    ["Supabase", SiSupabase], ["PostgreSQL", SiPostgresql], ["MongoDB", SiMongodb],
  ]],
  ["Developer Tools", [
    ["Git", FaGitAlt], ["GitHub", FaGithub], ["Docker", FaDocker],
    ["Postman", SiPostman], ["VS Code", VscCode],
  ]],
];

export default function TechStack() {
  return (
    <>
      <img src="/squiggles-inv.jpg" alt="" className="w-full -mt-6" />
      <Timeline />
      <section id="skills" className="scroll-mt-24 bg-black text-white py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            Technical Skills
          </h2>
          <div className="divide-y divide-zinc-800">
            {categories.map(([category, skills]) => (
              <div key={category} className="grid lg:grid-cols-[15rem_1fr] gap-4 py-6 items-center">
                <h3 className="font-semibold text-lg">{category}</h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-4">
                  {skills.map(([name, Icon]) => (
                    <li key={name} className="flex items-center gap-2 text-sm text-zinc-200">
                      {createElement(Icon, { "aria-hidden": true, className: "text-xl text-white" })}
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <img src="/squiggles.jpg" alt="" className="w-full -mt-6" />
    </>
  );
}
