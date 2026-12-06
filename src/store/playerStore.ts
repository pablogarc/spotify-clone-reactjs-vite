import { create } from "zustand";
import { persist } from "zustand/middleware";
import { colors } from "../lib/colors";
import { Song } from "../lib/data";

interface UsePlayerStoreState {
  isPlaying: boolean;
  currentMusic: {
    playlist?: {
      id: string;
      albumId: number;
      title: string;
      color: (typeof colors)[keyof typeof colors];
      cover: string;
      artists: string[];
    } | null;
    song?: Song | null;
    songs: Song[];
  };
  volume: number;
  likedSongIds: number[];
  shuffle: boolean;
  repeat: "off" | "one";
  setVolume: (by: number) => void;
  setIsPlaying: (by: boolean) => void;
  setCurrentMusic: (by: UsePlayerStoreState['currentMusic']) => void;
  toggleLike: (songId: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
}

export const usePlayerStore = create<UsePlayerStoreState>()(
  persist(
    (set) => ({
      isPlaying: false,
      currentMusic: { playlist: null, song: null, songs: [] },
      volume: 1,
      likedSongIds: [],
      shuffle: false,
      repeat: "off",
      setVolume: (volume: number) => set({ volume }),
      setIsPlaying: (isPlaying: boolean) => set({ isPlaying }),
      setCurrentMusic: (currentMusic: UsePlayerStoreState['currentMusic']) => set({ currentMusic }),
      toggleLike: (songId: number) =>
        set((state) => ({
          likedSongIds: state.likedSongIds.includes(songId)
            ? state.likedSongIds.filter((id) => id !== songId)
            : [...state.likedSongIds, songId],
        })),
      toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),
      toggleRepeat: () =>
        set((state) => ({ repeat: state.repeat === "off" ? "one" : "off" })),
    }),
    {
      name: "spotify-clone-player",
      partialize: (state) => ({
        volume: state.volume,
        likedSongIds: state.likedSongIds,
        shuffle: state.shuffle,
        repeat: state.repeat,
      }),
    }
  )
);
