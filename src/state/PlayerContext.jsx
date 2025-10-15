import React, { createContext, useContext, useState, useRef, useEffect } from "react";
import { Howl } from "howler";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [queue, setQueue] = useState([]); // array of track objects
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const soundRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const progressIntervalRef = useRef(null);

  const current = queue[currentIndex] || null;

  // load track whenever current changes
  useEffect(() => {
    if (!current) {
      if (soundRef.current) {
        soundRef.current.unload();
        soundRef.current = null;
      }
      setIsPlaying(false);
      setProgress(0);
      return;
    }

    // unload previous
    if (soundRef.current) soundRef.current.unload();

    // create Howl
    const s = new Howl({
      src: [current.audio || current.src || current.stream],
      html5: true,
      onend: () => {
        next();
      }
    });
    soundRef.current = s;
    setProgress(0);
    // autoplay when loaded & if was previously playing
    s.once("load", () => {
      // no auto play by default; controlled by play()
    });

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
        soundRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, queue]);

  // progress polling
  useEffect(() => {
    if (isPlaying && soundRef.current) {
      progressIntervalRef.current = setInterval(() => {
        try {
          const s = soundRef.current;
          if (s && s.playing()) {
            const pos = s.seek() || 0;
            setProgress(pos);
          }
        } catch (e) {}
      }, 500);
    } else {
      clearInterval(progressIntervalRef.current);
    }
    return () => clearInterval(progressIntervalRef.current);
  }, [isPlaying]);

  const play = async () => {
    const s = soundRef.current;
    if (!s) return;
    try {
      s.play();
      setIsPlaying(true);
    } catch (e) {
      console.warn("play fail", e);
      setIsPlaying(false);
    }
  };

  const pause = () => {
    const s = soundRef.current;
    if (!s) return;
    s.pause();
    setIsPlaying(false);
  };

  const seek = (sec) => {
    const s = soundRef.current;
    if (!s) return;
    s.seek(sec);
    setProgress(sec);
  };

  const next = () => {
    if (currentIndex < queue.length - 1) setCurrentIndex((i) => i + 1);
    else {
      // loop to start
      setCurrentIndex(0);
      pause();
    }
  };

  const prev = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
    else {
      seek(0);
    }
  };

  const playTrackNow = (track, list = null) => {
    if (list) {
      setQueue(list);
      const idx = list.findIndex((t) => t.id === track.id);
      setTimeout(() => setCurrentIndex(idx >= 0 ? idx : 0), 50);
    } else {
      // insert into queue and play at end
      setQueue((q) => [...q, track]);
      setCurrentIndex((q) => q.length); // play last
    }
    setTimeout(() => play(), 200);
  };

  const value = {
    queue,
    current,
    currentIndex,
    isPlaying,
    progress,
    setQueue,
    setCurrentIndex,
    play,
    pause,
    seek,
    next,
    prev,
    playTrackNow
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be inside PlayerProvider");
  return ctx;
}
