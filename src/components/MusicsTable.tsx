import { IoTimeOutline } from "react-icons/io5";
import { Song } from "../lib/data";
import { usePlayerStore } from "../store/playerStore";
import { RiHeart3Fill, RiHeart3Line } from "react-icons/ri";
import { allPlaylists } from "../lib/data";

interface MusicsTableProps {
  songs: Song[];
}

const MusicsTable = ({ songs }: MusicsTableProps) => {
  const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic, likedSongIds, toggleLike } = usePlayerStore();
  const playSong = (song: Song) => {
    const playlist = allPlaylists.find((item) => item.albumId === song.albumId);
    const sameSong = currentMusic.song?.id === song.id && currentMusic.song.albumId === song.albumId;
    if (sameSong) setIsPlaying(!isPlaying);
    else {
      setCurrentMusic({ playlist, song, songs });
      setIsPlaying(true);
    }
  };
  return (
    <>
      <table className="w-full table-auto divide-y divide-gray-500/20 text-left">
        <thead className="">
          <tr className="text-zinc-400 text-sm">
            <th className="px-2 py-2 font-light sm:px-4">#</th>
            <th className="px-2 py-2 font-light sm:px-4">Title</th>
            <th className="hidden px-4 py-2 font-light sm:table-cell">Album</th>
            <th className="px-2 py-2 font-light sm:px-4">
              <IoTimeOutline size={24} />
            </th>
          </tr>
        </thead>

        <tbody>
          <tr className="h-[16px]"></tr>
          {songs.map((song, index) => (
            <tr
              key={`${song.albumId}-${song.id}`}
              className="song-row text-gray-300 text-sm font-light hover:bg-white/10"
              onDoubleClick={() => playSong(song)}
            >
              <td className="w-5 rounded-bl-lg rounded-tl-lg px-2 py-2 sm:px-4">
                {index + 1}
              </td>
              <td className="flex min-w-0 gap-2 px-2 py-2 sm:gap-3 sm:px-4">
                <picture className="">
                  <img
                    src={song?.image}
                    alt={song?.title}
                    className="h-10 w-10 flex-none rounded object-cover sm:h-11 sm:w-11"
                  />
                </picture>
                <div className="flex min-w-0 flex-col">
                  <h3 className="truncate text-sm font-normal text-white sm:text-base">
                    {song?.title}
                  </h3>
                  <span className="truncate">{song?.artists.join(", ")}</span>
                </div>
              </td>
              <td className="hidden px-4 py-2 sm:table-cell">{song.album}</td>
              <td className="rounded-br-lg rounded-tr-lg px-2 py-2 sm:px-4">
                <div className="flex items-center justify-end gap-4">
                  <button
                    aria-label={likedSongIds.includes(song.id) ? "Unlike" : "Like"}
                    className="song-like min-h-8 min-w-8 opacity-0 hover:!opacity-100"
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleLike(song.id);
                    }}
                  >
                    {likedSongIds.includes(song.id) ? <RiHeart3Fill className="text-green-500" /> : <RiHeart3Line />}
                  </button>
                  {song.duration}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default MusicsTable;
