export async function onRequestGet(context) {
  const { env } = context;
  const guildId = env.DISCORD_GUILD_ID;

  try {
    const res = await fetch(
      `https://discord.com/api/guilds/${guildId}/widget.json`,
      { headers: { "User-Agent": "Mozilla/5.0" } }
    );

    if (!res.ok) {
      return Response.json({ error: "widget error" }, { status: 502 });
    }

    const widget = await res.json();

    const onlineMembers = (widget.members || []).slice(0, 3).map(m => ({
      username: m.username,
      avatar: m.avatar_url,
    }));

    return new Response(JSON.stringify({
      id: guildId,
      name: widget.name || "Discord Server",
      online: widget.presence_count ?? 0,
      members: onlineMembers,
      invite: widget.instant_invite || "#",
    }), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=30",
      },
    });

  } catch (e) {
    return Response.json({ error: "rip" }, { status: 500 });
  }
}