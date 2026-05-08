export async function onRequestGet(context) {
  const { env } = context;
  const { STEAM_API_KEY, STEAM_ID } = env;

  const res = await fetch(
    `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=${STEAM_API_KEY}&steamid=${STEAM_ID}&include_appinfo=true&include_played_free_games=true`
  );
  const data = await res.json();
  const games = data.response?.games ?? [];

  const CHUNK_SIZE = 200;
  const appids = games.map((g) => g.appid);

  const imageMap = new Map();

  const chunks = [];
  for (let i = 0; i < appids.length; i += CHUNK_SIZE) {
    chunks.push(appids.slice(i, i + CHUNK_SIZE));
  }

  await Promise.all(
    chunks.map(async (chunk) => {
      try {
        const apiUrl =
          "https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=" +
          encodeURIComponent(
            JSON.stringify({
              ids: chunk.map((appid) => ({ appid: Number(appid) })),
              context: { country_code: "UA" },
              data_request: { include_assets: true },
            })
          );

        const r = await fetch(apiUrl);
        const d = await r.json();

        for (const item of d.response?.store_items ?? []) {
          if (!item?.assets?.asset_url_format) continue;

          const filename =
            item.assets.header ??
            item.assets.library_capsule ??
            item.assets.library_capsule_2x ??
            null;

          if (!filename) continue;

          const url =
            `https://shared.akamai.steamstatic.com/store_item_assets/${item.assets.asset_url_format}`.replace(
              "${FILENAME}",
              filename
            );

          imageMap.set(item.appid, {
            header: item.assets.header ?
              `https://shared.akamai.steamstatic.com/store_item_assets/${item.assets.asset_url_format}`.replace('${FILENAME}', item.assets.header) :
              `https://cdn.cloudflare.steamstatic.com/steam/apps/${item.appid}/header.jpg`,
            portrait: (item.assets.library_capsule ?? item.assets.library_capsule_2x) ?
              `https://shared.akamai.steamstatic.com/store_item_assets/${item.assets.asset_url_format}`.replace('${FILENAME}', item.assets.library_capsule ?? item.assets.library_capsule_2x) :
              `https://cdn.cloudflare.steamstatic.com/steam/apps/${item.appid}/library_600x900.jpg`,
});
        }
      } catch (_) {

      }
    })
  );


  const result = games
    .map((g) => {
      const urls = imageMap.get(g.appid);
      return {
        appid: String(g.appid),
        name: g.name,
        playtime: g.playtime_forever ?? 0,
        image: urls?.header ?? `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.appid}/header.jpg`,
        imagePortrait: urls?.portrait ?? `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.appid}/library_600x900.jpg`,
      };
    })
    .sort((a, b) => b.playtime - a.playtime);

  return new Response(JSON.stringify({ games: result }), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}