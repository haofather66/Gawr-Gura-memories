import fs from "node:fs";

const dataPath = new URL("../data/streams.json", import.meta.url);
const indexPath = new URL("../index.html", import.meta.url);
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const alternates = [
  {
    streamId: "bili-BV1Hy4y1z7DM",
    source: {
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV1PK4y1f7J4/",
      label: "完整回放（备用）",
      complete: true,
      uploader: "Bili_37921616",
      original_url: "https://www.youtube.com/watch?v=WnHaQOhuj_s",
    },
    note: "已补充 Bili_37921616 备用完整回放。页面标题和 Gawr Gura 标签对应 2020-11-13 歌回，简介保留原始 YouTube 链接，播放器显示约 1:09:38。",
  },
  {
    streamId: "bili-BV15W4y1r78h",
    source: {
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV1b4aT6SEJU/",
      label: "完整回放（备用）",
      complete: true,
      uploader: "SamekoGooba",
    },
    note: "已补充 SamekoGooba 备用完整回放。页面标题明确标注 2022-06-20，播放器显示 1:39:20，和主记录视为同一场。",
  },
  {
    streamId: "bili-BV1Rm4y1c7Gv-p1",
    source: {
      platform: "bilibili",
      url: "https://www.bilibili.com/video/BV1ohxc6cE3r/",
      label: "完整回放（备用）",
      complete: true,
      uploader: "SamekoGooba",
    },
    note: "已补充 SamekoGooba 备用完整回放。页面标题标注 2022-10-15，播放器显示 1:43:52，与主记录 2022-10-16 视为同一场的时区/标题日期差异，未拆分为新场次。",
  },
];

for (const item of alternates) {
  const stream = data.streams.find((candidate) => candidate.id === item.streamId);
  if (!stream) throw new Error(`找不到目标场次：${item.streamId}`);
  stream.sources ??= [];
  if (!stream.sources.some((source) => source.url === item.source.url)) {
    stream.sources.push(item.source);
    stream.notes = `${stream.notes ?? ""} ${item.note}`.trim();
  }
}

const bilibiliStreams = data.streams.filter((stream) => stream.status === "bilibili");
const uploaderCount = new Set(
  bilibiliStreams
    .flatMap((stream) => stream.sources ?? [])
    .map((source) => source.uploader)
    .filter(Boolean),
).size;
data.meta.collection_note = `YouTube 公开直播已整理完成。当前收录 ${data.streams.length} 场直播，其中 ${bilibiliStreams.length} 场为 Bilibili 完整歌回，来源 UP 主 ${uploaderCount} 个，二创与切片 ${data.works.length} 条。`;
data.meta.last_imported_at = new Date().toISOString();
fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);

const html = fs.readFileSync(indexPath, "utf8");
const embedded = `window.__GURA_ARCHIVE_DATA__ = ${JSON.stringify(data)};`;
const replaced = html.replace(/window\.__GURA_ARCHIVE_DATA__\s*=\s*\{[\s\S]*?\};/, embedded);
if (replaced === html) throw new Error("index.html 内嵌数据未找到");
fs.writeFileSync(indexPath, replaced);
console.log(`已保存备用回放：${alternates.length} 条，当前直播总数 ${data.streams.length}，Bilibili 回放 ${bilibiliStreams.length}，来源 UP 主 ${uploaderCount}`);
