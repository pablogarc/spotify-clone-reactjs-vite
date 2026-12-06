import { useState } from "react";
import { playlists, songs } from "../lib/data";
import SearchItemCard from "../components/Search/SearchItemCard";
import MusicsTable from "../components/MusicsTable";
import { FiSearch } from "react-icons/fi";

const Search = () => {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const matchedSongs = normalizedQuery
    ? songs.filter((song) =>
        `${song.title} ${song.artists.join(" ")} ${song.album}`
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : [];
  return (
    <>
      <div className="relative min-h-full bg-zinc-900 transition-all duration-1000">
        <div className="sticky top-16 z-20 px-4 pb-3 sm:px-6">
          <label className="relative block w-full max-w-xl">
            <span className="sr-only">Search songs, artists, and albums</span>
            <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="What do you want to listen to?"
              className="w-full rounded-full border border-white/10 bg-zinc-800/90 py-3 pl-11 pr-5 text-sm text-white shadow-xl outline-none transition placeholder:text-zinc-400 focus:border-green-400/70 focus:ring-2 focus:ring-green-400/20"
            />
          </label>
        </div>
        <div className="relative z-10 px-4 pb-8 pt-4 sm:px-6">
          {normalizedQuery ? (
            <>
              <h1 className="mb-4 text-2xl font-bold">Search results</h1>
              {matchedSongs.length ? <MusicsTable songs={matchedSongs} /> : <p className="text-zinc-400">No matches found for "{query}"</p>}
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold">Browse all</h1>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
                {playlists.map((playlist) => (
                  <SearchItemCard key={playlist.id} playlist={playlist} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/80" />
      </div>
    </>
  );
};

export default Search;
