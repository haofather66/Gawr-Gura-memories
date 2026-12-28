import fs from "node:fs";

const dataPath = new URL("../data/streams.json", import.meta.url);
const indexPath = new URL("../index.html", import.meta.url);
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const uploaderSameko = {
  name: "SamekoGooba",
  space_url: "https://space.bilibili.com/651437855",
  role: "长期整理 Gawr Gura 英文标题歌回完整回放",
};
const uploaderRawArchive = {
  name: "生肉置き所",
  space_url: null,
  role: "保存 Hololive 原始直播完整录播",
};
const uploaderKurokaba = {
  name: "录屏代师扣肉包",
  space_url: "https://space.bilibili.com/499948",
  role: "保存 Hololive / Gura 歌回完整录播",
};

const records = [
  {
    id: "bili-BV1ivun6GEh8",
    title: "Chill Karaoke (2021-09-05) - Gawr Gura Unarchived Karaoke",
    scheduled_start: "2021-09-05",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:47:48",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 342,
    thumbnail: "https://i1.hdslb.com/bfs/archive/2c734170077ef61f7a681f1786ad58295d8154c3.jpg@1200w_630h",
    sources: [{
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV1ivun6GEh8/",
      label: "完整回放",
      complete: true,
      uploader: uploaderSameko.name,
    }],
    notes: "Bilibili 完整回放。SamekoGooba 页面标题明确标注原始直播日期 2021-09-05，播放器显示 1:47:48，页面带 GawrGura、Gura 标签。",
  },
  {
    id: "bili-BV14ttG6SEGv",
    title: "shork sing (2022-02-20) - Gawr Gura Unarchived Karaoke",
    scheduled_start: "2022-02-20",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "1:31:46",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 752,
    thumbnail: "https://i0.hdslb.com/bfs/archive/f1a0440f43cff4ac457066c672d3bb62ebd438b6.jpg@1200w_630h",
    sources: [{
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV14ttG6SEGv/",
      label: "完整回放",
      complete: true,
      uploader: uploaderSameko.name,
    }],
    notes: "Bilibili 完整回放。SamekoGooba 页面标题明确标注原始直播日期 2022-02-20，播放器显示 1:31:46，页面带 GawrGura、Gura 标签。",
  },
  {
    id: "bili-BV1vV411K7uX",
    title: "UNARCHIVED KARAOKE 🐟",
    scheduled_start: "2023-07-21",
    actual_start: null,
    actual_end: null,
    date_precision: "day",
    duration: "2:54:27",
    type: "歌回",
    status: "bilibili",
    category: "song",
    view_count: 730,
    thumbnail: "https://i1.hdslb.com/bfs/archive/e64a2279261a5a616cbf191d0815c4a45d0e02e0.png@1200w_630h",
    sources: [{
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV1vV411K7uX/",
      label: "完整回放",
      complete: true,
      uploader: uploaderRawArchive.name,
      original_url: "https://www.youtube.com/watch?v=RgC60bbmiaA",
    }],
    notes: "Bilibili 完整回放。生肉置き所页面简介保留原始 YouTube 链接，并明确写有原始发布日期 20230721，播放器显示 2:54:27。",
  },
];

for (const record of records) {
  if (!data.streams.some((stream) => stream.id === record.id)) data.streams.push(record);
}

const alternateSources = [
  {
    streamId: "bili-BV1xv4y1g7fR",
    source: {
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV18JeS6GEKV/",
      label: "完整回放（备用）",
      complete: true,
      uploader: uploaderSameko.name,
    },
    note: "已补充 SamekoGooba 备用完整回放。页面标题标注 2022-06-17，播放器显示 1:57:20，与主记录 2022-06-16 视为同一场的时区/标题日期差异，未拆分为新场次。",
  },
  {
    streamId: "bili-BV1EA8s6VEk4",
    source: {
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV12P4y1E7bm/",
      label: "完整回放（备用）",
      complete: true,
      uploader: uploaderKurokaba.name,
      original_url: "https://youtu.be/Rl4gdXJVrmE",
    },
    note: "已补充录屏代师扣肉包备用完整回放。页面标题明确标注原始日期 2022-01-09，播放器显示 1:18:45，并保留原始 YouTube 链接。",
  },
  {
    streamId: "bili-BV1ST4y1D7pQ",
    source: {
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV1FR4y157tg/",
      label: "完整回放（备用）",
      complete: true,
      uploader: uploaderKurokaba.name,
    },
    note: "已补充录屏代师扣肉包备用完整回放。页面标题明确标注原始日期 2022-02-21，播放器显示 1:01:44。",
  },
  {
    streamId: "vlafJgBMrYk",
    source: {
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV17L411V7Ux/",
      label: "完整回放（备用）",
      complete: true,
      uploader: uploaderKurokaba.name,
      original_url: "https://youtube.com/watch?v=uhfIIhmAsl4",
    },
    note: "已补充录屏代师扣肉包备用完整回放。页面标题标注 20211231，简介保留原始 YouTube 链接，播放器显示 44:41。原始标题写作 January 1, 2022，按主档案 2021-12-31 归并。",
  },
];

for (const item of alternateSources) {
  const stream = data.streams.find((candidate) => candidate.id === item.streamId);
  if (!stream) continue;
  if (!(stream.sources ?? []).some((source) => source.url === item.source.url)) {
    stream.sources = stream.sources ?? [];
    stream.sources.push(item.source);
    stream.notes = `${stream.notes ?? ""} ${item.note}`.trim();
  }
}

const uploaders = [...(data.meta.bilibili_replay_uploaders ?? [])];
for (const uploader of [uploaderSameko, uploaderRawArchive, uploaderKurokaba]) {
  if (!uploaders.some((item) => item.name === uploader.name)) uploaders.push(uploader);
}
data.meta.bilibili_replay_uploaders = uploaders;
const bilibiliStreams = data.streams.filter((stream) => stream.status === "bilibili");
const uploaderCount = new Set(
  bilibiliStreams.flatMap((stream) => stream.sources ?? []).map((source) => source.uploader).filter(Boolean),
).size;
data.meta.collection_note = `YouTube 公开直播已整理完成。当前收录 ${data.streams.length} 场直播，其中 ${bilibiliStreams.length} 场为 Bilibili 完整歌回，来源 UP 主 ${uploaderCount} 个，二创与切片 ${data.works.length} 条。`;
data.meta.last_imported_at = new Date().toISOString();
fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);

const html = fs.readFileSync(indexPath, "utf8");
const embedded = `window.__GURA_ARCHIVE_DATA__ = ${JSON.stringify(data)};`;
const replaced = html.replace(/window\.__GURA_ARCHIVE_DATA__\s*=\s*\{[\s\S]*?\};/, embedded);
if (replaced === html) throw new Error("index.html 内嵌数据未找到");
fs.writeFileSync(indexPath, replaced);
console.log(`已保存歌回批次：当前直播总数 ${data.streams.length}，Bilibili 回放 ${bilibiliStreams.length}，来源 UP 主 ${uploaderCount}`);
