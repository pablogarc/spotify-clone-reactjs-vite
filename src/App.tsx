import "./App.css";
import MainSection from "./components/Sections/MainSection";
import AsideMenu from "./components/AsideMenu";
import PlaylistItem from "./pages/PlaylistItem";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import Player from "./components/Sections/Player";
import Search from "./pages/Search";
import Library from "./pages/Library";
import LikedSongs from "./pages/LikedSongs";
import {
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiHome,
  FiLogOut,
  FiSearch,
  FiUser,
} from "react-icons/fi";
import { useState } from "react";
import { useAuthStore } from "./store/authStore";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Premium from "./pages/Premium";
import About from "./pages/About";
import IntroScreen from "./components/IntroScreen";

function App() {
  const navigate = useNavigate();
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const currentUser = useAuthStore((state) => state.currentUser);
  const logout = useAuthStore((state) => state.logout);

  return (
    <div id="app" className="relative h-screen p-2 gap-2">
      <aside className="[grid-area:aside] flex-col flex overflow-y-auto">
        <AsideMenu />
      </aside>

      <main className="[grid-area:main] overflow-x-hidden overflow-y-auto rounded-lg bg-zinc-900">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/5 bg-zinc-900/80 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex gap-2">
            <button aria-label="Go back" className="topbar-button" onClick={() => navigate(-1)}>
              <FiChevronLeft size={22} />
            </button>
            <button aria-label="Go forward" className="topbar-button" onClick={() => navigate(1)}>
              <FiChevronRight size={22} />
            </button>
          </div>
          {currentUser ? (
            <div className="relative">
              <button
                className="flex h-9 items-center gap-2 rounded-full bg-black/60 px-2 pr-3 text-sm font-bold hover:bg-zinc-800"
                onClick={() => setAccountMenuOpen((open) => !open)}
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-zinc-700"><FiUser size={14} /></span>
                <span className="max-w-[7rem] truncate">{currentUser.name}</span>
              </button>
              {accountMenuOpen && (
                <div className="absolute right-0 top-11 w-52 rounded-md border border-zinc-700 bg-zinc-800 p-2 shadow-xl">
                  <Link to="/premium" className="block rounded px-3 py-2 text-sm hover:bg-zinc-700" onClick={() => setAccountMenuOpen(false)}>
                    {currentUser.isPremium ? "Premium active" : "Explore Premium"}
                  </Link>
                  <Link to="/about" className="block rounded px-3 py-2 text-sm hover:bg-zinc-700" onClick={() => setAccountMenuOpen(false)}>
                    About
                  </Link>
                  <button
                    className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm hover:bg-zinc-700"
                    onClick={() => {
                      logout();
                      setAccountMenuOpen(false);
                      navigate("/");
                    }}
                  >
                    <FiLogOut /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="header-auth-actions flex items-center gap-2 sm:gap-3">
              <Link to="/signup" className="header-signup-link rounded-full px-4 py-2.5 text-sm font-bold text-zinc-300 transition sm:px-5">
                Sign up
              </Link>
              <Link to="/login" className="header-login-link rounded-full px-5 py-2.5 text-sm font-bold text-black transition sm:px-6">
                Log in
              </Link>
            </div>
          )}
        </header>
        <Routes>
          <Route path="/" element={<MainSection />} />
          <Route path="/playlist/:id" element={<PlaylistItem />} />
          <Route path="/search" element={<Search />} />
          <Route path="/library" element={<Library />} />
          <Route path="/liked" element={<LikedSongs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <nav className="mobile-nav [grid-area:mobile-nav]" aria-label="Primary navigation">
        <NavLink to="/" end className={({ isActive }) => `mobile-nav-link${isActive ? " is-active" : ""}`}>
          <FiHome size={20} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => `mobile-nav-link${isActive ? " is-active" : ""}`}>
          <FiSearch size={20} />
          <span>Search</span>
        </NavLink>
        <NavLink to="/library" className={({ isActive }) => `mobile-nav-link${isActive ? " is-active" : ""}`}>
          <FiBookOpen size={20} />
          <span>Library</span>
        </NavLink>
        <NavLink to="/liked" className={({ isActive }) => `mobile-nav-link${isActive ? " is-active" : ""}`}>
          <FiHeart size={20} />
          <span>Liked</span>
        </NavLink>
      </nav>

      <footer className="[grid-area:player] player-footer">
        <Player />
      </footer>
      <IntroScreen />
    </div>
  );
}

export default App;
