import { Play } from "./Player/Play";
import { Pause } from "./Player/Pause";
import { usePlayerStore } from "../store/playerStore";
import { allPlaylists, songs as allSongs } from "../lib/data";

interface CardPlayButtonProps {
  id: string;
  size?: string;
}

const CardPlayButton = ({ id, size = "small" }: CardPlayButtonProps) => {
  const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } =
    usePlayerStore((state) => state);

  const isCurrentPlaylist = currentMusic.playlist?.id === id;
  const isPlayingPlaylist = isPlaying && isCurrentPlaylist;

  const handleClick = () => {
    if (isCurrentPlaylist) {
      setIsPlaying(!isPlaying);
      return;
    }

    const playlist = allPlaylists.find((item) => item.id === id);
    if (!playlist) {
      console.error(`Cannot play playlist "${id}": playlist was not found.`);
      return;
    }

    const songs = allSongs.filter((song) => song.albumId === playlist.albumId);
    if (songs.length === 0) {
      console.error(`Cannot play playlist "${playlist.title}": it has no songs.`);
      return;
    }

    setCurrentMusic({ songs, playlist, song: songs[0] });
    setIsPlaying(true);
  };

  const iconClassName = size === "small" ? "w-4 h-4" : "w-5 h-5";

  return (
    <>
      <button
        aria-label={isPlayingPlaylist ? `Pause ${currentMusic.playlist?.title ?? "playlist"}` : "Play playlist"}
        onClick={handleClick}
        className="card-play-button rounded-full bg-green-500 p-3 text-black transition hover:scale-105 hover:bg-green-400"
      >
        {isPlayingPlaylist ? <Pause className={iconClassName} /> : <Play className={iconClassName} />}
      </button>
    </>
  );
};

export default CardPlayButton;
