import fs from "node:fs";

const root = new URL("../", import.meta.url);
const dataPath = new URL("data/streams.json", root);
const indexPath = new URL("index.html", root);

const songs = [
  {
    id: "8dzJS6r2qzU",
    title: "【holo*27 MV】Gawr Gura x Hakos Baelz - Sweet Appetite【hololive x DECO*27】",
    kind: "Collab",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/8dzJS6r2qzU/hq720.jpg",
    url: "https://www.youtube.com/watch?v=8dzJS6r2qzU",
    source: "Gawr Gura YouTube",
  },
  {
    id: "AI24NCKB7-k",
    title: "恋愛サーキュレーション / Gawr Gura x Murasaki Shion (Cover)",
    kind: "Cover",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/AI24NCKB7-k/hq720.jpg",
    url: "https://www.youtube.com/watch?v=AI24NCKB7-k",
    source: "Gawr Gura YouTube",
  },
  {
    id: "kJGsWORSg-4",
    title: "[ORIGINAL ANIMATION] Gawr Gura - Shark'd 🦈 #GawrGura",
    kind: "Music video",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/kJGsWORSg-4/hq720.jpg",
    url: "https://www.youtube.com/watch?v=kJGsWORSg-4",
    source: "Gawr Gura YouTube",
  },
  {
    id: "nCQ_zZIiGLA",
    title: "REFLECT - Gawr Gura",
    kind: "Original",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/nCQ_zZIiGLA/hq720.jpg",
    url: "https://www.youtube.com/watch?v=nCQ_zZIiGLA",
    source: "Gawr Gura YouTube",
  },
  {
    id: "OGj0xMWReQM",
    title: "粛聖!! ロリ神レクイエム☆ / Gawr Gura Cover",
    kind: "Cover",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/OGj0xMWReQM/hq720.jpg",
    url: "https://www.youtube.com/watch?v=OGj0xMWReQM",
    source: "Gawr Gura YouTube",
  },
  {
    id: "qMQ4P-vI3JI",
    title: "Kyoufuu All Back (強風オールバック) / Gawr Gura Cover",
    kind: "Cover",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/qMQ4P-vI3JI/hq720.jpg",
    url: "https://www.youtube.com/watch?v=qMQ4P-vI3JI",
    source: "Gawr Gura YouTube",
  },
  {
    id: "qNIhngowViI",
    title: "KING / Gawr Gura x Calliope Mori (Cover)",
    kind: "Collab cover",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/qNIhngowViI/hq720.jpg",
    url: "https://www.youtube.com/watch?v=qNIhngowViI",
    source: "Gawr Gura YouTube",
  },
  {
    id: "uCfjf3rvTJY",
    title: "Target for Love / Gawr Gura (Blue Archive OST Cover)",
    kind: "Cover",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/uCfjf3rvTJY/hq720.jpg",
    url: "https://www.youtube.com/watch?v=uCfjf3rvTJY",
    source: "Gawr Gura YouTube",
  },
  {
    id: "WGgEFoI9MhE",
    title: "[ORIGINAL] REFLECT - Gawr Gura",
    kind: "Original",
    published_at: null,
    thumbnail: "https://i.ytimg.com/vi/WGgEFoI9MhE/hq720.jpg",
    url: "https://www.youtube.com/watch?v=WGgEFoI9MhE",
    source: "Gawr Gura YouTube",
  },
];

const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
data.songs = songs;
fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);

const index = fs.readFileSync(indexPath, "utf8");
const marker = "window.__GURA_ARCHIVE_DATA__ = ";
const start = index.indexOf(marker);
if (start === -1) throw new Error("Embedded archive data marker not found");
const jsonStart = start + marker.length;
const jsonEnd = index.indexOf(";", jsonStart);
if (jsonEnd === -1) throw new Error("Embedded archive data end not found");
const updated = `${index.slice(0, jsonStart)}${JSON.stringify(data)}${index.slice(jsonEnd)}`;
fs.writeFileSync(indexPath, updated);

console.log(`Added ${songs.length} YouTube song videos to data and embedded archive data.`);
