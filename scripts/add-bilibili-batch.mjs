import fs from "node:fs";

const dataPath = new URL("../data/streams.json", import.meta.url);
const indexPath = new URL("../index.html", import.meta.url);
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const sourceUploader = {
  name: "MYTH神话观测协会",
  space_url: "https://space.bilibili.com/441164276",
  role: "长期整理 Gura / holoEN 完整生肉回放",
};

const replayPage = "https://www.bilibili.com/video/BV1sq4y1T7bH";
const cover = "https://i0.hdslb.com/bfs/archive/141ee39420055b356fb6a09a8c35973f615bdf70.jpg@1200w_630h";
const records = [
  {
    id: "bili-BV1sq4y1T7bH-p5",
    title: "半熟9.6 不留档歌回",
    scheduled_start: "2021-09-06",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:47:49",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: null,
    thumbnail: cover,
    sources: [{
      platform: "bilibili",
      url: `${replayPage}/?p=5`,
      label: "完整回放",
      complete: true,
      uploader: sourceUploader.name,
    }],
    notes: "Bilibili 完整回放。来自《2021年九月合集·生鲜鲨鱼肉》第 5 集，标题明确标注为不留档歌回。",
  },
  {
    id: "bili-BV1sq4y1T7bH-p11",
    title: "9.16 爵士乐歌回（不留档）",
    scheduled_start: "2021-09-16",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "2:21:34",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: null,
    thumbnail: cover,
    sources: [{
      platform: "bilibili",
      url: `${replayPage}/?p=11`,
      label: "完整回放",
      complete: true,
      uploader: sourceUploader.name,
    }],
    notes: "Bilibili 完整回放。来自《2021年九月合集·生鲜鲨鱼肉》第 11 集，标题明确标注为不留档爵士乐歌回。",
  },
  {
    id: "bili-BV1Rm4y1c7Gv-p1",
    title: "【KARAOKE】CITY POP SHARK 🎵",
    scheduled_start: "2022-10-16",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:43:52",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: null,
    thumbnail: "https://i0.hdslb.com/bfs/archive/2418a165a238a591a2a392b9687caccba6a1d993.png@1200w_630h",
    sources: [{
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV1Rm4y1c7Gv/?p=1",
      label: "完整回放",
      complete: true,
      uploader: sourceUploader.name,
    }],
    notes: "Bilibili 完整回放。UP 主页面标注原始直播日期为 2022-10-16，标题含 Gawr Gura Ch. 和原始直播 ID。",
  },
];

const existing = new Set(data.streams.map((stream) => stream.id));
for (const record of records) {
  if (!existing.has(record.id)) data.streams.push(record);
}

for (const stream of data.streams) {
  if (stream.notes?.includes("待补充准确开始时间和 Bilibili 替代来源。")) {
    stream.notes = "来自 YouTube 公开 Live 页面。";
  }
}

data.meta.collection_status = "public_youtube_rechecked_with_bilibili_replay_batch";
data.meta.bilibili_replay_uploaders = [sourceUploader];
data.meta.collection_note = "YouTube 公开直播已整理完成。删档和会限统一从 Bilibili 查找完整回放，歌回单独归类。当前已从 MYTH神话观测协会的长期合集确认 2 场完整歌回，后续继续按 UP 主批量核对。";
data.meta.last_imported_at = new Date().toISOString();

fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
const html = fs.readFileSync(indexPath, "utf8");
const embedded = `window.__GURA_ARCHIVE_DATA__ = ${JSON.stringify(data)};`;
const replaced = html.replace(/window\.__GURA_ARCHIVE_DATA__\s*=\s*\{[\s\S]*?\};/, embedded);
if (replaced === html) throw new Error("index.html 内嵌数据未找到");
fs.writeFileSync(indexPath, replaced);
console.log(`已保存 Bilibili 批次：${records.length} 场，当前直播总数 ${data.streams.length}`);
