import fs from "node:fs";

const file = new URL("../data/streams.json", import.meta.url);
const data = JSON.parse(fs.readFileSync(file, "utf8"));
const allowedStatuses = new Set(["youtube", "bilibili", "deleted", "member_only", "private", "confirmed", "pending"]);
const errors = [];
const ids = new Set();

if (!Array.isArray(data.streams)) errors.push("streams 必须是数组");
if (!Array.isArray(data.works)) errors.push("works 必须是数组");

for (const [index, stream] of (data.streams || []).entries()) {
  const label = `streams[${index}]`;
  if (!stream.id) errors.push(`${label} 缺少 id`);
  if (ids.has(stream.id)) errors.push(`${label} id 重复：${stream.id}`);
  ids.add(stream.id);
  if (!stream.title) errors.push(`${label} 缺少 title`);
  if (stream.status && !allowedStatuses.has(stream.status)) errors.push(`${label} status 无效：${stream.status}`);
  for (const source of stream.sources || []) {
    if (!source.platform) errors.push(`${label} 的来源缺少 platform`);
    if (source.url && !/^https?:\/\//.test(source.url)) errors.push(`${label} 的来源链接不是 HTTP(S)：${source.url}`);
  }
}

if (errors.length) {
  console.error(errors.map((error) => `✗ ${error}`).join("\n"));
  process.exit(1);
}

console.log(`✓ 数据通过校验：${data.streams.length} 场直播，${data.works.length} 条作品`);
