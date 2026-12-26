import fs from "node:fs";

const channelUrl = process.argv[2] || "https://www.youtube.com/@GawrGura/streams";
const outputPath = process.argv[3] || new URL("../data/streams.json", import.meta.url);
const maxPages = Number(process.env.MAX_PAGES || 15);

function extractObjectAfter(source, marker) {
  const markerIndex = source.indexOf(marker);
  if (markerIndex < 0) throw new Error(`找不到页面字段：${marker}`);
  const start = source.indexOf("{", markerIndex);
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') inString = true;
    else if (char === "{") depth += 1;
    else if (char === "}" && --depth === 0) return JSON.parse(source.slice(start, index + 1));
  }
  throw new Error(`字段没有完整 JSON：${marker}`);
}

function textValue(value) {
  return value?.content || value?.simpleText || value?.runs?.map((run) => run.text).join("") || "";
}

function findLiveTab(data) {
  const tabs = data.contents?.twoColumnBrowseResultsRenderer?.tabs || [];
  return tabs.find((tab) => tab.tabRenderer?.title === "Live") || tabs.find((tab) => tab.tabRenderer?.content?.richGridRenderer);
}

function extractLockups(value, result = []) {
  if (!value || typeof value !== "object") return result;
  if (value.lockupViewModel?.contentId && value.lockupViewModel?.metadata) result.push(value.lockupViewModel);
  for (const child of Object.values(value)) extractLockups(child, result);
  return result;
}

function findContinuationToken(value) {
  if (!value || typeof value !== "object") return null;
  if (value.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token) return value.continuationItemRenderer.continuationEndpoint.continuationCommand.token;
  for (const child of Object.values(value)) {
    const token = findContinuationToken(child);
    if (token) return token;
  }
  return null;
}

function parseViewCount(text) {
  const match = String(text || "").replace(/,/g, "").match(/([\d.]+)\s*([kmb])?/i);
  if (!match) return null;
  const scale = { k: 1e3, m: 1e6, b: 1e9 }[String(match[2] || "").toLowerCase()] || 1;
  return Math.round(Number(match[1]) * scale);
}

function parseDate(dateText) {
  const clean = String(dateText || "").replace(/^Streamed live on\s+/i, "").trim();
  const match = clean.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (match) {
    const months = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
    const month = months[match[2].slice(0, 3)];
    if (month) return `${match[3]}-${month}-${match[1].padStart(2, "0")}`;
  }
  return null;
}

