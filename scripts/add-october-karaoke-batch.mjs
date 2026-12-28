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

const record = {
  id: "bili-BV1biph6bEKV",
  title: "【KARAOKE】sing! [Gawr Gura 10/8/22",
  scheduled_start: "2022-10-08",
  actual_start: null,
  actual_end: null,
  date_precision: "day",
  duration: "3:03:42",
  type: "歌回",
  status: "bilibili",
  category: "song",
  view_count: 491,
  thumbnail: "https://i1.hdslb.com/bfs/archive/5ac11c135dc20b703a26e6b7e5ee91a146a8f05b.jpg@1200w_630h",
  sources: [{
    platform: "bilibili",
    url: "https://www.bilibili.com/video/BV1biph6bEKV/",
    label: "完整回放",
    complete: true,
    uploader: uploaderSameko.name,
  }],
  notes: "Bilibili 完整回放。SamekoGooba 页面带有 GawrGura、Gura 标签，标题明确标注原始直播日期 2022-10-08，播放器显示 3:03:42。",
};

if (!data.streams.some((stream) => stream.id === record.id)) data.streams.push(record);

const existing = data.streams.find((stream) => stream.id === "bili-BV1tf421Q7F3");
if (existing) {
  const url = "https://www.bilibili.com/video/BV1K4421D7E1/";
  if (!(existing.sources ?? []).some((source) => source.url === url)) {
    existing.sources = existing.sources ?? [];
    existing.sources.push({
      platform: "bilibili",
      url,
      label: "完整回放（备用）",
      complete: true,
      uploader: uploaderRawArchive.name,
      original_url: "https://www.youtube.com/watch?v=vd4HIS3-p_o",
    });
    existing.notes = `${existing.notes ?? ""} 已补充生肉置き所的备用完整回放，页面标题与简介标注原始日期 2024-06-16，并保留原始 YouTube 链接。`.trim();
  }
}

const uploaders = [...(data.meta.bilibili_replay_uploaders ?? [])];
for (const uploader of [uploaderSameko, uploaderRawArchive]) {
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
console.log(`已保存 10 月歌回批次：新增 ${data.streams.some((stream) => stream.id === record.id) ? 1 : 0} 条，当前直播总数 ${data.streams.length}，Bilibili 回放 ${bilibiliStreams.length}`);
