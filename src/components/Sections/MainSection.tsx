import { playlists } from "../../lib/data";
import Greeting from "../Greeting";
import PlayListItemCard from "../PlayListItemCard";
import CardPlayButton from "../CardPlayButton";
import { FiArrowUpRight, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const MainSection = () => {
  const featuredPlaylist = playlists[0];

  return (
    <>
      <div
        id="playlist-container"
        className="relative min-h-full bg-gradient-to-b from-emerald-950 via-zinc-900 to-zinc-950 transition-all duration-1000"
      >
        <div className="relative z-10 px-4 pb-8 pt-6 sm:px-6 sm:pt-8">
          <Greeting />

          <section className="home-hero group relative mt-7 flex min-h-[260px] items-end overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-5 shadow-2xl sm:min-h-[320px] sm:p-8 lg:min-h-[350px]">
            <img
              src={featuredPlaylist.cover}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-65 transition duration-700 group-hover:scale-105 group-hover:opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/15" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-emerald-200 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_12px_#4ade80]" />
                Featured playlist
              </span>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Find your frequency.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/75 sm:text-base">
                Ease into the moment with {featuredPlaylist.title}, featuring {featuredPlaylist.artists.join(", ")}.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <CardPlayButton id={featuredPlaylist.id} size="large" />
                <Link
                  to={`/playlist/${featuredPlaylist.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/15"
                >
                  Explore playlist <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </section>

          <div className="mb-4 mt-9 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-400">Made for your mood</p>
              <h2 className="mt-1 text-xl font-black sm:text-2xl">Pick your next vibe</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
            {playlists.map((playlist) => (
              <PlayListItemCard key={playlist?.id} playlist={playlist} />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between">
            <h2 className="text-xl font-bold sm:text-2xl">Made for you</h2>
            <button className="flex items-center gap-1 text-sm font-bold text-zinc-400 transition hover:text-white">
              Show all <FiChevronRight />
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
            {playlists.slice().reverse().map((playlist) => (
              <PlayListItemCard key={`${playlist.id}-made`} playlist={{ ...playlist, id: `${playlist.id}_more` }} />
            ))}
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/80" />
      </div>
    </>
  );
};

export default MainSection;
