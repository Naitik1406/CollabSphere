
import {
  Code2,
  Palette,
  Gamepad2,
  Music2,
  Mic2,
  Trophy,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    title: "Tech & Innovation",
    description: "Developers, AI enthusiasts, researchers and startup builders.",
    icon: Code2,
    count: "Build something new",
  },
  {
    title: "Creators & Designers",
    description: "Video editors, content creators, photographers and designers.",
    icon: Palette,
    count: "Create together",
  },
  {
    title: "Gaming & Esports",
    description: "Gamers, streamers, competitive players and esports teams.",
    icon: Gamepad2,
    count: "Play as a team",
  },
  {
    title: "Arts & Culture",
    description: "Musicians, singers, dancers, artists and performers.",
    icon: Music2,
    count: "Express your talent",
  },
  {
    title: "Leadership & Communication",
    description: "Speakers, debaters, organizers and community builders.",
    icon: Mic2,
    count: "Lead and inspire",
  },
  {
    title: "Sports & Lifestyle",
    description: "Athletes, chess players, fitness enthusiasts and sports lovers.",
    icon: Trophy,
    count: "Grow together",
  },
];

export default function Categories() {
  return (
    <section id="categories" className="px-6 md:px-12 py-24 max-w-7xl mx-auto">

      <div className="text-center mb-14">
        <p className="text-purple-400 font-semibold mb-3">
          EXPLORE YOUR INTERESTS
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Every Talent Has a Place
        </h2>

        <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
          Whether you code, create, compete or perform,
          find people who share your passion.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.title}
              className="group p-7 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-purple-500/[0.07] hover:border-purple-500/40 transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-purple-500/15 text-purple-400">
                  <Icon size={27} />
                </div>

                <ArrowUpRight
                  className="text-gray-500 group-hover:text-purple-400 transition"
                />
              </div>

              <h3 className="text-xl font-semibold text-white mt-7">
                {category.title}
              </h3>

              <p className="text-gray-400 text-sm leading-6 mt-3">
                {category.description}
              </p>

              <p className="text-purple-400 text-sm mt-5">
                {category.count}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
