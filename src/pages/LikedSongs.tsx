import MusicsTable from "../components/MusicsTable";
import { songs } from "../lib/data";
import { usePlayerStore } from "../store/playerStore";
import { RiHeart3Fill } from "react-icons/ri";

const LikedSongs = () => {
  const likedSongIds = usePlayerStore((state) => state.likedSongIds);
  const liked = songs.filter((song, index, list) =>
    likedSongIds.includes(song.id) &&
    list.findIndex((item) => item.id === song.id && item.albumId === song.albumId) === index
  );

  return (
    <div className="pb-10">
      <header className="mb-6 flex items-center gap-4 bg-gradient-to-b from-purple-800/80 to-transparent px-4 pb-6 pt-8 sm:items-end sm:gap-6 sm:px-6 sm:pt-10">
        <div className="grid h-28 w-28 flex-none place-items-center rounded-lg bg-gradient-to-br from-indigo-700 to-purple-300 shadow-xl sm:h-52 sm:w-52">
          <RiHeart3Fill className="h-10 w-10 sm:h-16 sm:w-16" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-white/70 sm:text-sm">Playlist</p>
          <h1 className="break-words text-3xl font-black sm:text-5xl">Liked Songs</h1>
          <p className="mt-2 text-sm text-zinc-200 sm:mt-4">{liked.length} songs</p>
        </div>
      </header>
      <section className="px-2 sm:px-6">
        {liked.length ? <MusicsTable songs={liked} /> : <p className="text-zinc-400">Songs you like will appear here.</p>}
      </section>
    </div>
  );
};

export default LikedSongs;
