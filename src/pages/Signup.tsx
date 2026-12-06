import { FormEvent, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const signup = useAuthStore((state) => state.signup);
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!name.trim()) return setError("Enter a profile name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    const signupError = signup(name, email, password);
    if (signupError) setError(signupError);
    else navigate("/");
  };

  return (
    <div className="mx-auto min-h-full max-w-lg px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="mb-2 text-center text-3xl font-black sm:text-4xl">Sign up for free</h1>
      <p className="mb-8 text-center text-zinc-400">Create your Spotify profile</p>
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <div className="rounded-md border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>}
        <label className="block">
          <span className="mb-2 block text-sm font-bold">Profile name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="What should we call you?" className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400/20" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold">Email address</span>
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@domain.com" className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400/20" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold">Create a password</span>
          <div className="relative">
            <input type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 pr-12 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400/20" />
            <button type="button" aria-label="Toggle password" className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400" onClick={() => setShowPassword((shown) => !shown)}>
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </label>
        <button type="submit" className="w-full rounded-full bg-green-500 py-3 font-bold text-black transition hover:scale-[1.02] hover:bg-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-300">Sign up</button>
      </form>
      <p className="mt-8 border-t border-zinc-700 pt-6 text-center text-zinc-300">
        Already have an account? <Link to="/login" className="font-bold text-white underline">Log in</Link>
      </p>
    </div>
  );
};

export default Signup;
