export async function fetchJamendoTracks(limit = import.meta.env.VITE_JAMENDO_LIMIT || 30) {
  const cid = import.meta.env.VITE_JAMENDO_CLIENT_ID;
  if (!cid) throw new Error("VITE_JAMENDO_CLIENT_ID not set in .env");

  const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${cid}&format=json&limit=${limit}&order=popularity_total&include=musicinfo+albums&audioformat=mp3`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Jamendo fetch failed");

  const payload = await res.json();

  if (!payload.results || payload.results.length === 0) {
    console.warn("Jamendo returned empty results:", payload);
    return [];
  }

  return payload.results.map((t) => ({
    id: t.id,
    title: t.name,
    artist: t.artist_name,
    album: t.album_name,
    audio: t.audio,
    cover: t.image,
    duration: t.duration
  }));
}
