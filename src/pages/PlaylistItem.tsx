import CardPlayButton from "../components/CardPlayButton";
import MusicsTable from "../components/MusicsTable";
import { allPlaylists, songs } from "../lib/data";
import { useParams } from "react-router-dom";

const PlaylistItem = () => {
  const { id } = useParams();
  const playlist = allPlaylists.find((playlist) => playlist.id === id);
  const playlistSongs = songs.filter(
    (song) => song.albumId === playlist?.albumId
  );

  return (
    <>
      <div
        id="playlist-container"
        className="relative flex flex-col h-full bg-zinc-900 overflow-x-hidden"
      >
        {/* Page Header */}

        <header className="mt-6 flex flex-col gap-5 px-4 sm:mt-12 sm:flex-row sm:gap-8 sm:px-6">
          <picture className="h-36 w-36 flex-none overflow-hidden rounded-lg shadow-xl sm:h-52 sm:w-52">
            <img
              src={playlist?.cover}
              alt={`Cover of ${playlist?.title}`}
              className="h-full w-full object-cover"
            />
          </picture>

          <div className="flex min-w-0 flex-col justify-between">
            <h2 className="flex flex-1 items-end text-sm font-bold uppercase tracking-wider text-white/60">Playlist</h2>
            <div>
              <h1 className="block break-words text-3xl font-black text-white sm:text-5xl">
                {playlist?.title}
                <span></span>
              </h1>
            </div>

            <div className="flex-1 flex items-end">
              <div className="text-sm font-normal text-gray-300">
                <div>
                  <span>{playlist?.artists.join(", ")}</span>
                </div>
                <p className="mt-1">
                  <span className="text-white">
                    {playlistSongs.length} songs
                  </span>
                  , 3 hr 50 min
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="px-4 pt-5 sm:px-6 sm:pt-6">
          <CardPlayButton id={`${id}`} size="large" />
        </div>

        <div className="relative z-10 px-6 pt-10"></div>

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/80 -z-[1]"></div>

        <section className="px-2 pb-8 sm:p-6">
          <MusicsTable songs={playlistSongs} />
        </section>
      </div>
    </>
  );
};

export default PlaylistItem;
