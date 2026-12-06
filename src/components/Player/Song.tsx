import { useEffect, useState, type RefObject } from "react";
import { Slider } from "../Slider";

interface CurrentSongProps {
  image: string;
  title: string;
  artists: string[];
}

interface SongControlProps {
  audio: RefObject<HTMLAudioElement>;
}

export const CurrentSong = ({ image, title, artists }: CurrentSongProps) => {
  return (
    <div className="relative flex min-w-0 items-center gap-3 overflow-hidden">
      <picture className="h-16 w-16 flex-none overflow-hidden rounded-md bg-zinc-800 shadow-lg">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </picture>

      <div className="flex min-w-0 flex-col">
        <h3 className="block truncate text-sm font-semibold">{title}</h3>
        <span className="truncate text-xs opacity-80">{artists.join(", ")}</span>
      </div>
    </div>
  );
};

export const SongControl = ({ audio }: SongControlProps) => {
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const audioElement = audio.current;
    if (!audioElement) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audioElement.currentTime);
    };

    audioElement.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      audioElement.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [audio]);

  const formatTime = (time: number) => {
    if (time == null) return `0:00`;

    const seconds = Math.floor(time % 60);
    const minutes = Math.floor(time / 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const duration = audio?.current?.duration ?? 0;

  return (
    <div className="player-progress flex w-full gap-x-3 pt-2 text-xs">
      <span className="opacity-50 w-12 text-right">
        {formatTime(currentTime)}
      </span>

      <Slider
        value={[currentTime]}
        max={audio?.current?.duration ?? 0}
        min={0}
        className="player-progress-slider"
        onValueChange={(value) => {
          const [newCurrentTime] = value;
          if (audio.current) {
            audio.current.currentTime = newCurrentTime;
          }
        }}
      />

      <span className="opacity-50 w-12">
        {duration ? formatTime(duration) : "0:00"}
      </span>
    </div>
  );
};
