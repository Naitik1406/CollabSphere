
import { ArrowRight, Sparkles, Users, Code2 } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 py-28 md:py-36"
    >
      {/* Background glow */}
      <div className="absolute w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full top-0 left-1/2 -translate-x-1/2" />

      <div className="relative max-w-5xl mx-auto text-center">

        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300 mb-8">
          <Sparkles size={16} />
          Your Talent. Your Community. Your Opportunities.
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white">
          Connect Beyond
          <span className="block text-purple-400">
            Classrooms.
          </span>
          Create Together.
        </h1>

        <p className="max-w-2xl mx-auto mt-7 text-gray-400 text-base md:text-lg leading-8">
          Discover talented students, find your perfect teammates
          and collaborate on projects, hackathons and creative ideas
          across colleges.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <button className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 px-7 py-4 rounded-xl font-semibold text-white transition">
            Find Your Team
            <ArrowRight size={19} />
          </button>

          <button className="border border-white/15 hover:bg-white/5 px-7 py-4 rounded-xl text-white transition">
            Explore Community
          </button>
        </div>

        {/* Small highlights */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-purple-400" />
            Student Networking
          </div>

          <div className="flex items-center gap-2">
            <Code2 size={18} className="text-purple-400" />
            Project Collaboration
          </div>

          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-purple-400" />
            AI Team Matching
          </div>
        </div>

      </div>
    </section>
  );
}
