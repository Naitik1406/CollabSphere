
import {
  UserPlus,
  Search,
  BrainCircuit,
  Users,
  Rocket,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Showcase your skills, talents, interests and what you are looking to achieve.",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover Talent",
    description:
      "Explore students from your college and universities across different locations.",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Find Your Team",
    description:
      "Get intelligent recommendations based on skills, interests and project requirements.",
  },
  {
    number: "04",
    icon: Users,
    title: "Connect & Collaborate",
    description:
      "Connect with the right people, create teams and work together on ideas.",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Build Something Great",
    description:
      "Bring ideas to life through projects, hackathons and creative collaborations.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="px-6 md:px-12 py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 font-semibold mb-3">
            YOUR JOURNEY STARTS HERE
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            How CollabSphere Works
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            From discovering your community to building something
            meaningful, everything starts with one connection.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative p-7 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-purple-500/40 transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <div className="p-3 rounded-xl bg-purple-500/15 text-purple-400">
                    <Icon size={28} />
                  </div>

                  <span className="text-4xl font-bold text-white/10">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mt-7">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-3">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 z-10 text-purple-400">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
