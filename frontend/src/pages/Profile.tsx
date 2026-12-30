import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ContactRound,
  Globe,
  GraduationCap,
  LoaderCircle,
  Mail,
  MapPin,
  Pencil,
  Sparkles,
  Trophy,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { getMyProfile, ProfileApiError, type StudentProfile } from "../services/profileApi";

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function isSafeExternalUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function SocialLink({ href, label, icon }: { href?: string; label: string; icon: React.ReactNode }) {
  if (!href || !isSafeExternalUrl(href)) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-400/50 hover:text-white"
    >
      {icon}
      {label}
      <ArrowUpRight size={14} />
    </a>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getMyProfile()
      .then((user) => {
        if (active) setProfile(user);
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (err instanceof ProfileApiError && err.status === 401) {
          navigate("/login", { replace: true });
          return;
        }
        setError(err instanceof Error ? err.message : "Unable to load your profile.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  const signOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080b18] text-white">
        <Navbar />
        <div className="flex min-h-[60vh] items-center justify-center gap-3 text-gray-400">
          <LoaderCircle className="animate-spin text-purple-400" />
          Loading your profile...
        </div>
      </main>
    );
  }

  if (error || !profile) {
    return (
      <main className="min-h-screen bg-[#080b18] text-white">
        <Navbar />
        <section className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h1 className="text-2xl font-bold">Profile unavailable</h1>
          <p className="mt-3 text-gray-400">{error || "No profile was found."}</p>
          <div className="mt-7 flex justify-center gap-3">
            <button
              onClick={() => window.location.reload()}
              className="rounded-lg bg-purple-600 px-5 py-3 font-semibold hover:bg-purple-500"
            >
              Try again
            </button>
            <button
              onClick={signOut}
              className="rounded-lg border border-white/10 px-5 py-3 text-gray-300 hover:text-white"
            >
              Sign out
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080b18] text-white">
      <Navbar />
      <div className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
          <div className="h-36 bg-gradient-to-r from-purple-900/70 via-indigo-900/40 to-[#080b18] md:h-48" />
          <div className="px-6 pb-7 md:px-10">
            <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="flex size-24 shrink-0 items-center justify-center rounded-2xl border-4 border-[#101225] bg-purple-600 text-3xl font-bold text-white shadow-xl sm:size-28">
                  {initials(profile.fullName)}
                </div>
                <div className="pb-1">
                  <h1 className="text-2xl font-bold sm:text-3xl">{profile.fullName}</h1>
                  <p className="mt-1 text-sm text-purple-300">{profile.branch} student</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/profile/edit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold transition hover:bg-purple-500"
                >
                  <Pencil size={16} />
                  Edit profile
                </Link>
                <button
                  onClick={signOut}
                  className="rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-300 transition hover:border-white/30 hover:text-white"
                >
                  Sign out
                </button>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-400">
              <span className="inline-flex items-center gap-2"><Mail size={15} />{profile.email}</span>
              <span className="inline-flex items-center gap-2"><GraduationCap size={16} />{profile.college}</span>
              <span className="inline-flex items-center gap-2"><Sparkles size={15} />Year {profile.year}</span>
              {profile.location && <span className="inline-flex items-center gap-2"><MapPin size={15} />{profile.location}</span>}
            </div>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <h2 className="text-lg font-semibold">About</h2>
              <p className="mt-4 whitespace-pre-wrap leading-7 text-gray-400">
                {profile.bio || "Add a short introduction to tell collaborators about yourself."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <SocialLink href={profile.github} label="GitHub" icon={<Code2 size={16} />} />
                <SocialLink href={profile.linkedin} label="LinkedIn" icon={<ContactRound size={16} />} />
                <SocialLink href={profile.portfolio} label="Portfolio" icon={<Globe size={16} />} />
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <div className="flex items-center gap-2">
                <BriefcaseBusiness className="text-purple-400" size={19} />
                <h2 className="text-lg font-semibold">Projects</h2>
              </div>
              {profile.projects?.length ? (
                <div className="mt-5 space-y-4">
                  {profile.projects.map((project, index) => (
                    <article key={`${project.name}-${index}`} className="rounded-xl border border-white/10 p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <h3 className="font-semibold">{project.name}</h3>
                        {project.url && isSafeExternalUrl(project.url) && (
                          <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`} className="text-purple-300 hover:text-purple-200">
                            <ArrowUpRight size={18} />
                          </a>
                        )}
                      </div>
                      {project.description && <p className="mt-2 text-sm leading-6 text-gray-400">{project.description}</p>}
                      {project.technologies?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.technologies.map((technology) => (
                            <span key={technology} className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-200">{technology}</span>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-gray-500">Your showcased projects will appear here.</p>
              )}
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-lg font-semibold">Skills</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.skills?.length ? profile.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-sm text-purple-200">{skill}</span>
                )) : <p className="text-sm text-gray-500">Add skills to help find collaborators.</p>}
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="text-purple-400" size={18} />
                <h2 className="text-lg font-semibold">Collaboration interests</h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.interests?.length ? profile.interests.map((interest) => (
                  <span key={interest} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-gray-300">{interest}</span>
                )) : <p className="text-sm text-gray-500">Add interests to show what you want to work on.</p>}
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-center gap-2">
                <Trophy className="text-purple-400" size={18} />
                <h2 className="text-lg font-semibold">Achievements</h2>
              </div>
              {profile.achievements?.length ? (
                <ul className="mt-4 space-y-4">
                  {profile.achievements.map((achievement, index) => (
                    <li key={`${achievement.title}-${index}`}>
                      <h3 className="font-medium">{achievement.title}</h3>
                      {achievement.description && <p className="mt-1 text-sm leading-6 text-gray-400">{achievement.description}</p>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-gray-500">Your achievements will appear here.</p>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
