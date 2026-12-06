import {
  FiArrowUpRight,
  FiCompass,
  FiHeadphones,
  FiHeart,
  FiMusic,
  FiSearch,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const features = [
  {
    number: "01",
    title: "Find your next favorite",
    text: "Explore hand-picked playlists and search for the songs and artists that fit your mood.",
    icon: <FiCompass size={21} />,
  },
  {
    number: "02",
    title: "Settle into the sound",
    text: "Keep the music close with playback controls, queue, shuffle, repeat, and track seeking.",
    icon: <FiHeadphones size={21} />,
  },
  {
    number: "03",
    title: "Make it yours",
    text: "Save the songs you love and build a library that feels like your own.",
    icon: <FiHeart size={21} />,
  },
];

const About = () => (
  <div className="about-page relative isolate min-h-full overflow-hidden bg-zinc-950">
    <div className="about-page-glow" aria-hidden="true" />
    <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <section className="grid items-center gap-5 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-5 shadow-2xl shadow-black/30 sm:gap-8 sm:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
        <div className="relative z-10 py-3 sm:py-5">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-green-300">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_12px_#4ade80]" />
            About the experience
          </div>
          <h1 className="max-w-2xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl xl:text-6xl">
            A little more feeling, in every moment.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            A music space made for discovering new sounds, settling into your
            favorites, and making every listen feel like yours.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/search"
              className="inline-flex items-center gap-2 rounded-full bg-green-400 px-5 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-green-950/30 transition hover:-translate-y-0.5 hover:bg-green-300"
            >
              <FiSearch size={17} />
              Discover music
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:border-white/20 hover:bg-white/10"
            >
              Back to home <FiArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="about-visual relative mx-auto grid aspect-square w-full max-w-[390px] place-items-center" aria-hidden="true">
          <div className="about-orbit about-orbit-outer" />
          <div className="about-orbit about-orbit-inner" />
          <div className="about-record">
            <div className="about-record-groove">
              <FiMusic className="about-record-icon" size={35} />
            </div>
          </div>

          <div className="about-float-card about-float-card-top">
            <span className="about-float-icon"><FiHeadphones size={18} /></span>
            <span>
              <span className="about-card-eyebrow">YOUR LISTENING SPACE</span>
              <strong>Made for the moment</strong>
            </span>
          </div>

          <div className="about-float-card about-float-card-bottom">
            <span className="about-equalizer">
              <i /><i /><i /><i /><i />
            </span>
            <span>
              <span className="about-card-eyebrow">PRESS PLAY</span>
              <strong>Find your frequency</strong>
            </span>
            <span className="about-live-dot" />
          </div>
        </div>
      </section>

      <section className="mt-9 sm:mt-12">
        <div className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-400">Made to move with you</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Your music, your way.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-zinc-400">
            From the first search to the last song in your queue, the little
            details make listening feel effortless.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.number} className="about-feature-card group rounded-2xl border border-white/[0.07] bg-zinc-900/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-green-400/20 hover:bg-zinc-900 sm:p-6">
              <div className="mb-7 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-green-400/15 bg-green-400/10 text-green-300 transition group-hover:scale-105 group-hover:bg-green-400/15">
                  {feature.icon}
                </span>
                <span className="text-xs font-bold tracking-widest text-zinc-600">{feature.number}</span>
              </div>
              <h3 className="text-lg font-bold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta mt-8 flex flex-col gap-5 overflow-hidden rounded-2xl border border-green-400/15 px-5 py-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-300">The next song is yours</p>
          <h2 className="mt-2 text-xl font-black text-white sm:text-2xl">Ready to find your sound?</h2>
        </div>
        <Link
          to="/search"
          className="inline-flex w-fit flex-none items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition hover:scale-[1.03] hover:bg-green-100"
        >
          Start exploring <FiArrowUpRight size={17} />
        </Link>
      </section>
    </div>
  </div>
);

export default About;
