import React from "react";
import { usePlayer } from "../state/PlayerContext";
import SongCard from "../components/SongCard";

export default function Library() {
  const { queue, playTrackNow } = usePlayer();

  return (
    <div>
      <h1 style={{marginTop:0}}>Library</h1>
      {queue.length === 0 ? <p className="small">Your queue is empty. Play songs to save them here.</p> : null}
      <div className="grid" style={{marginTop:14}}>
        {queue.map((t) => (
          <SongCard key={t.id} track={t} onPlay={() => playTrackNow(t, queue)} />
        ))}
      </div>
    </div>
  );
}
