import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LoaderCircle, Plus, Save, Trash2 } from "lucide-react";
import Navbar from "../components/Navbar";
import {
  getMyProfile,
  ProfileApiError,
  updateMyProfile,
  type Achievement,
  type Project,
  type StudentProfile,
} from "../services/profileApi";

interface EditForm {
  fullName: string;
  college: string;
  branch: string;
  year: string;
  bio: string;
  location: string;
  github: string;
  linkedin: string;
  portfolio: string;
  skills: string;
  interests: string;
  projects: Project[];
  achievements: Achievement[];
}

const emptyForm: EditForm = {
  fullName: "",
  college: "",
  branch: "",
  year: "",
  bio: "",
  location: "",
  github: "",
  linkedin: "",
  portfolio: "",
  skills: "",
  interests: "",
  projects: [],
  achievements: [],
};

function toEditForm(profile: StudentProfile): EditForm {
  return {
    fullName: profile.fullName || "",
    college: profile.college || "",
    branch: profile.branch || "",
    year: String(profile.year || ""),
    bio: profile.bio || "",
    location: profile.location || "",
    github: profile.github || "",
    linkedin: profile.linkedin || "",
    portfolio: profile.portfolio || "",
    skills: profile.skills?.join(", ") || "",
    interests: profile.interests?.join(", ") || "",
    projects: profile.projects || [],
    achievements: profile.achievements || [],
  };
}

function parseTags(value: string) {
  return [...new Set(value.split(",").map((item) => item.trim()).filter(Boolean))];
}

