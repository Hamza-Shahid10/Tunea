import React, { useEffect, useState } from "react";
import { fetchJamendoTracks } from "../api/jamendo";
import SongCard from "../components/SongCard";
import { usePlayer } from "../state/PlayerContext";

export default function Home() {
    const [tracks, setTracks] = useState([]);
    const [loading, setLoading] = useState(true);
    const player = usePlayer();

    useEffect(() => {
        const fetchTracks = async () => {
            try {
                setLoading(true);
                const res = await fetchJamendoTracks(); // <-- wait for data
                setTracks(res);
            } catch (err) {
                console.error("Error fetching tracks:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchTracks();
    }, []);


    return (
        <div>
            <h1 style={{ marginTop: 0 }}>Discover</h1>
            {loading ? <p className="small">Loading tracks...</p> : <p className="small">tracks now found</p>}
            <div className="grid" style={{ marginTop: 14 }}>
                {tracks?.map((t) => (
                    <SongCard
                        key={t.id}
                        track={t}
                        onPlay={() => player.playTrackNow(t, tracks)}
                    />
                ))}
            </div>
        </div>
    );
}
