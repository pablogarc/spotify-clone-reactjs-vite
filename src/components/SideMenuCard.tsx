import { useState } from "react";
import { FiMusic } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Playlist } from "../lib/data";

interface SideMenuCardProps {
  playlist: Playlist;
}

const SideMenuCard = ({ playlist }: SideMenuCardProps) => {
  const { id, cover, title, artists, color } = playlist;
  const artistsString = artists.join(", ");
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <li>
      <Link
        to={`/playlist/${id}`}
        className="group flex min-w-0 items-center gap-3 rounded-xl border border-transparent px-2 py-2 transition hover:border-white/5 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-400"
      >
        <picture className="relative h-12 w-12 flex-none overflow-hidden rounded-lg shadow-md">
          {coverFailed ? (
            <span
              aria-hidden="true"
              className="grid h-full w-full place-items-center text-white/90"
              style={{ background: `linear-gradient(145deg, ${color.dark}, ${color.accent})` }}
            >
              <FiMusic size={21} />
            </span>
          ) : (
            <img
              src={cover}
              alt=""
              onError={() => setCoverFailed(true)}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
            />
          )}
        </picture>

        <div className="flex min-w-0 flex-auto flex-col">
          <h4 className="truncate text-sm font-medium text-zinc-100">{title}</h4>
          <span className="mt-0.5 truncate text-xs text-zinc-400">{artistsString}</span>
        </div>
      </Link>
    </li>
  );
};

export default SideMenuCard;
