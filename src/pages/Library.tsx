import { playlists } from "../lib/data";
import { Link } from "react-router-dom";
import { FiPlus } from "react-icons/fi";

const Library = () => (
  <div className="px-4 pb-10 pt-5 sm:px-6">
    <div className="mb-6 flex items-center justify-between gap-3">
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-400">Your collection</p>
        <h1 className="text-2xl font-black sm:text-3xl">Your Library</h1>
      </div>
      <button
        className="flex flex-none items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-bold text-black transition hover:scale-105 sm:px-4"
        onClick={() => alert("Create playlist: a new playlist can be added here.")}
      >
        <FiPlus /> Create
      </button>
    </div>
    <div className="mb-5 flex gap-2 overflow-x-auto">
      <span className="rounded-full bg-white px-3 py-1 text-sm text-black">Playlists</span>
      <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm">Artists</span>
      <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm">Albums</span>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
      {playlists.map((playlist) => (
        <Link key={playlist.id} to={`/playlist/${playlist.id}`} className="group min-w-0 rounded-xl border border-white/5 bg-zinc-800/60 p-3 transition hover:-translate-y-1 hover:border-white/10 hover:bg-zinc-800">
          <img src={playlist.cover} alt={`Cover of ${playlist.title}`} className="mb-3 aspect-square w-full rounded-lg object-cover transition group-hover:brightness-110" />
          <h3 className="truncate text-sm font-bold">{playlist.title}</h3>
          <p className="mt-1 truncate text-xs text-zinc-400">Playlist · {playlist.artists.join(", ")}</p>
        </Link>
      ))}
    </div>
  </div>
);

export default Library;
