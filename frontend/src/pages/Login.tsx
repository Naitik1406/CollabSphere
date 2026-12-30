
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Globe, Mail, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email.trim(),
            password: formData.password,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store JWT token
      localStorage.setItem("token", data.token);

      // Store student details
      localStorage.setItem("user", JSON.stringify(data.user));

      // Navigate after successful login
      navigate("/");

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
            Welcome Back!
          </h1>

          <p className="text-gray-400 text-sm text-center mt-3 mb-8">
            Sign in to continue your collaboration journey.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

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
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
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
              {loading ? "Signing In..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="text-gray-400 text-sm text-center mt-7">
            Don't have an account?{" "}
            <Link to="/register" className="text-purple-400 hover:text-purple-300 font-medium">
              Create Account
            </Link>
          </p>

          <Link to="/" className="block text-center text-gray-500 hover:text-white text-sm mt-5">
            ← Back to Home
          </Link>

        </div>
      </div>
    </main>
  );
}
