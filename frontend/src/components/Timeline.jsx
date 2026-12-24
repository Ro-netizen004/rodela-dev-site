const Timeline = () => {
  const events = [
    {
      year: "Fall 2026 – Present", title: "Honors Thesis Researcher · USF",
      description: "Studying how language models transfer problem-solving methods across scientific fields."
    },
    {
      year: "July 2026 – Present", title: "Researcher · RAISE Lab",
      description: "Testing how vision-language models respond to conflicts between images and text."
    },
    {
      year: "June 2026 – Present", title: "Peer Tutor · Bellini College",
      description: "Approved to tutor 11 undergraduate courses across programming, mathematics and physics."
    },
    {
      year: "June – August 2026", title: "Vice President · WiCSE",
      description: "Coordinated mentorship and professional development activities for Women in Computer Science & Engineering at USF."
    },
    {
      year: "January – June 2026", title: "Undergraduate Research Assistant · PALM Lab",
      description: "Built evaluation pipelines for mathematical reasoning and presented our results at the USF UR2PhD Symposium."
    },
    { year: "August 2025 - December 2025", title: "Peer Health Educator", description: "Promoted student well-being through workshops, events, and peer education focused on mental health, stress, sleep, and overall wellness, gained valuable communication skills."
    },
    {
        year: "September 2025 - May 2026",
        title: "Web Developer @ WICSE",
        description:
            "Built WiCSE website using React and Tailwind CSS with Google Calendar integration for real-time event updates and Supabase-backed mentorship system (“Coffee with WiCSE”)."
    },

    {
        year: "August 2024",
        title: "Started my B.S. in Computer Science at USF",
        description:
            "Joined the Judy Genshaft Honors College as a Green & Gold Presidential Award recipient."
    },
     {
        year: "December 2023 - April 2024",
        title: "Teaching assistant at Academia (Bangladesh)",
        description:
            "Supported teachers at my high school in planning and delivering lessons, edited and prepared mock examination papers using PDF XChange Editor, reviewed completed papers, and invigilated exams to ensure students followed proper protocols."
    }

  ];

  return (
    <div id= "timeline" className="w-full bg-black text-white py-16 px-6 scroll-mt-24">

      {/* Layout: image on top (mobile), timeline on bottom (mobile), side-by-side on desktop */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse gap-10">

        {/* IMAGE — on mobile it's on TOP because of flex-row-reverse */}
        <div className="flex justify-center w-full md:w-1/2">
            <img
                src="snaphshots.jpg"
                className="w-full max-w-md rounded-lg object-contain"
            />
        </div>


        {/* TIMELINE */}
        <div className="relative w-full md:w-1/2">

          {/* Vertical Line */}
          <div className="absolute left-3 top-0 h-full w-[2px] bg-white"></div>

          <div className="space-y-10 pl-10">
            {events.map((e, i) => (
              <div key={i} className="relative">

                {/* Text */}
                <p className="text-sm text-gray-400">{e.year}</p>
                <h3 className="text-xl font-semibold">{e.title}</h3>
                <p className="text-gray-400 text-sm mt-1">{e.description}</p>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Timeline;
