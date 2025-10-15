import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Library from "./pages/Library";
import NowPlaying from "./pages/NowPlaying";
import PlayerBar from "./components/PlayerBar";

export default function App() {
  return (
    <>
      <div className="app">
        <aside className="sidebar">
          <h2 style={{marginTop:0}}>Tunea</h2>
          <nav>
            <ul style={{listStyle:"none", padding:0}}>
              <li><Link to="/">Home</Link></li>
              <li style={{marginTop:8}}><Link to="/library">Library</Link></li>
              <li style={{marginTop:8}}><Link to="/now">Now Playing</Link></li>
            </ul>
          </nav>

          <div style={{marginTop:20}}>
            <p className="small">Quick Tips</p>
            <ul className="small">
              <li>Uses Jamendo API (client id in .env)</li>
              <li>Howler for audio</li>
            </ul>
          </div>
        </aside>

        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/now" element={<NowPlaying />} />
          </Routes>
        </main>
      </div>

      <PlayerBar />
    </>
  );
}