async function getHtml(url) {
  const response = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 Gawr-Gura-Memories archival index" } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

const pageHtml = await getHtml(channelUrl);
const initialData = extractObjectAfter(pageHtml, "var ytInitialData =");
const tab = findLiveTab(initialData);
if (!tab) throw new Error("YouTube 直播页没有找到 Live 标签");

const lockups = extractLockups(tab.tabRenderer.content.richGridRenderer);
let continuation = findContinuationToken(tab.tabRenderer.content.richGridRenderer);
const apiKey = pageHtml.match(/INNERTUBE_API_KEY":"([^"]+)/)?.[1];
const clientVersion = pageHtml.match(/INNERTUBE_CLIENT_VERSION":"([^"]+)/)?.[1] || "2.20261222.00.00";
for (let page = 1; continuation && page < maxPages; page += 1) {
  const response = await fetch(`https://www.youtube.com/youtubei/v1/browse?key=${apiKey}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "user-agent": "Mozilla/5.0 Gawr-Gura-Memories archival index",
      "x-youtube-client-name": "1",
      "x-youtube-client-version": clientVersion,
    },
    body: JSON.stringify({ context: { client: { clientName: "WEB", clientVersion } }, continuation }),
  });
  if (!response.ok) throw new Error(`YouTube 分页请求失败：${response.status}`);
  const pageData = await response.json();
  const pageLockups = extractLockups(pageData);
  lockups.push(...pageLockups);
  continuation = findContinuationToken(pageData);
  console.log(`已读取 YouTube 分页 ${page}，新增 ${pageLockups.length} 条`);
}
const unique = [...new Map(lockups.map((item) => [item.contentId, item])).values()];
const streams = [];

async function importItem(item, index) {
  const metadata = item.metadata.lockupMetadataViewModel;
  const rows = metadata.metadata?.contentMetadataViewModel?.metadataRows || [];
  const parts = rows.flatMap((row) => row.metadataParts || []);
  const viewPart = parts.find((part) => /view/i.test(part.accessibilityLabel || "")) || parts[0];
  const duration = item.contentImage?.thumbnailViewModel?.overlays?.[0]?.thumbnailBottomOverlayViewModel?.badges?.[0]?.thumbnailBadgeViewModel?.text || null;
  const thumbnail = item.contentImage?.thumbnailViewModel?.image?.sources?.at(-1)?.url || `https://i.ytimg.com/vi/${item.contentId}/hq720.jpg`;
  let eventDate = null;
  let exactViews = parseViewCount(viewPart?.text?.content);
  try {
    const watchHtml = await getHtml(`https://www.youtube.com/watch?v=${item.contentId}`);
    const published = watchHtml.match(/"publishDate":\{"simpleText":"([^"]+)"/i)?.[1];
    eventDate = parseDate(published);
    const exactViewText = watchHtml.match(/"views":\{"simpleText":"([^"]+)"/i)?.[1];
    exactViews = parseViewCount(exactViewText) || exactViews;
  } catch (error) {
    console.warn(`无法读取 ${item.contentId} 的详情页：${error.message}`);
  }
  const stream = {
    id: item.contentId,
    title: textValue(metadata.title),
    scheduled_start: eventDate,
    actual_start: null,
    actual_end: null,
    date_precision: eventDate ? "day" : "unknown",
    duration,
    type: "直播",
    status: "youtube",
    view_count: exactViews,
    thumbnail,
    sources: [{ platform: "youtube", url: `https://www.youtube.com/watch?v=${item.contentId}`, label: "原始回放" }],
    notes: eventDate ? "来自 YouTube 公开 Live 页面，待补充准确开始时间和 Bilibili 替代来源。" : "已从 YouTube 公开 Live 页面识别，日期详情页暂时受限，待补充准确日期和 Bilibili 替代来源。",
  };
  console.log(`已读取 ${index + 1}/${unique.length} ${item.contentId}`);
  return stream;
}

for (let start = 0; start < unique.length; start += 6) {
  const batch = unique.slice(start, start + 6);
  streams.push(...await Promise.all(batch.map((item, offset) => importItem(item, start + offset))));
}

const existing = JSON.parse(fs.readFileSync(outputPath, "utf8"));
const existingMap = new Map((existing.streams || []).map((stream) => [stream.id, stream]));
const merged = streams.map((stream) => {
  const old = existingMap.get(stream.id) || {};
  const sources = [...(old.sources || []), ...(stream.sources || [])].filter((source, index, all) => source.url && all.findIndex((item) => item.url === source.url) === index);
  return { ...old, ...stream, sources };
});
for (const stream of existing.streams || []) if (!merged.some((item) => item.id === stream.id)) merged.push(stream);
merged.sort((a, b) => String(b.scheduled_start || "").localeCompare(String(a.scheduled_start || "")));

existing.meta = {
  ...existing.meta,
  channel_id: "UCoSrY_IQQVpmIRZ9Xf-y93g",
  collection_status: "seeded_visible_live_page",
  collection_note: `已导入 YouTube 公开 Live 页面当前可见的 ${streams.length} 条记录。完整历史需要继续分页并人工核对删档、会限和 Bilibili 回放。`,
  last_imported_at: new Date().toISOString(),
};
existing.streams = merged;
fs.writeFileSync(outputPath, `${JSON.stringify(existing, null, 2)}\n`);
console.log(`完成：写入 ${streams.length} 条新记录，当前总数 ${merged.length}`);
