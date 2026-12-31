import fs from "node:fs";

const root = new URL("../", import.meta.url);
const dataPath = new URL("data/streams.json", root);
const indexPath = new URL("index.html", root);

const songs = [
  {
    id: "8dzJS6r2qzU",
    title: "【holo*27 MV】Gawr Gura x Hakos Baelz - Sweet Appetite【hololive x DECO*27】",
    kind: "Collab",
    published_at: "2023-02-17",
    thumbnail: "https://i.ytimg.com/vi/8dzJS6r2qzU/hq720.jpg",
    url: "https://www.youtube.com/watch?v=8dzJS6r2qzU",
    source: "Gawr Gura YouTube",
  },
  {
    id: "AI24NCKB7-k",
    title: "恋愛サーキュレーション / Gawr Gura x Murasaki Shion (Cover)",
    kind: "Cover",
    published_at: "2022-06-12",
    thumbnail: "https://i.ytimg.com/vi/AI24NCKB7-k/hq720.jpg",
    url: "https://www.youtube.com/watch?v=AI24NCKB7-k",
    source: "Gawr Gura YouTube",
  },
  {
    id: "W7q8cHY91Ew",
    title: "blue horizon!! - Gawr Gura",
    kind: "Original",
    published_at: "2023-07-20",
    thumbnail: "https://i.ytimg.com/vi/W7q8cHY91Ew/hq720.jpg",
    url: "https://www.youtube.com/watch?v=W7q8cHY91Ew",
    source: "Gawr Gura YouTube",
  },
  {
    id: "aetXqd9B8WE",
    title: "【ORIGINAL SONG MV】「Q」- Calliope Mori x Gawr Gura x DECO*27",
    kind: "Collab original",
    published_at: "2022-02-03",
    thumbnail: "https://i.ytimg.com/vi/aetXqd9B8WE/hq720.jpg",
    url: "https://www.youtube.com/watch?v=aetXqd9B8WE",
    source: "Mori Calliope YouTube",
  },
  {
    id: "9ehwhQJ50gs",
    title: "【original anime MV】SHINKIRO【hololive/宝鐘マリン・Gawr Gura】",
    kind: "Collab original",
    published_at: "2023-11-12",
    thumbnail: "https://i.ytimg.com/vi/9ehwhQJ50gs/hq720.jpg",
    url: "https://www.youtube.com/watch?v=9ehwhQJ50gs",
    source: "Marine YouTube",
  },
  {
    id: "D7XANR5cacE",
    title: "[Original Animation MV] Gawr Gura - Tokyo Wabi-Sabi Lullaby",
    kind: "Original",
    published_at: "2023-11-24",
    thumbnail: "https://i.ytimg.com/vi/D7XANR5cacE/hq720.jpg",
    url: "https://www.youtube.com/watch?v=D7XANR5cacE",
    source: "hololive YouTube",
  },
  {
    id: "twUFbqyul_M",
    title: "Ash Again / Gawr Gura x Casey Edwards",
    kind: "Original",
    published_at: "2025-04-19",
    thumbnail: "https://i.ytimg.com/vi/twUFbqyul_M/hq720.jpg",
    url: "https://www.youtube.com/watch?v=twUFbqyul_M",
    source: "Gawr Gura YouTube",
  },
  {
    id: "nCQ_zZIiGLA",
    title: "REFLECT - Gawr Gura",
    kind: "Original",
    published_at: "2022-03-22",
    thumbnail: "https://i.ytimg.com/vi/nCQ_zZIiGLA/hq720.jpg",
    url: "https://www.youtube.com/watch?v=nCQ_zZIiGLA",
    source: "Gawr Gura YouTube",
  },
  {
    id: "OGj0xMWReQM",
    title: "粛聖!! ロリ神レクイエム☆ / Gawr Gura Cover",
    kind: "Cover",
    published_at: "2024-06-20",
    thumbnail: "https://i.ytimg.com/vi/OGj0xMWReQM/hq720.jpg",
    url: "https://www.youtube.com/watch?v=OGj0xMWReQM",
    source: "Gawr Gura YouTube",
  },
  {
    id: "qMQ4P-vI3JI",
    title: "Kyoufuu All Back (強風オールバック) / Gawr Gura Cover",
    kind: "Cover",
    published_at: "2023-09-10",
    thumbnail: "https://i.ytimg.com/vi/qMQ4P-vI3JI/hq720.jpg",
    url: "https://www.youtube.com/watch?v=qMQ4P-vI3JI",
    source: "Gawr Gura YouTube",
  },
  {
    id: "qNIhngowViI",
    title: "KING / Gawr Gura x Calliope Mori (Cover)",
    kind: "Collab cover",
    published_at: "2021-08-31",
    thumbnail: "https://i.ytimg.com/vi/qNIhngowViI/hq720.jpg",
    url: "https://www.youtube.com/watch?v=qNIhngowViI",
    source: "Gawr Gura YouTube",
  },
  {
    id: "uCfjf3rvTJY",
    title: "Target for Love / Gawr Gura (Blue Archive OST Cover)",
    kind: "Cover",
    published_at: "2021-12-26",
    thumbnail: "https://i.ytimg.com/vi/uCfjf3rvTJY/hq720.jpg",
    url: "https://www.youtube.com/watch?v=uCfjf3rvTJY",
    source: "Gawr Gura YouTube",
  },
  {
    id: "WGgEFoI9MhE",
    title: "[ORIGINAL] REFLECT - Gawr Gura",
    kind: "Original",
    published_at: "2021-06-21",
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
