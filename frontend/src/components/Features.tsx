
import {
  BrainCircuit,
  Users,
  Lightbulb,
  Globe2,
  Search,
  Handshake,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Team Matching",
    description:
      "Find teammates based on complementary skills, interests and collaboration goals.",
  },
  {
    icon: Users,
    title: "Student Networking",
    description:
      "Connect with talented students from your campus and universities across India.",
  },
  {
    icon: Lightbulb,
    title: "Project Collaboration",
    description:
      "Turn your ideas into real projects by finding the right people to work with.",
  },
  {
    icon: Globe2,
    title: "Cross-Campus Community",
    description:
      "Build connections beyond your college and explore diverse student communities.",
  },
  {
    icon: Search,
    title: "Talent Discovery",
    description:
      "Discover developers, creators, gamers, artists, athletes and more.",
  },
  {
    icon: Handshake,
    title: "Collaboration Opportunities",
    description:
      "Find people for hackathons, creative partnerships, events and shared activities.",
  },
];

export default function Features() {
  return (
    <section id="features" className="px-6 md:px-12 py-24 bg-[#0c1020]">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-purple-400 font-semibold mb-3">
            WHY COLLABSPHERE?
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            More Than Just Networking
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            A complete ecosystem to discover talent, build connections
            and create opportunities together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="p-7 rounded-2xl border border-white/10 bg-[#080b18] hover:border-purple-500/40 transition duration-300"
              >
                <div className="text-purple-400 mb-5">
                  <Icon size={32} />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="text-gray-400 mt-3 leading-7 text-sm">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
