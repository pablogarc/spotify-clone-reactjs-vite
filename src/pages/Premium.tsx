import { FiCheck } from "react-icons/fi";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

const plans = [
  ["Ad-free music", "Listen without interruptions"],
  ["Offline listening", "Download music for later"],
  ["On-demand playback", "Play any song, anytime"],
  ["High-quality audio", "Hear every detail"],
];

const Premium = () => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const activatePremium = useAuthStore((state) => state.activatePremium);
  const navigate = useNavigate();

  const handleActivate = () => {
    if (!currentUser) {
      navigate("/signup");
      return;
    }
    activatePremium();
  };

  return (
    <div className="min-h-full bg-zinc-950 pb-12">
      <section className="bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-800 px-4 py-12 text-center sm:px-6 sm:py-16">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest">Spotify Premium</p>
        <h1 className="mx-auto max-w-3xl text-3xl font-black leading-tight sm:text-5xl">Feel the music, minus the limits</h1>
        <p className="mt-4 text-base text-white/80 sm:text-lg">Ad-free, offline, and on-demand listening.</p>
      </section>
      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-8 sm:gap-6 sm:px-6 sm:py-10 md:grid-cols-2">
        <div className="rounded-2xl border border-white/5 bg-zinc-900 p-5 sm:p-7">
          <p className="text-sm font-bold text-green-400">INDIVIDUAL</p>
          <h2 className="mt-2 text-3xl font-black">Premium Individual</h2>
          <p className="mt-2 text-zinc-400">1 account</p>
          <p className="mt-8 text-4xl font-black">$10.99 <span className="text-base font-normal text-zinc-400">/ month</span></p>
          <button onClick={handleActivate} className="mt-6 w-full rounded-full bg-green-500 py-3 font-bold text-black hover:bg-green-400">
            {currentUser?.isPremium ? "Premium active" : "Get Premium"}
          </button>
        </div>
        <div className="rounded-2xl border border-white/5 bg-zinc-900 p-5 sm:p-7">
          <h2 className="mb-6 text-2xl font-bold">Premium benefits</h2>
          <ul className="space-y-5">
            {plans.map(([title, description]) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-green-500 text-black"><FiCheck /></span>
                <div><p className="font-bold">{title}</p><p className="text-sm text-zinc-400">{description}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Premium;
