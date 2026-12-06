import { useCallback, useEffect, useRef, useState } from "react";
import { usePlayerStore } from "../../store/playerStore";
import { Play } from "../Player/Play";
import { Pause } from "../Player/Pause";
import { VolumeControl } from "../Player/Volume";
import { CurrentSong, SongControl } from "../Player/Song";
import { FiMusic, FiShuffle, FiSkipBack, FiSkipForward, FiRepeat } from "react-icons/fi";
import { RiHeart3Fill, RiHeart3Line } from "react-icons/ri";
import { HiOutlineQueueList } from "react-icons/hi2";
import { FiMaximize2 } from "react-icons/fi";
import { allPlaylists } from "../../lib/data";

const Player = () => {
  const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic, volume, shuffle, repeat, likedSongIds, toggleLike, toggleShuffle, toggleRepeat } = usePlayerStore(
    (state) => state
  );
  const currentSong = currentMusic.song;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [showQueue, setShowQueue] = useState(false);
  const [playbackError, setPlaybackError] = useState("");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
  }, [volume]);

  const startPlayback = useCallback((audio: HTMLAudioElement) => {
    setPlaybackError("");
    void audio.play().catch((error: unknown) => {
      audio.pause();
      setIsPlaying(false);
      setPlaybackError("Could not play this track. Please try another song.");
      console.error("Audio playback failed.", error);
    });
  }, [setIsPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentSong) {
      audio.pause();
      audio.removeAttribute("src");
      setPlaybackError("");
      return;
    }

    const src = `/music/${currentSong.albumId}/0${currentSong.id}.mp3`;
    if (audio.getAttribute("src") !== src) {
      setPlaybackError("");
      audio.src = src;
      audio.load();
    }

    if (isPlaying) startPlayback(audio);
    else audio.pause();
  }, [currentSong, isPlaying, startPlayback]);

  const playRelativeSong = useCallback((direction: number) => {
    const songs = currentMusic.songs;
    if (!songs.length || !currentMusic.song) return;
    let index = songs.findIndex((song) => song.id === currentMusic.song?.id && song.albumId === currentMusic.song?.albumId);
    if (shuffle) index = Math.floor(Math.random() * songs.length);
    else index = (index + direction + songs.length) % songs.length;
    const song = songs[index];
    const playlist = allPlaylists.find((item) => item.albumId === song.albumId);
    setCurrentMusic({ ...currentMusic, playlist, song, songs });
  }, [currentMusic, setCurrentMusic, shuffle]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (repeat === "one") {
        audio.currentTime = 0;
        startPlayback(audio);
        return;
      }
      playRelativeSong(shuffle ? 0 : 1);
    };
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [repeat, shuffle, playRelativeSong, startPlayback]);

  const handleClick = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      <div className="player-layout flex flex-row justify-between w-full px-1 z-50">
        <div className="player-track w-[220px]">
          {currentMusic?.song && (
            <div className="flex items-center gap-3">
              <CurrentSong {...currentMusic.song} />
              <button
                aria-label="Like current song"
                className="text-zinc-400 hover:text-white"
                onClick={() => toggleLike(currentMusic.song!.id)}
              >
                {likedSongIds.includes(currentMusic.song.id) ? <RiHeart3Fill className="text-green-500" /> : <RiHeart3Line />}
              </button>
            </div>
          )}
          {!currentMusic?.song && (
            <div className="player-empty-track flex min-w-0 items-center gap-3">
              <div className="player-empty-art grid flex-none place-items-center rounded-lg">
                <FiMusic size={22} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-200">Nothing playing</p>
                <p className="truncate text-xs text-zinc-500">Choose a track to begin</p>
              </div>
            </div>
          )}
        </div>

        <div className="player-center grid place-content-center gap-4 flex-1">
          <div className="flex justify-center flex-col items-center">
            <div className="player-buttons flex items-center gap-4">
              <button aria-label="Shuffle" disabled={!currentMusic.song} className={`player-control ${shuffle ? "text-green-500" : ""}`} onClick={toggleShuffle}>
                <FiShuffle size={17} />
              </button>
              <button aria-label="Previous" disabled={!currentMusic.song} className="player-control" onClick={() => playRelativeSong(-1)}><FiSkipBack size={19} /></button>
              <button
                aria-label={isPlaying ? "Pause" : "Play"}
                disabled={!currentMusic.song}
                className="player-play-button grid h-10 w-10 place-items-center rounded-full bg-white text-black shadow-lg shadow-black/30 transition hover:scale-105 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-500 disabled:shadow-none"
                onClick={handleClick}
              >
                {isPlaying ? <Pause /> : <Play />}
              </button>
              <button aria-label="Next" disabled={!currentMusic.song} className="player-control" onClick={() => playRelativeSong(1)}><FiSkipForward size={19} /></button>
              <button aria-label="Repeat" disabled={!currentMusic.song} className={`player-control ${repeat === "one" ? "text-green-500" : ""}`} onClick={toggleRepeat}>
                <FiRepeat size={17} />
              </button>
            </div>
            {currentMusic.song ? (
              <SongControl audio={audioRef} />
            ) : (
              <p className="player-empty-hint">Your next favorite is one play away</p>
            )}
            {playbackError && (
              <p className="player-playback-error" role="alert">
                {playbackError}
              </p>
            )}
            <audio ref={audioRef} preload="auto" />
          </div>
        </div>

        <div className="player-actions relative flex items-center gap-3 px-3">
          <button
            aria-label="Queue"
            className={`player-control ${showQueue ? "text-green-500" : ""}`}
            onClick={() => setShowQueue((visible) => !visible)}
          >
            <HiOutlineQueueList size={18} />
          </button>
          <VolumeControl />
          <button
            aria-label="Full screen"
            className="player-control"
            onClick={() => document.documentElement.requestFullscreen?.()}
          >
            <FiMaximize2 size={16} />
          </button>

          {showQueue && (
            <div className="absolute bottom-20 right-0 z-50 w-80 rounded-lg border border-zinc-700 bg-zinc-900 p-4 shadow-2xl">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-bold">Queue</h3>
                <button className="text-zinc-400 hover:text-white" onClick={() => setShowQueue(false)}>×</button>
              </div>
              {currentMusic.songs.slice(0, 8).map((song) => (
                <button
                  key={`${song.albumId}-${song.id}`}
                  className={`flex w-full items-center gap-3 rounded px-2 py-2 text-left hover:bg-zinc-800 ${
                    currentMusic.song?.id === song.id && currentMusic.song.albumId === song.albumId ? "text-green-500" : "text-zinc-200"
                  }`}
                  onClick={() => setCurrentMusic({ ...currentMusic, song })}
                >
                  <img src={song.image} alt="" className="h-10 w-10 rounded" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm">{song.title}</span>
                    <span className="block truncate text-xs text-zinc-400">{song.artists.join(", ")}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Player;
