import React from "react";
import { FaPlay } from "react-icons/fa";

export default function SongCard({ track, onPlay }) {
  return (
    <div className="card" onClick={onPlay}>
      <img src={track.cover || `https://picsum.photos/200?random=${track.id}`} alt={track.title} />
      <div style={{flex:1}}>
        <div className="title" style={{fontSize:14}}>{track.title}</div>
        <div className="subtitle" style={{fontSize:12}}>{track.artist}</div>
      </div>
      <div>
        <button className="button" title="Play"><FaPlay /></button>
      </div>
    </div>
  );
}
