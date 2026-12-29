import fs from "node:fs";

const dataPath = new URL("../data/streams.json", import.meta.url);
const indexPath = new URL("../index.html", import.meta.url);
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const streamId = "bili-BV1UPGXzCEah";
const source = {
  platform: "bilibili",
  url: "https://www.bilibili.com/video/BV1xeGkzVE1F/",
  label: "完整回放（备用）",
  complete: true,
  uploader: "蘸术核咸卡",
  original_url: "https://www.youtube.com/watch?v=Pov4uJ2YKww",
};
const note =
  "已补充蘸术核咸卡备用完整回放。页面标题明确标注 Gawr Gura 删档歌回，播放器显示 3:04:13，简介保留原始 YouTube 链接。与 2025-04-30 主记录视为同一场。";

const stream = data.streams.find((candidate) => candidate.id === streamId);
if (!stream) throw new Error(`找不到目标场次：${streamId}`);
stream.sources ??= [];
const added = !stream.sources.some((candidate) => candidate.url === source.url);
if (added) {
  stream.sources.push(source);
  stream.notes = `${stream.notes ?? ""} ${note}`.trim();
}

const bilibiliStreams = data.streams.filter((candidate) => candidate.status === "bilibili");
const uploaderCount = new Set(
  bilibiliStreams
    .flatMap((candidate) => candidate.sources ?? [])
    .map((candidate) => candidate.uploader)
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
console.log(`${added ? "已保存" : "已存在"}最后一场删档歌回备用回放，当前直播总数 ${data.streams.length}，Bilibili 回放 ${bilibiliStreams.length}，来源 UP 主 ${uploaderCount}`);
