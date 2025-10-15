import React from "react";
import { usePlayer } from "../state/PlayerContext";

export default function NowPlaying() {
  const { current, isPlaying, play, pause, progress } = usePlayer();

  return (
    <div>
      <h1 style={{marginTop:0}}>Now Playing</h1>
      {current ? (
        <div style={{display:"flex", gap:16, alignItems:"center"}}>
          <img src={current.cover} alt="" style={{width:160, height:160, borderRadius:8, objectFit:"cover"}} />
          <div>
            <h2 className="title">{current.title}</h2>
            <p className="subtitle">{current.artist}</p>
            <div style={{marginTop:12}}>
              {isPlaying ? (
                <button className="button" onClick={pause}>Pause</button>
              ) : (
                <button className="button" onClick={play}>Play</button>
              )}
            </div>
            <p className="small" style={{marginTop:8}}>Progress: {Math.floor(progress)}s / {current.duration}s</p>
          </div>
        </div>
      ) : <p className="small">No track playing. Click play on a song.</p>}
    </div>
  );
}
