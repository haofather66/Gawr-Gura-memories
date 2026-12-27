import fs from "node:fs";

const dataPath = new URL("../data/streams.json", import.meta.url);
const indexPath = new URL("../index.html", import.meta.url);
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const ignored = new Set([
  "ASK GURA", "ASK GURA!", "BIG NEWS", "BIRTHDAY 2023", "BIRTHDAY CHAT", "2 YEAR ANNIVERSARY",
  "2.0 REVEAL", "2MILLION PARTY", "3D BIRTHDAY", "3D LIVE !", "3D SHOWCASE", "3RD ANNIVERSARY",
  "DEBUT STREAM", "GRADUATION 3D MINI LIVE - GAWR GURA", "HAPPY NEW YEAR 2021", "LET'S COOK",
  "LETS CHAT", "MINI KARAOKE", "MOVIE WATCH-ALONG: DIE HARD", "NEW", "NEW OUTFIT", "NEW OUTFIT REVEAL",
  "PHONE GAMES", "REVEAL", "SENDAI", "SHARK CITY", "SMOL AME", "STORYTIME", "SUPERCHAT READING",
  "TTRPG", "VOICE CHALLENGE", "💛💙", "CHAT", "COOKING", "BAKING", "COOKIE BAKING",
]);

const aliases = new Map([
  ["TABS", "Totally Accurate Battle Simulator"],
  ["DBD", "Dead by Daylight"],
  ["DEAD BY DAYLIGHT", "Dead by Daylight"],
  ["DEADY BY DAYLIGHT", "Dead by Daylight"],
  ["RDR2", "Red Dead Redemption 2"],
  ["RED DEAD REDEMPTION 2", "Red Dead Redemption 2"],
  ["MARIO KART 8DX", "Mario Kart 8 Deluxe"],
  ["MARIO KART 8DX TOURNAMENT", "Mario Kart 8 Deluxe"],
  ["MARIO KART 8 DELUXE", "Mario Kart 8 Deluxe"],
  ["MARIOKART 8 DX", "Mario Kart 8 Deluxe"],
  ["WARIO WARE: GET IT TOGETHER / SUPER METROID", "WarioWare: Get It Together / Super Metroid"],
  ["PROJECT DIVA: MEGA MIX", "Hatsune Miku: Project DIVA"],
  ["PROJECT DIVA MEG MIX+", "Hatsune Miku: Project DIVA"],
  ["PROJECT DIVA: FUTURE TONE", "Hatsune Miku: Project DIVA"],
  ["SSBU", "Super Smash Bros. Ultimate"],
  ["LUIGI'S MANSION 3", "Luigi's Mansion 3"],
  ["LUIGI MANSION 2 HD", "Luigi's Mansion 2 HD"],
  ["THE OUTLAST TRIALS", "The Outlast Trials"],
  ["OUTLAST", "Outlast"],
  ["OUTLAST: WHISTLE BLOWER", "Outlast: Whistleblower"],
  ["RESIDENT EVIL: 2", "Resident Evil 2"],
  ["RESIDENT EVIL VILLAGE", "Resident Evil Village"],
  ["RESIDENT EVIL VILLAGE: SHADOWS OF ROSE", "Resident Evil Village: Shadows of Rose"],
  ["MARIO KART 8DX ", "Mario Kart 8 Deluxe"],
  [" MARIO KART 8DX ", "Mario Kart 8 Deluxe"],
  [" Liars Bar ", "Liar's Bar"],
  [" Keep Talking and Nobody Explodes ", "Keep Talking and Nobody Explodes"],
]);

function titlePrefix(title) {
  const match = String(title || "").match(/^\s*(?:\[([^\]]+)\]|【([^】]+)】)/);
  return (match?.[1] || match?.[2] || "").trim();
}

function canonicalGame(stream) {
  if (stream.game) return stream.game;
  const prefix = titlePrefix(stream.title);
  if (!prefix) return "";
  const normalized = prefix.toUpperCase();
  if (ignored.has(normalized)) return "";
  return aliases.get(prefix) || aliases.get(normalized) || prefix;
}

let tagged = 0;
for (const stream of data.streams) {
  const game = canonicalGame(stream);
  if (game && stream.game !== game) {
    stream.game = game;
    tagged += 1;
  }
}

const gameCount = data.streams.filter((stream) => stream.game).length;
data.meta.game_tagging = {
  method: "title_prefix",
  tagged_streams: gameCount,
  last_updated_at: new Date().toISOString(),
};
fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);

const html = fs.readFileSync(indexPath, "utf8");
const embedded = `window.__GURA_ARCHIVE_DATA__ = ${JSON.stringify(data)};`;
const nextHtml = html.replace(/window\.__GURA_ARCHIVE_DATA__ = .*?;(?=\s*<\/script>)/s, embedded);
fs.writeFileSync(indexPath, nextHtml);

console.log(`已补充游戏关联：${tagged} 场新增标签，当前 ${gameCount} 场有游戏字段`);
