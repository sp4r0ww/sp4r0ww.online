export async function onRequestGet(context) {
  const { env } = context;

  const {
    SPOTIFY_CLIENT_ID,
    SPOTIFY_CLIENT_SECRET,
    SPOTIFY_REFRESH_TOKEN,
  } = env;

    const json = (data) => new Response(JSON.stringify(data), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });

  async function getAccessToken() {
    const res = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization:
          "Basic " +
          btoa(SPOTIFY_CLIENT_ID + ":" + SPOTIFY_CLIENT_SECRET),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: SPOTIFY_REFRESH_TOKEN,
      }),
    });

    const data = await res.json();
    if (!data.access_token) {
      return null;
    }

    return data.access_token;
  }

  const access_token = await getAccessToken();

  if (!access_token) {
    return json({ playing: false });
  }

  const nowRes = await fetch(
    "https://api.spotify.com/v1/me/player/currently-playing",
    {
      headers: { Authorization: `Bearer ${access_token}` },
    }
  );

  if (nowRes.ok && nowRes.status !== 204) {
    const data = await nowRes.json();

    if (data?.item) {
      return json({
        playing: data.is_playing,
        title: data.item.name,
        artist: data.item.artists.map((a) => a.name).join(", "),
        albumImage: data.item.album.images[0]?.url || null,
        progress: data.progress_ms,
        duration: data.item.duration_ms,
        trackId: data.item.id,
      });
    }
  }

  const recentRes = await fetch(
    "https://api.spotify.com/v1/me/player/recently-played?limit=1",
    {
      headers: { Authorization: `Bearer ${access_token}` },
    }
  );

  if (!recentRes.ok) {
    return json({ playing: false });
  }

  const recent = await recentRes.json();
  const last = recent.items?.[0];

  if (!last) {
    return json({ playing: false });
  }

  return json({
    playing: false,
    title: last.track.name,
    trackId: last.track.id,
    artist: last.track.artists.map((a) => a.name).join(", "),
    albumImage: last.track.album.images[0]?.url || null,
    progress: 0,
    duration: last.track.duration_ms,
    lastPlayed: true,
    
  });
}