function validOptionalUrl(value: string) {
  if (!value.trim()) return true;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function EditProfile() {
  const navigate = useNavigate();
  const [form, setForm] = useState<EditForm>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    getMyProfile()
      .then((profile) => {
        if (active) setForm(toEditForm(profile));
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

  const updateField = (field: keyof EditForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
    setSuccess("");
  };

  const updateProject = (index: number, field: keyof Project, value: string) => {
    setForm((current) => ({
      ...current,
      projects: current.projects.map((project, itemIndex) =>
        itemIndex === index
          ? {
              ...project,
              [field]: field === "technologies"
                ? value.split(",").map((item) => item.trim()).filter(Boolean)
                : value,
            }
          : project
      ),
    }));
    setError("");
    setSuccess("");
  };

  const updateAchievement = (index: number, field: keyof Achievement, value: string) => {
    setForm((current) => ({
      ...current,
      achievements: current.achievements.map((achievement, itemIndex) =>
        itemIndex === index ? { ...achievement, [field]: value } : achievement
      ),
    }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (![form.github, form.linkedin, form.portfolio].every(validOptionalUrl)) {
      setError("Social links must be valid HTTP or HTTPS URLs.");
      return;
    }
    if (form.projects.some((project) => !validOptionalUrl(project.url))) {
      setError("Project links must be valid HTTP or HTTPS URLs.");
      return;
    }
    if (form.projects.some((project) => !project.name.trim())) {
      setError("Each project needs a name.");
      return;
    }
    if (form.achievements.some((achievement) => !achievement.title.trim())) {
      setError("Each achievement needs a title.");
      return;
    }

    setSaving(true);
    try {
      const updatedProfile = await updateMyProfile({
        fullName: form.fullName.trim(),
        college: form.college.trim(),
        branch: form.branch.trim(),
        year: Number(form.year),
        bio: form.bio.trim(),
        location: form.location.trim(),
        github: form.github.trim(),
        linkedin: form.linkedin.trim(),
        portfolio: form.portfolio.trim(),
        skills: parseTags(form.skills),
        interests: parseTags(form.interests),
        projects: form.projects.map((project) => ({
          ...project,
          name: project.name.trim(),
          description: project.description.trim(),
          technologies: project.technologies,
          url: project.url.trim(),
        })),
        achievements: form.achievements.map((achievement) => ({
          title: achievement.title.trim(),
          description: achievement.description.trim(),
        })),
      });
      setForm(toEditForm(updatedProfile));
      setSuccess("Your profile has been saved.");
    } catch (err) {
      if (err instanceof ProfileApiError && err.status === 401) {
        navigate("/login", { replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : "Unable to save your profile.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass = "w-full rounded-xl border border-white/10 bg-[#080b18] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400";
  const labelClass = "mb-2 block text-sm font-medium text-gray-300";

  return (
    <main className="min-h-screen bg-[#080b18] text-white">
      <Navbar />
      <div className="mx-auto max-w-4xl px-5 py-10 md:px-8 md:py-14">
        <Link to="/profile" className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white">
          <ArrowLeft size={16} />
          Back to profile
        </Link>
        <div className="mt-6">
          <h1 className="text-3xl font-bold">Edit your profile</h1>
          <p className="mt-2 text-gray-400">Keep your student profile current so collaborators can find you.</p>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-gray-400">
            <LoaderCircle className="animate-spin text-purple-400" />
            Loading profile...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <section className="grid gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-2 md:p-8">
              <div>
                <label className={labelClass} htmlFor="fullName">Full name</label>
                <input id="fullName" className={inputClass} value={form.fullName} onChange={(event) => updateField("fullName", event.target.value)} maxLength={100} required />
              </div>
              <div>
                <label className={labelClass} htmlFor="college">College</label>
                <input id="college" className={inputClass} value={form.college} onChange={(event) => updateField("college", event.target.value)} maxLength={120} required />
              </div>
              <div>
                <label className={labelClass} htmlFor="branch">Branch / course</label>
                <input id="branch" className={inputClass} value={form.branch} onChange={(event) => updateField("branch", event.target.value)} maxLength={100} required />
              </div>
              <div>
                <label className={labelClass} htmlFor="year">Academic year</label>
                <select id="year" className={inputClass} value={form.year} onChange={(event) => updateField("year", event.target.value)} required>
                  <option value="">Select year</option>
                  <option value="1">1st year</option>
                  <option value="2">2nd year</option>
                  <option value="3">3rd year</option>
                  <option value="4">4th year</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="location">Location</label>
                <input id="location" className={inputClass} value={form.location} onChange={(event) => updateField("location", event.target.value)} maxLength={100} placeholder="City, country" />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass} htmlFor="bio">About you</label>
                <textarea id="bio" className={`${inputClass} min-h-32 resize-y`} value={form.bio} onChange={(event) => updateField("bio", event.target.value)} maxLength={500} placeholder="Tell collaborators what you are interested in building..." />
                <p className="mt-1 text-right text-xs text-gray-500">{form.bio.length}/500</p>
              </div>
            </section>

            <section className="grid gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-2 md:p-8">
              <div className="md:col-span-2">
                <h2 className="text-lg font-semibold">Skills & interests</h2>
                <p className="mt-1 text-sm text-gray-500">Separate each item with a comma.</p>
              </div>
              <div>
                <label className={labelClass} htmlFor="skills">Skills</label>
                <input id="skills" className={inputClass} value={form.skills} onChange={(event) => updateField("skills", event.target.value)} placeholder="React, Python, UI/UX" />
              </div>
              <div>
                <label className={labelClass} htmlFor="interests">Collaboration interests</label>
                <input id="interests" className={inputClass} value={form.interests} onChange={(event) => updateField("interests", event.target.value)} placeholder="Hackathons, climate tech, AI" />
              </div>
            </section>

            <section className="grid gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-2 md:p-8">
              <div className="md:col-span-2">
                <h2 className="text-lg font-semibold">Links</h2>
                <p className="mt-1 text-sm text-gray-500">Enter complete links beginning with https://.</p>
              </div>
              {([
                ["github", "GitHub URL", "https://github.com/username"],
                ["linkedin", "LinkedIn URL", "https://linkedin.com/in/username"],
                ["portfolio", "Portfolio URL", "https://your-site.dev"],
              ] as const).map(([field, label, placeholder]) => (
                <div key={field}>
                  <label className={labelClass} htmlFor={field}>{label}</label>
                  <input id={field} type="url" className={inputClass} value={form[field]} onChange={(event) => updateField(field, event.target.value)} placeholder={placeholder} />
                </div>
              ))}
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">Projects</h2>
                  <p className="mt-1 text-sm text-gray-500">Show what you have built.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setForm((current) => ({ ...current, projects: [...current.projects, { name: "", description: "", technologies: [], url: "" }] }))}
                  className="inline-flex items-center gap-2 rounded-lg border border-purple-400/30 px-3 py-2 text-sm text-purple-200 hover:bg-purple-500/10"
                >
                  <Plus size={16} /> Add project
                </button>
              </div>
              <div className="mt-5 space-y-4">
                {form.projects.map((project, index) => (
                  <div key={index} className="grid gap-4 rounded-xl border border-white/10 p-4 md:grid-cols-2">
                    <div className="md:col-span-2 flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-300">Project {index + 1}</h3>
                      <button type="button" onClick={() => setForm((current) => ({ ...current, projects: current.projects.filter((_, itemIndex) => itemIndex !== index) }))} aria-label={`Remove project ${index + 1}`} className="text-gray-500 hover:text-red-300"><Trash2 size={16} /></button>
                    </div>
                    <input className={inputClass} aria-label="Project name" placeholder="Project name" value={project.name} onChange={(event) => updateProject(index, "name", event.target.value)} maxLength={120} required />
                    <input className={inputClass} aria-label="Project URL" type="url" placeholder="Project URL (optional)" value={project.url} onChange={(event) => updateProject(index, "url", event.target.value)} />
                    <input className={`${inputClass} md:col-span-2`} aria-label="Technologies" placeholder="Technologies (comma separated)" value={project.technologies.join(", ")} onChange={(event) => updateProject(index, "technologies", event.target.value)} />
                    <textarea className={`${inputClass} min-h-24 resize-y md:col-span-2`} aria-label="Project description" placeholder="What does it do?" value={project.description} onChange={(event) => updateProject(index, "description", event.target.value)} maxLength={1000} />
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">Achievements</h2>
                  <p className="mt-1 text-sm text-gray-500">Add awards, competitions, or milestones.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setForm((current) => ({ ...current, achievements: [...current.achievements, { title: "", description: "" }] }))}
                  className="inline-flex items-center gap-2 rounded-lg border border-purple-400/30 px-3 py-2 text-sm text-purple-200 hover:bg-purple-500/10"
                >
                  <Plus size={16} /> Add achievement
                </button>
              </div>
              <div className="mt-5 space-y-4">
                {form.achievements.map((achievement, index) => (
                  <div key={index} className="grid gap-4 rounded-xl border border-white/10 p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-300">Achievement {index + 1}</h3>
                      <button type="button" onClick={() => setForm((current) => ({ ...current, achievements: current.achievements.filter((_, itemIndex) => itemIndex !== index) }))} aria-label={`Remove achievement ${index + 1}`} className="text-gray-500 hover:text-red-300"><Trash2 size={16} /></button>
                    </div>
                    <input className={inputClass} aria-label="Achievement title" placeholder="Achievement title" value={achievement.title} onChange={(event) => updateAchievement(index, "title", event.target.value)} maxLength={120} required />
                    <textarea className={`${inputClass} min-h-24 resize-y`} aria-label="Achievement description" placeholder="Description (optional)" value={achievement.description} onChange={(event) => updateAchievement(index, "description", event.target.value)} maxLength={1000} />
                  </div>
                ))}
              </div>
            </section>

            {(error || success) && (
              <p role="status" className={`rounded-xl border px-4 py-3 text-sm ${error ? "border-red-400/20 bg-red-400/5 text-red-300" : "border-green-400/20 bg-green-400/5 text-green-300"}`}>
                {error || success}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3">
              <Link to="/profile" className="rounded-xl border border-white/10 px-5 py-3 text-sm text-gray-300 hover:text-white">Cancel</Link>
              {success && <Link to="/profile" className="rounded-xl border border-purple-400/30 px-5 py-3 text-sm text-purple-200 hover:bg-purple-500/10">View profile</Link>}
              <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60">
                {saving ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
