const research = [
  {
    preview: {
      src: "/asymmetry-forest.png",
      alt: "Paired asymmetry across six models and three datasets. Open the full figure.",
      href: "/asymmetry-forest.png",
    },
    context: "RAISE Lab · USF · 2026 preprint",
    title: "Which Source Wins? Task-Dependent Reliance in Vision–Language Models",
    text: "I co-designed experiments that separately degraded images and text. On arithmetic problems, five of six models were more sensitive to degraded text. On chart questions, all six were more sensitive to degraded charts. We also built ChartQA-Conflict, a set of 229 manually reviewed disagreements between charts and reports.",
    credit: "R. Ghosh and A. Gupta (co-first authors), with G. Wang",
    links: [["arXiv preprint", "https://arxiv.org/abs/2608.17205"], ["Analysis code", "https://github.com/Ro-netizen004/multimodal-arbitration-artifact"]],
  },
  {
    preview: {
      src: "/palm-poster.png",
      alt: "UR2PhD poster on math accuracy across input formats. Open the full PDF.",
      href: "/VLM_GSM8K_Poster.pdf",
    },
    context: "PALM Lab · USF · UR2PhD Symposium 2026",
    title: "Does a math problem get harder when it’s an image?",
    text: "We tested 100 GSM8K problems in three input conditions. When we rendered the problems as images instead of text, accuracy fell from 55% to 30% for Qwen2-VL-2B and from 40% to 21% for LLaVA-v1.6-Mistral-7B.",
    credit: "Joint poster · R. Ghosh and A. Gupta",
    links: [["View poster (PDF)", "/VLM_GSM8K_Poster.pdf"]],
  },
  {
    context: "Honors thesis · USF · In progress",
    title: "Can a language model borrow a method from another field?",
    text: "I’m studying when methods from one scientific field can help solve problems in another. In a GPS-free navigation task, I tested Llama 3 8B Instruct under five prompting conditions and identified proposals that depended on information the navigator couldn’t access.",
    credit: "Advisor · Dr. Guangjing Wang",
  },
  {
    context: "TASH Research Hackathon · Ongoing research",
    title: "Senescence Agent",
    text: "I built the agent and frontend for a single-cell RNA sequencing analysis tool. Our team tested whether statistical checks could prevent unsupported claims. Across 78 matched tests designed to contain no real effect, the checks reduced unsupported positive claims from 72 to zero. The tests shared donor data, so they were not independent.",
    credit: "Mentor · Dr. Fei He",
    links: [["Code and evaluation", "https://github.com/Ro-netizen004/senescence-agent"]],
  },
];

export default function Highlights() {
  return (
    <section id="research" className="scroll-mt-24 bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 tracking-tight text-center">Research</h2>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {research.map(({ preview, context, title, text, credit, links }) => (
            <article key={title} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 hover:border-zinc-600 transition">
              <p className="text-sm text-zinc-300 mb-3">{context}</p>
              <h3 className="text-xl md:text-2xl font-semibold mb-4">{title}</h3>
              {preview && (
                <a href={preview.href} target="_blank" rel="noopener noreferrer"
                  className="block mb-5 overflow-hidden rounded-lg bg-white hover:opacity-90">
                  <img src={preview.src} alt={preview.alt} loading="lazy"
                    className="w-full aspect-[4/3] object-contain" />
                </a>
              )}
              <p className="text-zinc-300 leading-relaxed">{text}</p>
              <p className="mt-4 text-zinc-400 text-sm">{credit}</p>
              {links && <div className="mt-5 flex flex-wrap gap-5 text-sm">
                {links.map(([label, href]) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{label} ↗</a>
                ))}
              </div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
