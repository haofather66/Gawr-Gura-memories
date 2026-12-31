# Gawr Gura Memories

Gawr Gura 的历史直播档案站，收录直播事件、YouTube 与 Bilibili 回放、高播放量切片和 `#gawrt` 二创。

## 当前实现

- 纯静态网站，GitHub Pages 可直接发布
- 直播列表、搜索、状态筛选和排序
- 单场直播详情弹窗
- YouTube / Bilibili 多回放来源
- 统一时间线
- 二创与切片占位区
- `data/streams.json` 作为唯一数据入口

## 字体

主页与档案页面使用 Fredoka、霞鹜文楷（LXGW WenKai）和 Noto Sans SC。字体来源和 SIL Open Font License 1.1 说明见 `FONT-LICENSES.md`。

## 数据整理规则

- 以 YouTube 频道的直播事件为主线
- YouTube 可观看的直播统一归入“YouTube 公开”
- 会限和其他无法观看的直播统一归入“删档”
- 已删档的唱歌直播归入“歌回”，不再叠加“会限”标签
- Bilibili 只收录完整回放，分段、剪辑和切片不作为正式回放
- 初始关键词包含 `gura会限`、`gura删档歌回` 和 `gura歌回`
- 二创图片使用 `#gawrt`
- 切片使用直播前 7 天到直播后 30 天的扩展窗口，并优先保留高播放量作品

### Bilibili 回放来源

优先从长期整理 Gura 完整回放的 UP 主主页和合集批量核对，再用直播日期、标题、时长和原始直播 ID 交叉确认。当前已确认 `MYTH神话观测协会` 的月度生肉合集，并收录 3 场完整歌回。

## 添加直播

编辑 `data/streams.json`，在 `streams` 数组加入记录：

```json
{
  "id": "unique-id",
  "title": "直播标题",
  "scheduled_start": "2020-01-01T00:00:00Z",
  "actual_start": "2020-01-01T00:05:00Z",
  "actual_end": "2020-01-01T02:00:00Z",
  "duration": "1h 55m",
  "type": "直播",
  "status": "youtube",
  "sources": [
    { "platform": "youtube", "url": "https://www.youtube.com/watch?v=...", "label": "原始回放" },
    { "platform": "bilibili", "url": "https://www.bilibili.com/video/...", "label": "替代回放", "complete": true }
  ],
  "notes": ""
}
```

状态可以使用 `youtube`、`bilibili`、`deleted`、`confirmed` 或 `pending`。分类字段可以使用 `youtube`、`song` 或 `deleted`。

## 校验数据

仓库不需要安装依赖，直接运行：

```bash
node scripts/validate-data.mjs
```

## 导入公开 YouTube 直播页

可以用 Node 直接读取频道 Live 页面当前可见的直播，并合并到数据文件：

```bash
node scripts/import-youtube-page.mjs
node scripts/validate-data.mjs
```

这个脚本只导入公开页面能确认的记录。删档、会限和 Bilibili 替代回放仍然需要单独检索和人工确认。
A historical archive of Gawr Gura's streams, replays, clips, and fan works.
