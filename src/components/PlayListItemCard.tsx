import { Link } from "react-router-dom";
import { Playlist } from "../lib/data";
import CardPlayButton from "./CardPlayButton";

interface SideMenuCardProps {
  playlist: Playlist;
}

const PlayListItemCard = ({ playlist }: SideMenuCardProps) => {
  const { id, cover, title, artists } = playlist;
  const artistsString = artists.join(", ");

  return (
    <>
      <article className="group relative">
        <div className="playlist-card-play absolute bottom-4 right-4 z-10 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <CardPlayButton id={id} />
        </div>

        <Link
          to={`/playlist/${id}`}
          className="playlist-item flex min-w-0 flex-col gap-2 overflow-hidden rounded-xl border border-white/5 bg-zinc-800/60 p-3 pb-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-white/10 hover:bg-zinc-800 hover:shadow-xl"
        >
          <picture className="aspect-square w-full flex-none overflow-hidden rounded-lg">
            <img
              src={cover}
              alt={`Cover of ${title} by ${artistsString}`}
              className="h-full w-full rounded-lg object-cover"
            />
          </picture>

          <div className="flex min-w-0 flex-auto flex-col px-1">
            <h4 className="truncate text-sm font-bold text-white">{title}</h4>

            <span className="mt-1 truncate text-xs text-gray-400">{artistsString}</span>
          </div>
        </Link>
      </article>
    </>
  );
};

export default PlayListItemCard;
