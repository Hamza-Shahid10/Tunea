import React from "react";
import { FaPlay, FaPause, FaForward, FaBackward } from "react-icons/fa";
import { usePlayer } from "../state/PlayerContext";

export default function PlayerBar() {
  const { current, isPlaying, play, pause, next, prev, progress, seek } = usePlayer();

  const duration = current?.duration || 0;
  const pct = duration ? Math.min(100, Math.round((progress / duration) * 100)) : 0;

  return (
    <div className="player-bar">
      {current ? (
        <>
          <img src={current.cover} alt="" style={{width:56, height:56, borderRadius:8, objectFit:"cover"}} />
          <div style={{flex:1}}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
              <div>
                <div className="title" style={{fontSize:14}}>{current.title}</div>
                <div className="subtitle" style={{fontSize:12}}>{current.artist}</div>
              </div>
              <div className="small">{Math.floor(progress)} / {duration}s</div>
            </div>

            <div className="controls" style={{marginTop:8}}>
              <div style={{display:"flex", gap:8, alignItems:"center"}}>
                <button className="button" onClick={prev}><FaBackward /></button>
                {isPlaying ? <button className="button" onClick={pause}><FaPause /></button> : <button className="button" onClick={play}><FaPlay /></button>}
                <button className="button" onClick={next}><FaForward /></button>
              </div>

              <div className="progress" style={{marginLeft:12}}>
                <input
                  type="range"
                  min="0"
                  max={duration}
                  value={progress}
                  onChange={(e) => seek(Number(e.target.value))}
                  style={{width:"100%"}}
                />
                <div style={{height:6, background:"#051224", borderRadius:4, marginTop:6}}>
                  <div style={{width:`${pct}%`, height:6, background:"linear-gradient(90deg,#6ee7b7,#34d399)", borderRadius:4}} />
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div style={{display:"flex", alignItems:"center", gap:12, width:"100%"}}>
          <div style={{flex:1}}>
            <p className="small">No track selected. Browse Discover to play songs.</p>
          </div>
        </div>
      )}
    </div>
  );
}
