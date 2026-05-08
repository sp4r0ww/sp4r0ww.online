export async function onRequestGet(context) {
  const { env } = context;
  const { GITHUB_TOKEN, GITHUB_USERNAME, GITLAB_TOKEN, GITLAB_USERNAME } = env;
  const now = new Date();
  const monthAgo = new Date(now);
  monthAgo.setDate(monthAgo.getDate() - 28);

  async function getGithubContributions() {
    const query = `
      query {
        user(login: "${GITHUB_USERNAME}") {
          contributionsCollection(from: "${monthAgo.toISOString()}", to: "${now.toISOString()}") {
            contributionCalendar {
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `;

    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
        "User-Agent": "sp4r0ww-site",
      },
      body: JSON.stringify({ query }),
    });

    const data = await res.json();
    const weeks = data?.data?.user?.contributionsCollection?.contributionCalendar?.weeks || [];

    return weeks.flatMap(w => w.contributionDays.map(d => ({
      date: d.date,
      count: d.contributionCount,
    })));
  }

  async function getGitlabContributions() {
    const from = monthAgo.toISOString().split("T")[0];
    const res = await fetch(
      `https://gitlab.com/api/v4/users/${GITLAB_USERNAME}/events?after=${from}&per_page=100&action=pushed`,
      {
        headers: {
          "PRIVATE-TOKEN": GITLAB_TOKEN,
          "User-Agent": "sp4r0ww-site",
        },
      }
    );

    const events = await res.json();
    if (!Array.isArray(events)) return [];

    const countByDate = {};
    for (const event of events) {
      const date = event.created_at?.split("T")[0];
      if (date) countByDate[date] = (countByDate[date] || 0) + 1;
    }

    const result = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      result.push({ date: dateStr, count: countByDate[dateStr] || 0 });
    }

    return result;
  }

  const [github, gitlab] = await Promise.all([
    getGithubContributions(),
    getGitlabContributions(),
  ]);

  return Response.json({ github, gitlab });
}