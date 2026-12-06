import SideMenuItem from "./SideMenuItem";
import SideMenuCard from "./SideMenuCard";
import { playlists } from "../lib/data";
import { FaSpotify } from "react-icons/fa";
import { FiInfo, FiPlus, FiStar } from "react-icons/fi";
import { RiHeart3Fill } from "react-icons/ri";
import { Link } from "react-router-dom";

const AsideMenu = () => {
  return (
    <>
      <nav className="flex flex-1 flex-col gap-2">
        <div className="rounded-2xl border border-white/5 bg-zinc-900 p-3">
          <Link to="/" className="mb-3 flex items-center gap-2 px-3 py-2 text-white">
            <FaSpotify className="text-green-500" size={28} />
            <span className="text-lg font-black tracking-tight">Spotify</span>
          </Link>
          <ul>
            <SideMenuItem href="/" text="Home" />
            <SideMenuItem href="/search" text="Search" />
          </ul>
        </div>

        <div className="flex-1 rounded-2xl border border-white/5 bg-zinc-900 p-2">
          <div className="flex items-center justify-between pb-2">
            <ul className="min-w-0 flex-1">
              <SideMenuItem href="/library" text="Library" />
            </ul>
            <button
              aria-label="Create playlist"
              className="grid h-9 w-9 flex-none place-items-center rounded-full text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
              onClick={() => window.location.assign("/library")}
            >
              <FiPlus size={18} />
            </button>
          </div>
          <ul className="space-y-1">
            <li>
              <Link to="/liked" className="flex items-center gap-3 rounded-md p-2 hover:bg-zinc-800">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-gradient-to-br from-purple-700 to-blue-300">
                  <RiHeart3Fill size={20} />
                </span>
                <div>
                  <p className="text-sm">Liked Songs</p>
                  <p className="text-xs text-zinc-400">Playlist</p>
                </div>
              </Link>
            </li>

            {playlists.map((playlist) => (
              <SideMenuCard key={playlist?.id} playlist={playlist} />
            ))}
            <li className="mt-3 border-t border-zinc-800 pt-2">
              <Link to="/premium" className="flex items-center gap-4 rounded-md px-5 py-3 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-white">
                <FiStar size={20} /> Premium
              </Link>
              <Link to="/about" className="flex items-center gap-4 rounded-md px-5 py-3 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-white">
                <FiInfo size={20} /> About
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default AsideMenu;
