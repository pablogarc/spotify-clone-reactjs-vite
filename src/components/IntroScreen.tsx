import { useEffect, useState } from "react";
import { FaSpotify } from "react-icons/fa";

const IntroScreen = () => {
  const [isVisible, setIsVisible] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const exitTimer = window.setTimeout(() => setIsExiting(true), 2450);
    const hideTimer = window.setTimeout(() => setIsVisible(false), 3000);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className={`intro-screen${isExiting ? " is-exiting" : ""}`}
      role="status"
      aria-label="Loading your listening space"
    >
      <div className="intro-screen-glow" aria-hidden="true" />
      <div className="intro-screen-content">
        <div className="intro-screen-brand">
          <FaSpotify className="intro-screen-logo" aria-hidden="true" />
          <span>Spotify</span>
        </div>
        <p className="intro-screen-tagline">Every moment has a soundtrack.</p>
        <div className="intro-screen-equalizer" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((bar) => (
            <span key={bar} style={{ animationDelay: `${bar * 90}ms` }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntroScreen;
