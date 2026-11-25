"use client";

// A video that plays by itself on a loop, muted, with a sound button in the
// corner. Styles come from the section (videoBox, video, soundButton).
import { useEffect, useRef, useState } from "react";
import LoadingCover from "../LoadingCover.jsx";

export default function SoundVideo({ src, poster, label, styles }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (videoRef.current.readyState >= 2) setReady(true);
  }, []);

  function toggleSound() {
    videoRef.current.muted = !muted;
    setMuted(!muted);
  }

  return (
    <div className={styles.videoBox}>
      {/* muted and playsInline, or a phone won't start it by itself */}
      <video
        ref={videoRef}
        className={styles.video}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        onLoadedData={() => setReady(true)}
        aria-label={label}
      />
      {!ready && <LoadingCover />}
      <button
        type="button"
        className={styles.soundButton}
        onClick={toggleSound}
        aria-label={muted ? "Turn the sound on" : "Turn the sound off"}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5 6 9H2v6h4l5 4V5z" />
          {muted ? (
            <>
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </>
          ) : (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
