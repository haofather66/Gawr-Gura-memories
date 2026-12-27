import fs from "node:fs";

const dataPath = new URL("../data/streams.json", import.meta.url);
const indexPath = new URL("../index.html", import.meta.url);
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const sourceUploader = {
  name: "MYTH神话观测协会",
  space_url: "https://space.bilibili.com/441164276",
  role: "长期整理 Gura / holoEN 完整生肉回放",
};
const louisUploader = {
  name: "LouisMercer",
  space_url: "https://space.bilibili.com/4354006",
  role: "长期整理 Gura 删档歌回完整录播",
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
  {
    id: "bili-BV16K4y1n7fj",
    title: "情人节尤克里里弹唱歌回",
    scheduled_start: "2021-02-14",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:00:57",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 17000,
    thumbnail: "https://i.ytimg.com/vi/CvfjuEOQsEk/hq720.jpg",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV16K4y1n7fj/", label: "完整回放", complete: true, uploader: louisUploader.name, original_url: "https://www.youtube.com/watch?v=CvfjuEOQsEk" }],
    notes: "Bilibili 完整回放。LouisMercer 简介明确写明为情人节删档歌回，并保留原始 YouTube 链接。",
  },
  {
    id: "bili-BV1uf4y1e7BY",
    title: "12.20 圣诞歌回",
    scheduled_start: "2020-12-20",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "58:06",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 10000,
    thumbnail: "https://i.ytimg.com/vi/V2QJAx8g_f8/hq720.jpg",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV1uf4y1e7BY/", label: "完整回放", complete: true, uploader: louisUploader.name, original_url: "https://www.youtube.com/watch?v=V2QJAx8g_f8" }],
    notes: "Bilibili 完整回放。标题明确标注已删档，简介保留 12 月 20 日圣诞歌回曲目和原始 YouTube 链接。",
  },
  {
    id: "bili-BV1Qq4y1J7kf",
    title: "4.15 超耐久歌回 Sing sing sing",
    scheduled_start: "2021-04-15",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "3:02:05",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 4562,
    thumbnail: "https://i.ytimg.com/vi/m24P4hUEOjs/hq720.jpg",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV1Qq4y1J7kf/", label: "完整回放", complete: true, uploader: louisUploader.name, original_url: "https://www.youtube.com/watch?v=m24P4hUEOjs" }],
    notes: "Bilibili 完整回放。标题明确标注已删档，简介写明原始直播为 4 月 15 日超耐久歌回并附 YouTube 链接。",
  },
  {
    id: "bili-BV1Hy4y1z7DM",
    title: "11.13 I sing 歌回",
    scheduled_start: "2020-11-13",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:09:31",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 23000,
    thumbnail: "https://i.ytimg.com/vi/MWuIqMbfmS4/hq720.jpg",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV1Hy4y1z7DM/", label: "完整回放", complete: true, uploader: louisUploader.name, original_url: "https://www.youtube.com/watch?v=MWuIqMbfmS4" }],
    notes: "Bilibili 完整回放。简介说明这是因收益化原因删档的歌回，并保留原始 YouTube 链接。",
  },
  {
    id: "bili-BV1d54y1h7Ut",
    title: "2.23 Shark Girl Sings for You",
    scheduled_start: "2021-02-23",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:21:39",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 4313,
    thumbnail: "https://i.ytimg.com/vi/Rix5OM7N5FY/hq720.jpg",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV1d54y1h7Ut/", label: "完整回放", complete: true, uploader: louisUploader.name, original_url: "https://www.youtube.com/watch?v=Rix5OM7N5FY" }],
    notes: "Bilibili 完整回放。LouisMercer 页面保留原始 YouTube 链接，标题标注 2 月 23 日删档歌回。",
  },
  {
    id: "bili-BV12q4y1J75d",
    title: "5.02 篝火歌回 Gather Round Ya",
    scheduled_start: "2021-05-02",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:25:35",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 2307,
    thumbnail: "https://i.ytimg.com/vi/HEAhpryU1nY/hq720.jpg",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV12q4y1J75d/", label: "完整回放", complete: true, uploader: louisUploader.name, original_url: "https://www.youtube.com/watch?v=HEAhpryU1nY" }],
    notes: "Bilibili 完整回放。标题明确标注删档歌回，简介写明 5 月 2 日篝火歌回并保留原始 YouTube 链接。",
  },
  {
    id: "bili-BV1wS4y1R7VP",
    title: "恐龙唱歌",
    scheduled_start: "2021-11-17",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:10:04",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 12000,
    thumbnail: "https://i.ytimg.com/vi/PdLjOMSkcbs/hq720.jpg",
    sources: [{ platform: "bilibili", url: "https://www.bilibili.com/video/BV1wS4y1R7VP/", label: "完整回放", complete: true, uploader: "蘸术核咸卡", original_url: "https://www.youtube.com/watch?v=PdLjOMSkcbs" }],
    notes: "Bilibili 完整回放。UP 主简介明确写有原始直播日期 2021 年 11 月 17 日，并附原始 YouTube 链接。",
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
data.meta.bilibili_replay_uploaders = [sourceUploader, louisUploader];
data.meta.collection_note = "YouTube 公开直播已整理完成。删档和会限统一从 Bilibili 查找完整回放，歌回单独归类。当前已从 MYTH神话观测协会、LouisMercer 和蘸术核咸卡的长期整理页面确认 10 场完整歌回，后续继续按 UP 主批量核对。";
data.meta.last_imported_at = new Date().toISOString();

fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
const html = fs.readFileSync(indexPath, "utf8");
const embedded = `window.__GURA_ARCHIVE_DATA__ = ${JSON.stringify(data)};`;
const replaced = html.replace(/window\.__GURA_ARCHIVE_DATA__\s*=\s*\{[\s\S]*?\};/, embedded);
if (replaced === html) throw new Error("index.html 内嵌数据未找到");
fs.writeFileSync(indexPath, replaced);
console.log(`已保存 Bilibili 批次：${records.length} 场，当前直播总数 ${data.streams.length}`);
