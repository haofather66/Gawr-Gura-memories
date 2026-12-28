import fs from "node:fs";

const dataPath = new URL("../data/streams.json", import.meta.url);
const indexPath = new URL("../index.html", import.meta.url);
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const uploaderSameko = { name: "SamekoGooba", space_url: "https://space.bilibili.com/651437855", role: "长期整理 Gawr Gura 英文标题歌回完整回放" };
const uploaderBile = { name: "碑楽", space_url: "https://space.bilibili.com/533161", role: "长期保存 Hololive 英文歌回完整录播" };
const records = [
  {
    id: "bili-BV1CebT6PE5X",
    title: "2022-02-19 singin practice !",
    scheduled_start: "2022-02-19",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "2:13:16",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 116,
    thumbnail: "https://i0.hdslb.com/bfs/archive/99e95232b4e90278cda8c43469cd0c44bf63009d.jpg@1200w_630h",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV1CebT6PE5X/", label: "完整回放", complete: true, uploader: uploaderSameko.name }],
    notes: "Bilibili 完整回放。SamekoGooba 的 Gura 歌回合集条目，标题明确标注原始直播日期 2022-02-19，页面显示单视频时长。",
  },
  {
    id: "bili-BV16bu36xErT",
    title: "20211019unarchived sing chat chill",
    scheduled_start: "2021-10-19",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:39:59",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 113,
    thumbnail: "https://i0.hdslb.com/bfs/archive/2e7edc4032831f78b1b5bf77dc6988f2112d8c15.jpg@1200w_630h",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV16bu36xErT/", label: "完整回放", complete: true, uploader: uploaderSameko.name }],
    notes: "Bilibili 完整回放。SamekoGooba 页面带有 GawrGura、Gura 标签，标题明确标注原始直播日期 2021-10-19，播放器显示单视频时长。",
  },
  {
    id: "bili-BV1uB4y1c7jX",
    title: "[20210416] [UNARCHIVED] sing sing sing [Gawr Gura Ch. hololive-EN]",
    scheduled_start: "2021-04-16",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "3:02:19",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 531,
    thumbnail: "https://i1.hdslb.com/bfs/archive/2f9e38f6c2f95e4d97e78167a9de3171629a9424.jpg@1200w_630h",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV1uB4y1c7jX/", label: "完整回放", complete: true, uploader: uploaderBile.name, original_url: "https://www.youtube.com/watch?v=i5olykjiyuY" }],
    notes: "Bilibili 完整回放。碑楽页面标题明确标注 2021-04-16、UNARCHIVED 和 Gawr Gura，简介保留原始 YouTube 链接，播放器显示单视频时长。",
  },
];

const existing = new Set(data.streams.map((stream) => stream.id));
for (const record of records) if (!existing.has(record.id)) data.streams.push(record);
const uploaders = [...(data.meta.bilibili_replay_uploaders ?? [])];
for (const uploader of [uploaderSameko, uploaderBile]) if (!uploaders.some((item) => item.name === uploader.name)) uploaders.push(uploader);
data.meta.bilibili_replay_uploaders = uploaders;
const bilibiliStreams = data.streams.filter((stream) => stream.status === "bilibili");
const uploaderCount = new Set(bilibiliStreams.flatMap((stream) => stream.sources ?? []).map((source) => source.uploader).filter(Boolean)).size;
data.meta.collection_note = `YouTube 公开直播已整理完成。当前收录 ${data.streams.length} 场直播，其中 ${bilibiliStreams.length} 场为 Bilibili 完整歌回，来源 UP 主 ${uploaderCount} 个，二创与切片 ${data.works.length} 条。`;
data.meta.last_imported_at = new Date().toISOString();
fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
const html = fs.readFileSync(indexPath, "utf8");
const embedded = `window.__GURA_ARCHIVE_DATA__ = ${JSON.stringify(data)};`;
const replaced = html.replace(/window\.__GURA_ARCHIVE_DATA__\s*=\s*\{[\s\S]*?\};/, embedded);
if (replaced === html) throw new Error("index.html 内嵌数据未找到");
fs.writeFileSync(indexPath, replaced);
console.log(`已保存英文关键词歌回批次：${records.length} 条，当前直播总数 ${data.streams.length}，Bilibili 回放 ${bilibiliStreams.length}`);

