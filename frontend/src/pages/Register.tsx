
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Globe,
  User,
  Mail,
  Lock,
  ArrowRight,
  GraduationCap,
  BookOpen,
  Calendar,
  Eye,
  EyeOff,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    college: "",
    branch: "",
    year: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
            password: formData.password,
            college: formData.college.trim(),
            branch: formData.branch.trim(),
            year: Number(formData.year),
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      alert("Registration successful! Please log in.");

      navigate("/login");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080b18] flex items-center justify-center px-6 py-12">

      <div className="w-full max-w-md">

        <Link to="/" className="flex items-center justify-center gap-2 mb-10">
          <Globe className="text-purple-400" size={30} />
          <span className="text-2xl font-bold text-white">
            Collab<span className="text-purple-400">Sphere</span>
          </span>
        </Link>

        <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8">

          <h1 className="text-3xl font-bold text-white text-center">
            Join CollabSphere
          </h1>

          <p className="text-gray-400 text-sm text-center mt-3 mb-8">
            Create your account and discover new opportunities.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Full Name
              </label>

              <div className="flex items-center gap-3 border border-white/10 rounded-xl px-4">
                <User size={18} className="text-gray-500" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Email Address
              </label>

              <div className="flex items-center gap-3 border border-white/10 rounded-xl px-4">
                <Mail size={18} className="text-gray-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Password
              </label>

              <div className="flex items-center gap-3 border border-white/10 rounded-xl px-4">
                <Lock size={18} className="text-gray-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="text-gray-500 hover:text-gray-300"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Confirm Password
              </label>
              <div className="flex items-center gap-3 border border-white/10 rounded-xl px-4">
                <Lock size={18} className="text-gray-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* College */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                College Name
              </label>

              <div className="flex items-center gap-3 border border-white/10 rounded-xl px-4">
                <GraduationCap size={18} className="text-gray-500" />
                <input
                  type="text"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  placeholder="Enter your college"
                  required
                  className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* Branch */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Branch
              </label>

              <div className="flex items-center gap-3 border border-white/10 rounded-xl px-4">
                <BookOpen size={18} className="text-gray-500" />
                <input
                  type="text"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  placeholder="e.g. Computer Science"
                  required
                  className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* Year */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Current Year
              </label>

              <div className="flex items-center gap-3 border border-white/10 rounded-xl px-4">
                <Calendar size={18} className="text-gray-500" />
                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080b18] py-3 text-white outline-none"
                >
                  <option value="">Select your year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-red-400 text-sm text-center">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white font-semibold rounded-xl py-3 transition-colors"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="text-gray-400 text-sm text-center mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-purple-400 hover:text-purple-300 font-medium"
            >
              Sign In
            </Link>
          </p>

          <Link
            to="/"
            className="block text-center text-gray-500 hover:text-white text-sm mt-5"
          >
            ← Back to Home
          </Link>

        </div>
      </div>
    </main>
  );
}
