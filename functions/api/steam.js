export async function onRequestGet(context) {
  const { env } = context;
  const { STEAM_API_KEY, STEAM_ID } = env;

  async function resolveImage(appid, filename) {
    const isHeader = filename === "header.jpg";
    const oldUrl = isHeader ?
      `https://cdn.cloudflare.steamstatic.com/steam/apps/${appid}/capsule_616x353.jpg` :
      `https://cdn.cloudflare.steamstatic.com/steam/apps/${appid}/${filename}`;
    try {
      const check = await fetch(oldUrl, { method: "HEAD" });
      if (check.ok) return oldUrl;
    } catch (_) {}

    try {
      const apiUrl =
        "https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=" +
        encodeURIComponent(JSON.stringify({
          ids: [{ appid: Number(appid) }],
          context: { country_code: "UA" },
          data_request: { include_assets: true },
        }));
      const res = await fetch(apiUrl);
      const data = await res.json();
      const item = data.response?.store_items?.[0];
      if (item?.assets?.asset_url_format) {
        const file =
          filename === "header.jpg" ?
            (item.assets.hero_capsule_2x ?? item.assets.hero_capsule ?? item.assets.main_capsule_2x ?? item.assets.main_capsule ?? item.assets.header_2x ?? item.assets.header ?? filename) :
            (item.assets.library_capsule_2x ?? item.assets.library_capsule ?? item.assets.header ?? filename);
        return `https://shared.akamai.steamstatic.com/store_item_assets/${item.assets.asset_url_format}`.replace("${FILENAME}", file);
      }
    } catch (_) {}

    return oldUrl;
  }

  const [playerRes, recentRes] = await Promise.all([
    fetch(`https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${STEAM_API_KEY}&steamids=${STEAM_ID}`),
    fetch(`https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v1/?key=${STEAM_API_KEY}&steamid=${STEAM_ID}`),
  ]);

  const playerData = await playerRes.json();
  const recentData = await recentRes.json();
  const player = playerData.response.players?.[0];
  const currentGameName = player?.gameextrainfo ?? null;
  const currentGameId = player?.gameid ?? null;
  const recentGames = recentData.response?.games ?? [];

  let rawGames = [];
  if (currentGameName && currentGameId) {
    rawGames.push({
      name: currentGameName,
      appid: currentGameId,
      playing: true,
      playtime_forever: recentGames.find(g => g.appid == currentGameId)?.playtime_forever ?? null,
      playtime_2weeks: recentGames.find(g => g.appid == currentGameId)?.playtime_2weeks ?? null,
    });
    recentGames
      .filter(g => g.appid != currentGameId)
      .slice(0, 2)
      .forEach(g => {
        rawGames.push({
          name: g.name,
          appid: g.appid,
          playing: false,
          playtime_forever: g.playtime_forever,
          playtime_2weeks: g.playtime_2weeks,
        });
      });
  } else {
    rawGames = recentGames.slice(0, 3).map(g => ({
      name: g.name,
      appid: g.appid,
      playing: false,
      playtime_forever: g.playtime_forever,
      playtime_2weeks: g.playtime_2weeks,
    }));
  }

  const images = await Promise.all(
    rawGames.flatMap(g => [
      resolveImage(g.appid, "library_600x900.jpg"),
      resolveImage(g.appid, "header.jpg"),
    ])
  );

  const result = rawGames.map((g, i) => ({
    ...g,
    image: images[i * 2],
    headerImage: images[i * 2 + 1],
  }));
  

  const debugRes = await fetch("https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=" + encodeURIComponent(JSON.stringify({ids:[{appid:3557620}],context:{country_code:"UA"},data_request:{include_assets:true}})));
  const debugData = await debugRes.json();
  console.log(JSON.stringify(debugData.response.store_items[0].assets, null, 2));
  
  return Response.json({ games: result });
}