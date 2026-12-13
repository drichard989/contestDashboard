/*
  Weekly maintenance lives in this one object. Replace it each week with:
  - the new key, which makes the prior week's local state obsolete;
  - the Circa lines from the weekly picture; and
  - each player's entries and picks for that week.

  Keep picks in the format "Team + line". Player keys use the IDs below.
*/
const CURRENT_WEEK = {
  key: "2026-week-14",
  label: "Week 14",
  season: 2026,
  seasonType: 2,
  week: 14,
  circaMatchups: [
    ["NE", "MIN"],
    ["HOU", "WSH"],
    ["TB", "BAL"],
    ["DEN", "NYJ"],
    ["NO", "CAR"],
    ["ATL", "CLE"],
    ["CHI", "MIA"],
    ["IND", "PHI"],
    ["TEN", "DET"],
    ["LAC", "LV"],
    ["NYG", "SEA"],
    ["LAR", "SF"],
    ["KC", "CIN"],
    ["BUF", "GB"],
    ["PIT", "JAX"]
  ],
  circaLines: {
    Vikings: -4.5,
    Patriots: 4.5,
    Texans: -3,
    Commanders: 3,
    Bucs: 2.5,
    Ravens: -2.5,
    Broncos: -3,
    Jets: 3,
    Saints: 5.5,
    Panthers: -5.5,
    Falcons: 3,
    Browns: -3,
    Bears: -15.5,
    Dolphins: 15.5,
    Colts: 2.5,
    Eagles: -2.5,
    Titans: 9.5,
    Lions: -9.5,
    Chargers: 2.5,
    Raiders: -2.5,
    Giants: 7.5,
    Seahawks: -7.5,
    Rams: 6,
    "49ers": -6,
    Chiefs: -2.5,
    Bengals: 2.5,
    Bills: -2.5,
    Packers: 2.5,
    Steelers: 6.5,
    Jaguars: -6.5
  },
  playerEntries: {
    "michael-daniel": [
      {
        name: "Entry 2",
        picks: [
          "Broncos -3",
          "Bucs +2.5",
          "Chiefs -2.5",
          "Bills -2.5",
          "Jaguars -6.5"
        ]
      },
      {
        name: "Entry 1",
        picks: [
          "Broncos -3",
          "Browns -3",
          "Chiefs -2.5",
          "Bills -2.5",
          "Jaguars -6.5"
        ]
      }
    ]
  }
};

const ALL_PICKS_PRESET = CURRENT_WEEK.playerEntries["michael-daniel"] || [];
const PLAYER_PRESETS = Object.fromEntries(
  Object.entries(CURRENT_WEEK.playerEntries)
    .filter(([playerId]) => playerId !== "michael-daniel")
);

window.CIRCA_CONFIG = {
  // Change CURRENT_WEEK.key when replacing the weekly entries.
  weekKey: CURRENT_WEEK.key,
  weeklyLabel: CURRENT_WEEK.label,
  defaultSeason: CURRENT_WEEK.season,
  defaultSeasonType: CURRENT_WEEK.seasonType,
  defaultWeek: CURRENT_WEEK.week,
  circaMatchups: CURRENT_WEEK.circaMatchups,
  circaLines: CURRENT_WEEK.circaLines,

  // Refresh live scores every 10 seconds.
  refreshMs: 10000,

  // Keep provider-specific fetch and JSON normalization outside the dashboard UI.
  scoreProvider: "espn",

  // Avoid leaving the refresh button waiting forever if the endpoint is unavailable.
  requestTimeoutMs: 12000,

  // Player tabs. Each player's entries and picks are configured independently.
  players: [
    { id: "michael-daniel", name: "Michael-Daniel" },
    { id: "rob", name: "Rob" },
    { id: "ken", name: "Ken" },
    { id: "ryan", name: "Ryan" },
    { id: "andy", name: "Andy" }
  ],

  // Unofficial / unsupported ESPN endpoint. No API key is currently required.
  // See README.md and CODEX_HANDOFF.md for caveats and fallback strategy.
  espnScoreboardBase:
    "https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard",

  // These are derived from CURRENT_WEEK above.
  allPicksPreset: ALL_PICKS_PRESET,
  playerPresets: PLAYER_PRESETS,
  starterEntries: ALL_PICKS_PRESET
};
