const DATA_URL = "data/streams.json";
const EMBEDDED_DATA = window.__GURA_ARCHIVE_DATA__ || null;
const STORAGE_KEYS = {
  favorite: "gura-memories-favorites",
  later: "gura-memories-watch-later",
  language: "gura-memories-language",
  character: "gura-memories-character",
};

const I18N = {
  zh: {
    navLabel: "主导航", navOverview: "主页", navStreams: "直播", navDisco: "歌曲", navVideos: "视频", navFanworks: "二创", navTimeline: "时间线", navMethod: "整理说明", brandSubtitle: "历史直播档案", footerText: "非官方粉丝档案 · 链接均指向原始平台",
    switchToEnglish: "切换到英文", switchToChinese: "切换到中文",
    heroEyebrow: "NO.00 · HOME", homeArchiveTitle: "Gawr Gura Memories", heroTitle: "Domo!! Sa-me desu!!",
    heroDedication: "献给所有的Chumbuds，以及全世界最可爱的小鲨鱼——Gura",
    heroText: "Gura 的生日是 6 月 20 日。这里整理她留下的直播、回放、视频和二创。",
    heroStreamsButton: "查看直播档案", heroTimelineButton: "查看时间线", heroMethodButton: "了解整理规则", heroProfileTitle: "Gawr Gura", heroProfileText: "Hololive EN 一期生 生日6月20日", heroImageMenu: "服装", heroImageOfficial: "官方图", heroImageOriginal: "经典鲨", heroImageCatshark: "猫鲨", heroImageAtlantis: "亚特兰蒂斯", heroImageNewYear: "正月服", heroImageUniform: "校服", heroImageWinter: "冬装", loadingLabel: "正在加载形象", archiveStatusLabel: "ARCHIVE STATUS", importedLabel: "已导入",
    statsLabel: "档案统计", statStreamsLabel: "直播事件", statStreamsNote: "按 YouTube 事件去重", statReplaysLabel: "已找到回放", statReplaysNote: "YouTube 或 Bilibili", statPendingLabel: "待确认", statPendingNote: "需要补充来源", statWorksLabel: "视频与二创", statWorksNote: "按规则逐步收录",
    streamsHeading: "直播档案", streamsDescription: "每场直播是一个独立事件，YouTube 和 Bilibili 回放作为不同来源归档。", openYoutube: "打开 Gura YouTube ↗", streamSearchPlaceholder: "搜索标题、平台或备注", categoryLabel: "分类", allOption: "全部", youtubeOption: "YouTube 公开", songOption: "歌回", deletedOption: "删档", pendingOption: "待确认", sortLabel: "排序", newestOption: "最新在前", oldestOption: "最早在前", gridButton: "宫格显示", listButton: "列表显示", savedLabel: "我的标记", favoriteLabel: "喜欢", laterLabel: "稍后观看",
    discoHeading: "歌曲", discoDescription: "收录 Gura YouTube 视频中的原创曲、翻唱和音乐合作。", discoSearchPlaceholder: "搜索歌曲、作者或类型", discoEmpty: "歌曲资料还没有加入", discoEmptyHelp: "已确认的 YouTube 歌曲视频会显示在这里。", songDatePending: "日期待确认", songOpen: "打开 YouTube ↗", videosHeading: "视频", videosDescription: "这里收录与直播相关的高播放量切片和其他视频。", videoFilterLabel: "视频筛选", videoSearchPlaceholder: "搜索视频、作者或标签",
    fanworksHeading: "二创", fanworksDescription: "这里收录使用 #gawrt 等标签的二创图片和其他粉丝作品。", fanworkFilterLabel: "二创筛选", fanworkSearchPlaceholder: "搜索作品、作者或标签",
    fromLabel: "从", toLabel: "到", timelineHeading: "统一时间线", timelineDescription: "直播事件、回放和后续内容会沿同一条时间线排列。", methodHeading: "整理说明", methodDescription: "这是一个静态历史档案站。数据先在本地整理，再发布到网站。", methodIndexTitle: "直播主索引", methodIndexText: "以 Gawr Gura YouTube 频道的第一场到最后一场直播作为活动范围，按直播事件去重。", methodReplayTitle: "回放补全", methodReplayText: "删档和会限优先搜索 Bilibili。使用“gura会限”“gura删档歌回”“gura歌回”等关键词寻找对应回放。", methodRelationTitle: "内容关联", methodRelationText: "切片使用直播前 7 天至直播后 30 天的扩展窗口。二创图片以 #gawrt 为主，并保留原推文链接。", dataStatusLabel: "当前数据状态",
    noStreams: "没有符合条件的直播", noStreamsHelp: "换一个关键词或筛选条件试试。", noStreamData: "直播档案正在建立", noStreamDataHelp: "把已确认的直播写入 data/streams.json，这里会自动显示。", noTimeline: "时间线还没有事件", noTimelineHelp: "直播资料加入后，直播事件会按时间出现在这里。", noWorks: "没有符合条件的作品", noWorksHelp: "换一个关键词、类型或日期范围试试。", noVideoData: "视频将在直播档案后加入", noFanworkData: "二创作品将在整理后加入", noWorksDataHelp: "切片优先保留每场播放量较高的作品，二创图片使用 #gawrt。", openOriginal: "打开原作 ↗", noName: "未命名作品", authorPending: "作者待确认", timePending: "时长待确认", replaySources: "个回放来源", openStream: "打开直播 ↗", noReplay: "暂无可用回放链接", streamIntro: "直播简介", notes: "资料备注", sameGame: "同游戏其他场次", time: "时间", duration: "时长", views: "观看量", replayCount: "回放来源", game: "游戏", currentStream: "当前场次", statusPublic: "YouTube 公开", statusDeleted: "删档", statusSong: "歌回", statusConfirmed: "已确认", statusBilibili: "Bilibili 已找回", statusPending: "待确认", streamType: "直播", detailBack: "← 返回直播列表", expandCover: "展开完整封面 ↓", collapseCover: "收起封面 ↑", importedStatus: (count) => `${count} 场已收录`, pendingStatus: (pending, dates) => `${pending} 场仍需补充来源，${dates} 场日期待核实。`, completeStatus: (dates) => `${dates} 场日期待核实，首场已校正为 2020-09-13。`, dataNote: (total, bilibili, uploaders, works) => `YouTube 公开直播已整理完成。当前收录 ${total} 场直播，其中 ${bilibili} 场为 Bilibili 完整歌回，来源 UP 主 ${uploaders} 个，视频与二创 ${works} 条。`, emptyData: "暂无直播数据。将数据写入 data/streams.json 后，页面会自动渲染。",
  },
  en: {
    navLabel: "Main navigation", navOverview: "Home", navStreams: "Stream", navDisco: "Disco", navVideos: "Clips", navFanworks: "Arts", navTimeline: "Events", navMethod: "About the archive", brandSubtitle: "Historical stream archive", footerText: "Unofficial fan archive · Links point to original platforms",
    switchToEnglish: "Switch to English", switchToChinese: "切换到中文",
    heroEyebrow: "NO.00 · HOME", homeArchiveTitle: "Gawr Gura Memories", heroTitle: "Domo!! Sa-me desu!!",
    heroDedication: "Dedicated to all Chumbuds and the cutest little shark in the whole wide world — Gura",
    heroText: "Gura’s birthday is June 20. This archive keeps her streams, replays, videos and fan works together.",
    heroStreamsButton: "Browse streams", heroTimelineButton: "View timeline", heroMethodButton: "Archive method", heroProfileTitle: "Gawr Gura", heroProfileText: "Hololive EN 1st Generation Birthday 20 June", heroImageMenu: "Outfit", heroImageOfficial: "Official", heroImageOriginal: "Original", heroImageCatshark: "Catshark", heroImageAtlantis: "Atlantis", heroImageNewYear: "New year", heroImageUniform: "Uniform", heroImageWinter: "Winter", loadingLabel: "Loading outfit", archiveStatusLabel: "ARCHIVE STATUS", importedLabel: "Imported",
    statsLabel: "Archive statistics", statStreamsLabel: "Stream events", statStreamsNote: "Deduplicated by YouTube event", statReplaysLabel: "Replays found", statReplaysNote: "YouTube or Bilibili", statPendingLabel: "Pending", statPendingNote: "Sources still needed", statWorksLabel: "Videos and fan works", statWorksNote: "Collected by the archive rules",
    streamsHeading: "Stream archive", streamsDescription: "Each stream is one event. YouTube and Bilibili replays are kept as separate sources.", openYoutube: "Open Gura YouTube ↗", streamSearchPlaceholder: "Search titles, platforms or notes", categoryLabel: "Category", allOption: "All", youtubeOption: "Public on YouTube", songOption: "Karaoke", deletedOption: "Deleted", pendingOption: "Pending", sortLabel: "Sort", newestOption: "Newest first", oldestOption: "Oldest first", gridButton: "Grid view", listButton: "List view", savedLabel: "My marks", favoriteLabel: "Favorite", laterLabel: "Watch later",
    discoHeading: "Disco", discoDescription: "Original songs, covers and music collaborations from Gura's YouTube videos.", discoSearchPlaceholder: "Search songs, creators or types", discoEmpty: "No song records yet", discoEmptyHelp: "Confirmed YouTube song videos will appear here.", songDatePending: "Date pending", songOpen: "Open YouTube ↗", videosHeading: "Clips", videosDescription: "High-view clips and other videos related to Gura's streams.", videoFilterLabel: "Clip filters", videoSearchPlaceholder: "Search clips, creators or tags",
    fanworksHeading: "Fan works", fanworksDescription: "Fan art and other works collected through tags such as #gawrt.", fanworkFilterLabel: "Fan work filters", fanworkSearchPlaceholder: "Search works, creators or tags",
    fromLabel: "From", toLabel: "To", timelineHeading: "Unified timeline", timelineDescription: "Streams, replays and related content appear on one timeline.", methodHeading: "Archive method", methodDescription: "This is a static historical archive. Data is organized locally before publication.", methodIndexTitle: "Stream index", methodIndexText: "The archive covers Gawr Gura's YouTube activity from the first to the last identified stream, with one record per event.", methodReplayTitle: "Replay recovery", methodReplayText: "Deleted and member-only streams are searched on Bilibili with terms such as gura karaoke and Gura archive.", methodRelationTitle: "Content links", methodRelationText: "Clips use a wider window from seven days before to thirty days after a stream. Fan art keeps its original post link.", dataStatusLabel: "Current data status",
    noStreams: "No matching streams", noStreamsHelp: "Try another keyword or filter.", noStreamData: "The stream archive is being built", noStreamDataHelp: "Confirmed streams will appear here after they are added to data/streams.json.", noTimeline: "No timeline events yet", noTimelineHelp: "Stream events will appear here after archive data is added.", noWorks: "No matching works", noWorksHelp: "Try another keyword, type or date range.", noVideoData: "Videos will be added after the stream archive", noFanworkData: "Fan works will appear as they are collected", noWorksDataHelp: "High-view clips are prioritized, while fan art uses #gawrt.", openOriginal: "Open original ↗", noName: "Untitled work", authorPending: "Creator unknown", timePending: "Length unknown", replaySources: " replay source(s)", openStream: "Open stream ↗", noReplay: "No replay link available", streamIntro: "Stream description", notes: "Archive notes", sameGame: "Other streams in this game", time: "Date", duration: "Length", views: "Views", replayCount: "Replay sources", game: "Game", currentStream: "Current stream", statusPublic: "Public on YouTube", statusDeleted: "Deleted", statusSong: "Karaoke", statusConfirmed: "Confirmed", statusBilibili: "Recovered on Bilibili", statusPending: "Pending", streamType: "Stream", detailBack: "← Back to stream list", expandCover: "Show full cover ↓", collapseCover: "Collapse cover ↑", importedStatus: (count) => `${count} archived`, pendingStatus: (pending, dates) => `${pending} still need sources, and ${dates} need date checks.`, completeStatus: (dates) => `${dates} dates still need checking. The first stream is corrected to 2020-09-13.`, dataNote: (total, bilibili, uploaders, works) => `Public YouTube streams are organized. ${total} streams are recorded, including ${bilibili} complete Bilibili karaoke replays from ${uploaders} uploaders, plus ${works} videos and fan works.`, emptyData: "No stream data yet. Add records to data/streams.json and the page will render them.",
  },
};

const state = {
  data: { meta: {}, streams: [], works: [], songs: [] },
  page: new URLSearchParams(window.location.search).get("page") || "home",
  lang: localStorage.getItem(STORAGE_KEYS.language) === "en" ? "en" : "zh",
  query: "",
  status: "all",
  marked: "all",
  sort: "desc",
  view: "list",
  workQuery: "",
  workType: "all",
  workFrom: "",
  workTo: "",
  workSort: "desc",
  discoQuery: "",
  discoSort: "desc",
  videoQuery: "",
  videoFrom: "",
  videoTo: "",
  videoSort: "desc",
  fanworkQuery: "",
  fanworkFrom: "",
  fanworkTo: "",
  fanworkSort: "desc",
  saved: { favorite: new Set(), later: new Set() },
  highlightedStreamId: null,
};

const $ = (selector) => document.querySelector(selector);

function t(key, ...args) {
  const value = I18N[state.lang]?.[key] ?? I18N.zh[key] ?? key;
  return typeof value === "function" ? value(...args) : value;
}

function applyLanguage() {
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attribute, key] = pair.split(":");
      if (attribute && key) element.setAttribute(attribute.trim(), t(key.trim()));
    });
  });
  const toggle = $("#lang-toggle");
  if (toggle) {
    toggle.textContent = state.lang === "en" ? "中文" : "EN";
    toggle.setAttribute("aria-label", t(state.lang === "en" ? "switchToChinese" : "switchToEnglish"));
  }
  syncHeroCharacterMenu();
  renderStats();
  renderStreams();
  renderTimeline();
  renderVideos();
  renderFanworks();
  renderDisco();
  applyPageView();
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  }[char]));
}

function thumbnailUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    if (/\.hdslb\.com$/i.test(url.hostname)) {
      return `https://wsrv.nl/?url=${encodeURIComponent(url.href)}`;
    }
    return url.href;
  } catch {
    return value;
  }
}
function formatDate(value, includeTime = false) {
  if (!value) return "时间待确认";
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(String(value));
  const timezone = state.data.meta?.timezone || "Asia/Singapore";
  // Date-only records are already archive-local calendar dates. Parsing them at
  // noon in the archive timezone prevents a UTC conversion from moving them to
  // the following day.
  const date = new Date(dateOnly ? `${value}T12:00:00+08:00` : value);
  if (Number.isNaN(date.getTime())) return value;
  const locale = state.lang === "en" ? "en-US" : "zh-CN";
  if (includeTime && dateOnly) return new Intl.DateTimeFormat(locale, { timeZone: timezone, year: "numeric", month: "short", day: "numeric" }).format(date);
  return new Intl.DateTimeFormat(locale, includeTime
    ? { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }
    : { timeZone: timezone, year: "numeric", month: "short", day: "numeric" }).format(date);
}

function statusLabel(stream) {
  const status = stream.status || "pending";
  const category = stream.category || (status === "youtube" || status === "confirmed" ? "youtube" : ["deleted", "member_only", "private"].includes(status) ? "deleted" : "");
  if (category === "song") return [t("statusSong"), "song"];
  if (category === "deleted") return [t("statusDeleted"), "deleted"];
  if (category === "youtube") return [t("statusPublic"), ""];
  if (status === "confirmed") return [t("statusConfirmed"), ""];
  if (status === "youtube") return [t("statusPublic"), ""];
  if (status === "bilibili") return [t("statusBilibili"), "bilibili"];
  if (["deleted", "member_only", "private"].includes(status)) return [t("statusDeleted"), "deleted"];
  return [t("statusPending"), "pending"];
}

function streamTypeLabel(stream) {
  const category = stream.category || "";
  if (category === "song" || stream.type === "歌回") return t("statusSong");
  if (category === "deleted" || ["deleted", "member_only", "private"].includes(stream.status)) return t("statusDeleted");
  if (stream.type === "直播" || stream.type === "stream") return t("streamType");
  return stream.type || t("streamType");
}

function statusMatches(stream, filter) {
  if (filter === "all") return true;
  const category = stream.category || (stream.status === "youtube" || stream.status === "confirmed" ? "youtube" : ["deleted", "member_only", "private"].includes(stream.status) ? "deleted" : "");
  if (filter === "youtube") return category === "youtube";
  if (filter === "song") return category === "song";
  if (filter === "deleted") return category === "deleted";
  if (filter === "pending") return !stream.status || stream.status === "pending";
  if (filter === "bilibili") return Boolean(stream.sources?.some((source) => source.platform === "bilibili" && source.url));
  return stream.status === filter;
}

function markedMatches(stream) {
  return state.marked === "all" || state.saved[state.marked].has(stream.id);
}

function streamSortValue(stream) {
  return stream.actual_start || stream.ordering_timestamp || stream.scheduled_start || 0;
}

function streamDateValue(stream) {
  return stream.scheduled_start || stream.actual_start;
}

function streamSeriesKey(stream) {
  const value = stream.series_id || stream.game;
  return value ? String(value).trim().toLowerCase() : "";
}

function relatedStreamsFor(stream) {
  const key = streamSeriesKey(stream);
  if (!key) return [];
  return state.data.streams
    .filter((item) => item.id !== stream.id && streamSeriesKey(item) === key)
    .sort((a, b) => new Date(streamSortValue(a)) - new Date(streamSortValue(b)));
}

function primarySourceFor(stream) {
  const sources = (stream.sources || []).filter((source) => source && source.url);
  return sources.find((source) => source.platform === "youtube")
    || sources.find((source) => source.platform === "bilibili")
    || sources[0]
    || null;
}

function loadSaved() {
  Object.entries(STORAGE_KEYS).forEach(([kind, key]) => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      state.saved[kind] = new Set(Array.isArray(value) ? value.filter((id) => typeof id === "string") : []);
    } catch {
      state.saved[kind] = new Set();
    }
  });
}

function persistSaved(kind) {
  try {
    localStorage.setItem(STORAGE_KEYS[kind], JSON.stringify([...state.saved[kind]]));
  } catch {
    // Private browsing can disable localStorage. The current page still keeps the mark in memory.
  }
}

function renderSavedControls() {
  const favoriteCount = state.saved.favorite.size;
  const laterCount = state.saved.later.size;
  $("#favorites-count").textContent = favoriteCount;
  $("#later-count").textContent = laterCount;
  [
    ["favorites-filter", "favorite"],
    ["later-filter", "later"],
  ].forEach(([id, kind]) => {
    const button = $(`#${id}`);
    button.classList.toggle("is-active", state.marked === kind);
    button.setAttribute("aria-pressed", String(state.marked === kind));
  });

  const jumpList = $("#saved-jump-list");
  const markedStreams = state.data.streams
    .filter((stream) => state.saved.favorite.has(stream.id) || state.saved.later.has(stream.id))
    .sort((a, b) => new Date(streamSortValue(b)) - new Date(streamSortValue(a)));
  if (!markedStreams.length) {
    jumpList.hidden = true;
    jumpList.innerHTML = "";
    return;
  }
  jumpList.hidden = false;
  jumpList.innerHTML = `<span class="saved-jump-label">${state.lang === "en" ? "Marked streams · click to locate in the full list" : "已标记直播 · 点击条目定位到完整直播列表"}</span><div class="saved-jump-items">${markedStreams.map((stream) => {
    const marks = [
      state.saved.favorite.has(stream.id) ? "♥ 喜欢" : "",
      state.saved.later.has(stream.id) ? "◷ 稍后" : "",
    ].filter(Boolean).join(" · ");
    const date = formatDate(streamDateValue(stream));
    return `<button class="saved-jump" type="button" data-jump-id="${escapeHtml(stream.id)}"><span>${escapeHtml(marks)} · ${escapeHtml(date)}</span>${escapeHtml(stream.title || t("streamType"))}<small>${state.lang === "en" ? "Locate in full list ↗" : "定位到完整列表 ↗"}</small></button>`;
  }).join("")}</div>`;
  jumpList.querySelectorAll("[data-jump-id]").forEach((button) => button.addEventListener("click", () => jumpToStream(button.dataset.jumpId)));
}

function toggleSaved(kind, id) {
  const collection = state.saved[kind];
  if (collection.has(id)) collection.delete(id);
  else collection.add(id);
  persistSaved(kind);
  renderStreams();
}

function jumpToStream(id) {
  state.marked = "all";
  state.query = "";
  state.status = "all";
  $("#stream-search").value = "";
  $("#stream-status").value = "all";
  const viewToggle = $("#stream-view-toggle");
  viewToggle.setAttribute("aria-pressed", String(state.view === "grid"));
  viewToggle.textContent = state.view === "grid" ? t("listButton") : t("gridButton");
  renderStreams();
  requestAnimationFrame(() => {
    const target = document.getElementById(`stream-card-${id}`);
    if (!target) return;
    state.highlightedStreamId = id;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.add("is-target");
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });
}

function updateBackToTopButton() {
  const button = $("#back-to-top");
  if (button) button.hidden = window.scrollY < 480;
}

function updateHeaderState() {
  document.body.classList.toggle("is-scrolled", window.scrollY > 80);
}

function syncHeroCharacterMenu() {
  const current = $("#hero-character-current");
  const active = document.querySelector(".hero-image-option.is-active");
  if (current && active) current.textContent = active.textContent;
}

function bindHeroCharacterSwitcher() {
  const image = $("#hero-character");
  const stage = document.querySelector(".hero-character-stage");
  const menu = document.querySelector(".hero-character-menu");
  const options = [...document.querySelectorAll("[data-character-src]")];
  if (!image || !options.length) return;
  const applyCharacter = (option) => {
    const src = option.dataset.characterSrc;
    const name = option.dataset.characterName || "Gawr Gura";
    if (!src) return;
    image.alt = `Gawr Gura ${name}`;
    options.forEach((item) => {
      const active = item === option;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    syncHeroCharacterMenu();
    if (stage) stage.classList.add("is-loading");
    const preload = new Image();
    const finish = () => {
      image.src = src;
      image.classList.toggle("is-official", name === "Official");
      if (stage) stage.classList.remove("is-loading");
    };
    preload.onload = finish;
    preload.onerror = finish;
    preload.src = src;
    try { localStorage.setItem(STORAGE_KEYS.character, src); } catch { /* keep in memory */ }
    if (menu) menu.open = false;
  };
  let saved = "";
  try { saved = localStorage.getItem(STORAGE_KEYS.character) || ""; } catch { /* keep default */ }
  const initial = options.find((option) => option.dataset.characterSrc === saved) || options[0];
  applyCharacter(initial);
  options.forEach((option) => option.addEventListener("click", () => applyCharacter(option)));
}

function streamMatches(stream) {
  const haystack = [stream.title, stream.notes, stream.type, ...(stream.tags || [])].join(" ").toLowerCase();
  return haystack.includes(state.query.toLowerCase()) && statusMatches(stream, state.status) && markedMatches(stream);
}

function renderStats() {
  const streams = state.data.streams;
  const works = state.data.works || [];
  const replayCount = streams.filter((stream) => stream.sources?.some((source) => source.url)).length;
  const bilibiliStreams = streams.filter((stream) => stream.status === "bilibili");
  const bilibiliUploaderCount = new Set(bilibiliStreams.flatMap((stream) => stream.sources || []).map((source) => source.uploader).filter(Boolean)).size;
  const pendingCount = streams.filter((stream) => !stream.status || stream.status === "pending").length;
  const datePendingCount = streams.filter((stream) => !(stream.actual_start || stream.scheduled_start)).length;
  const confirmedCount = streams.filter((stream) => ["confirmed", "youtube", "bilibili"].includes(stream.status)).length;
  const total = streams.length;
  [["#stat-streams", total], ["#stat-replays", replayCount], ["#stat-pending", pendingCount], ["#stat-works", works.length], ["#progress-label", `${confirmedCount} / ${total}`]].forEach(([selector, value]) => {
    const element = $(selector);
    if (element) element.textContent = value;
  });
  const progress = $("#progress-fill");
  if (progress) progress.style.width = total ? `${Math.round((confirmedCount / total) * 100)}%` : "0%";
  const archiveStatus = $("#archive-status");
  if (archiveStatus) archiveStatus.textContent = total ? t("importedStatus", confirmedCount) : (state.lang === "en" ? "Ready to archive" : "准备收录");
  const archiveSubtitle = $("#archive-subtitle");
  if (archiveSubtitle) archiveSubtitle.textContent = total
    ? (pendingCount ? t("pendingStatus", pendingCount, datePendingCount) : t("completeStatus", datePendingCount))
    : (state.lang === "en" ? "Build the stream index first, then complete each replay source." : "先建立直播主索引，再逐场补齐回放。");
  const dataNote = $("#data-note");
  if (dataNote) dataNote.textContent = total
    ? t("dataNote", total, bilibiliStreams.length, bilibiliUploaderCount, works.length)
    : t("emptyData");
}

function renderStreams() {
  const list = $("#stream-list");
  renderSavedControls();
  list.classList.toggle("is-grid", state.view === "grid");
  const streams = state.data.streams.filter(streamMatches).sort((a, b) => {
    const aTime = new Date(streamSortValue(a)).getTime();
    const bTime = new Date(streamSortValue(b)).getTime();
    if (aTime !== bTime) return state.sort === "asc" ? aTime - bTime : bTime - aTime;
    return String(a.id).localeCompare(String(b.id));
  });
  if (!streams.length) {
    list.innerHTML = `<div class="empty-state"><strong>${state.data.streams.length ? t("noStreams") : t("noStreamData")}</strong><p>${state.data.streams.length ? t("noStreamsHelp") : t("noStreamDataHelp")}</p></div>`;
    return;
  }
  list.innerHTML = streams.map((stream) => {
    const [label, className] = statusLabel(stream);
    const replayCount = (stream.sources || []).filter((source) => source.url).length;
    const primarySource = primarySourceFor(stream);
    const favorite = state.saved.favorite.has(stream.id);
    const later = state.saved.later.has(stream.id);
    const highlighted = state.highlightedStreamId === stream.id ? " is-target" : "";
    return `<article class="stream-card${highlighted}" id="stream-card-${escapeHtml(stream.id)}" data-id="${escapeHtml(stream.id)}">
      <div class="stream-thumb">${stream.thumbnail ? `<img src="${escapeHtml(thumbnailUrl(stream.thumbnail))}" alt="${escapeHtml(stream.title || t("streamType"))}" loading="lazy" referrerpolicy="no-referrer" />` : `<span>GURA</span>`}</div>
      <div class="stream-card-body"><div class="stream-date">${escapeHtml(formatDate(streamDateValue(stream)))}<small>${escapeHtml(streamTypeLabel(stream))}</small></div>
      <div><h3 class="stream-title">${escapeHtml(stream.title || t("streamType"))}</h3><div class="stream-meta"><span>${escapeHtml(stream.duration || t("timePending"))}</span>${stream.view_count ? `<span>${escapeHtml(new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(stream.view_count))} ${state.lang === "en" ? "views" : "次观看"}</span>` : ""}<span>${replayCount} ${t("replaySources")}</span></div></div></div>
      <div class="stream-card-side"><span class="status-chip ${className}">${escapeHtml(label)} <span aria-hidden="true">›</span></span>${primarySource ? `<a class="stream-open-link" href="${escapeHtml(primarySource.url)}" target="_blank" rel="noreferrer" data-external-link>${t("openStream")}</a>` : ""}<div class="stream-actions" role="group" aria-label="${escapeHtml(state.lang === "en" ? "Stream marks" : "直播标记")}"><button class="stream-action ${favorite ? "is-active favorite" : ""}" type="button" data-mark-action="favorite" aria-pressed="${favorite}" title="${favorite ? (state.lang === "en" ? "Remove favorite" : "取消喜欢") : (state.lang === "en" ? "Add favorite" : "标记喜欢")}"><span aria-hidden="true">♥</span><span class="sr-only">${favorite ? (state.lang === "en" ? "Remove favorite" : "取消喜欢") : (state.lang === "en" ? "Add favorite" : "标记喜欢")}</span></button><button class="stream-action ${later ? "is-active later" : ""}" type="button" data-mark-action="later" aria-pressed="${later}" title="${later ? (state.lang === "en" ? "Remove watch later" : "移除稍后观看") : (state.lang === "en" ? "Add to watch later" : "加入稍后观看")}"><span aria-hidden="true">◷</span><span class="sr-only">${later ? (state.lang === "en" ? "Remove watch later" : "移除稍后观看") : (state.lang === "en" ? "Add to watch later" : "加入稍后观看")}</span></button></div></div>
    </article>`;
  }).join("");
  list.querySelectorAll(".stream-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-mark-action]")) return;
      if (state.highlightedStreamId === card.dataset.id) {
        state.highlightedStreamId = null;
        card.classList.remove("is-target");
      }
      openStream(card.dataset.id);
    });
    card.querySelectorAll("[data-mark-action]").forEach((button) => button.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleSaved(button.dataset.markAction, card.dataset.id);
    }));
    card.querySelectorAll("[data-external-link]").forEach((link) => link.addEventListener("click", (event) => event.stopPropagation()));
  });
}

function renderTimeline() {
  const list = $("#timeline-list");
  const events = [...(state.data.meta?.timeline_events || [])]
    .filter((event) => event.featured !== false)
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));
  if (!events.length) {
    list.innerHTML = `<div class="empty-state"><strong>${t("noTimeline")}</strong><p>${t("noTimelineHelp")}</p></div>`;
    return;
  }
  list.innerHTML = events.map((event) => {
    const title = state.lang === "en" ? (event.title_en || event.title_zh) : (event.title_zh || event.title_en);
    return `<article class="timeline-item"><div class="timeline-date">${escapeHtml(formatDate(event.date))}</div><a class="timeline-body timeline-event-card" href="#timeline-event=${encodeURIComponent(event.id)}"><span class="timeline-dot"></span><h3>${escapeHtml(title || t("streamType"))}</h3></a></article>`;
  }).join("");
}

function renderLegacyWorks() {
  const list = $("#works-list");
  const query = state.workQuery.toLowerCase();
  const works = (state.data.works || []).filter((work) => {
    const haystack = [work.title, work.creator, work.type, ...(work.tags || [])].join(" ").toLowerCase();
    const date = String(work.published_at || "");
    return haystack.includes(query)
      && (state.workType === "all" || (work.type || "other") === state.workType)
      && (!state.workFrom || date >= state.workFrom)
      && (!state.workTo || date <= state.workTo);
  }).sort((a, b) => {
    const aDate = new Date(a.published_at || 0).getTime();
    const bDate = new Date(b.published_at || 0).getTime();
    return state.workSort === "asc" ? aDate - bDate : bDate - aDate;
  });
  if (!works.length) {
    list.innerHTML = `<div class="empty-state"><strong>${state.data.works?.length ? "没有符合条件的作品" : "二创和切片将在直播档案后加入"}</strong><p>${state.data.works?.length ? "换一个关键词、类型或日期范围试试。" : "二创图片使用 #gawrt，切片优先保留每场播放量较高的作品。"}</p></div>`;
    return;
  }
  list.innerHTML = works.map((work) => {
    const details = [work.creator || "作者待确认", formatDate(work.published_at), work.view_count ? `${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(work.view_count)} 次观看` : ""].filter(Boolean).join(" · ");
    const content = `<span class="work-type">${escapeHtml(work.type || "FAN WORK")}</span><h3>${escapeHtml(work.title || "未命名作品")}</h3><p>${escapeHtml(details)}</p>`;
    return work.url ? `<a class="work-card" href="${escapeHtml(work.url)}" target="_blank" rel="noreferrer">${content}<span class="work-open">打开原作 ↗</span></a>` : `<article class="work-card">${content}</article>`;
  }).join("");
}

function workKind(work) {
  const type = String(work.type || "").toLowerCase();
  return type.includes("切片") || type.includes("视频") || type.includes("clip") || type.includes("video") ? "video" : "fanwork";
}

function renderWorkCollection(kind, listSelector, query, from, to, sort) {
  const list = $(listSelector);
  if (!list) return;
  const normalizedQuery = query.toLowerCase();
  const works = (state.data.works || []).filter((work) => {
    const haystack = [work.title, work.creator, work.type, ...(work.tags || [])].join(" ").toLowerCase();
    const date = String(work.published_at || "");
    return workKind(work) === kind && haystack.includes(normalizedQuery)
      && (!from || date >= from) && (!to || date <= to);
  }).sort((a, b) => {
    const aDate = new Date(a.published_at || 0).getTime();
    const bDate = new Date(b.published_at || 0).getTime();
    return sort === "asc" ? aDate - bDate : bDate - aDate;
  });
  if (!works.length) {
    const hasWorks = (state.data.works || []).some((work) => workKind(work) === kind);
    const title = hasWorks ? t("noWorks") : (kind === "video" ? t("noVideoData") : t("noFanworkData"));
    list.innerHTML = `<div class="empty-state"><strong>${title}</strong><p>${hasWorks ? t("noWorksHelp") : t("noWorksDataHelp")}</p></div>`;
    return;
  }
  list.innerHTML = works.map((work) => {
    const details = [work.creator || t("authorPending"), formatDate(work.published_at), work.view_count ? `${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(work.view_count)} ${state.lang === "en" ? "views" : "次观看"}` : ""].filter(Boolean).join(" · ");
    const content = `<span class="work-type">${escapeHtml(work.type || (kind === "video" ? "VIDEO" : "FAN WORK"))}</span><h3>${escapeHtml(work.title || t("noName"))}</h3><p>${escapeHtml(details)}</p>`;
    return work.url ? `<a class="work-card" href="${escapeHtml(work.url)}" target="_blank" rel="noreferrer">${content}<span class="work-open">${t("openOriginal")}</span></a>` : `<article class="work-card">${content}</article>`;
  }).join("");
}

function renderVideos() {
  renderWorkCollection("video", "#videos-list", state.videoQuery, state.videoFrom, state.videoTo, state.videoSort);
}

function renderFanworks() {
  renderWorkCollection("fanwork", "#fanworks-list", state.fanworkQuery, state.fanworkFrom, state.fanworkTo, state.fanworkSort);
}

function renderDisco() {
  const list = $("#disco-list");
  if (!list) return;
  const query = (state.discoQuery || "").toLowerCase();
  const songs = (state.data.songs || []).filter((song) => {
    const haystack = [song.title, song.kind, song.source].join(" ").toLowerCase();
    return haystack.includes(query);
  }).sort((a, b) => {
    const aDate = a.published_at ? new Date(a.published_at).getTime() : 0;
    const bDate = b.published_at ? new Date(b.published_at).getTime() : 0;
    if (!aDate && !bDate) return String(a.title || "").localeCompare(String(b.title || ""));
    if (!aDate) return 1;
    if (!bDate) return -1;
    return state.discoSort === "asc" ? aDate - bDate : bDate - aDate;
  });
  if (!songs.length) {
    list.innerHTML = `<div class="empty-state"><strong>${escapeHtml(state.data.songs?.length ? t("noWorks") : t("discoEmpty"))}</strong><p>${escapeHtml(state.data.songs?.length ? t("noWorksHelp") : t("discoEmptyHelp"))}</p></div>`;
    return;
  }
  list.innerHTML = songs.map((song) => {
    const date = song.published_at ? formatDate(song.published_at) : t("songDatePending");
    const image = song.thumbnail ? `<img src="${escapeHtml(thumbnailUrl(song.thumbnail))}" alt="${escapeHtml(song.title || "Gura song")}" loading="lazy" referrerpolicy="no-referrer" />` : `<span aria-hidden="true">GURA</span>`;
    return `<a class="disco-card" href="${escapeHtml(song.url)}" target="_blank" rel="noreferrer">
      <div class="disco-thumb">${image}</div>
      <div class="disco-card-body"><span class="work-type">${escapeHtml(song.kind || "Song")}</span><h3>${escapeHtml(song.title || t("noName"))}</h3><p>${escapeHtml(date)} · ${escapeHtml(song.source || "YouTube")}</p><span class="work-open">${t("songOpen")}</span></div>
    </a>`;
  }).join("");
}

function timelineEventStreams(event) {
  const ids = [...new Set([...(event.related_stream_ids || []), event.stream_id].filter(Boolean))];
  return ids.map((id) => state.data.streams.find((stream) => stream.id === id)).filter(Boolean);
}

function openTimelineEvent(id, updateHash = true) {
  const event = (state.data.meta?.timeline_events || []).find((item) => item.id === id);
  if (!event) return;
  const detailPage = $("#stream-detail-page");
  if (updateHash) {
    const nextHash = `#timeline-event=${encodeURIComponent(id)}`;
    if (location.hash !== nextHash) {
      location.hash = nextHash;
      return;
    }
  }
  const title = state.lang === "en" ? (event.title_en || event.title_zh) : (event.title_zh || event.title_en);
  const description = state.lang === "en" ? (event.description_en || event.description_zh) : (event.description_zh || event.description_en);
  const dateNote = state.lang === "en" ? event.date_note_en : event.date_note_zh;
  const related = timelineEventStreams(event);
  const sourceLink = event.source_url ? `<a href="${escapeHtml(event.source_url)}" target="_blank" rel="noreferrer">${escapeHtml(event.source_label || (state.lang === "en" ? "Open source ↗" : "查看来源 ↗"))}</a>` : "";
  const relatedMarkup = related.length
    ? `<section class="detail-related"><h2>${state.lang === "en" ? "Related streams" : "有关的直播"}</h2><div class="detail-related-list">${related.map((stream) => { const [label, className] = statusLabel(stream); return `<a class="detail-related-item" href="#stream=${encodeURIComponent(stream.id)}"><div class="detail-related-thumb">${stream.thumbnail ? `<img src="${escapeHtml(thumbnailUrl(stream.thumbnail))}" alt="${escapeHtml(stream.title || t("streamType"))}" loading="lazy" referrerpolicy="no-referrer" />` : `<span>GURA</span>`}</div><div class="detail-related-info"><span>${escapeHtml(formatDate(streamDateValue(stream)))}</span><strong>${escapeHtml(stream.title || t("streamType"))}</strong><small>${escapeHtml(stream.duration || t("timePending"))}</small></div><span class="status-chip ${className}">${escapeHtml(label)} <span aria-hidden="true">›</span></span></a>`; }).join("")}</div></section>`
    : `<section class="detail-related"><h2>${state.lang === "en" ? "Related streams" : "有关的直播"}</h2><p class="muted">${state.lang === "en" ? "No dedicated stream has been linked to this milestone yet." : "这个节点暂时没有可直接关联的专场直播。"}</p></section>`;
  detailPage.innerHTML = `<div class="stream-detail-shell">
    <a class="detail-back" href="index.html?page=timeline">${state.lang === "en" ? "← Back to timeline" : "← 返回时间线"}</a>
    <article class="stream-detail-card timeline-event-detail">
      <div class="stream-detail-content">
        <p class="detail-kicker">TIMELINE EVENT</p>
        <h1 class="detail-title">${escapeHtml(title || t("streamType"))}</h1>
        <div class="detail-facts"><div><span>${t("time")}</span><strong>${escapeHtml(formatDate(event.date))}</strong></div></div>
        <section class="detail-note"><h2>${t("streamIntro")}</h2><p>${escapeHtml(description || "")}${dateNote ? `\n${escapeHtml(dateNote)}` : ""}</p></section>
        ${sourceLink ? `<div class="detail-links">${sourceLink}</div>` : ""}
        ${relatedMarkup}
      </div>
    </article>
  </div>`;
  $("main").hidden = true;
  detailPage.hidden = false;
  document.title = `${title || "时间线事件"} · Gawr Gura Memories`;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function showArchive() {
  $("main").hidden = false;
  $("#stream-detail-page").hidden = true;
  applyPageView();
}

function applyPageView() {
  const page = ["home", "streams", "disco", "videos", "fanworks", "timeline", "method"].includes(state.page) ? state.page : "home";
  state.page = page;
  const isHome = page === "home";
  document.querySelectorAll("[data-view]").forEach((section) => {
    const shouldShow = isHome ? section.dataset.view === "overview" : section.dataset.view === page;
    const shouldHide = !shouldShow;
    section.hidden = shouldHide;
    section.style.display = shouldHide ? "none" : "";
  });
  const stats = $(".stats-grid");
  if (stats) {
    stats.hidden = true;
    stats.style.display = "none";
  }
  const footer = $(".site-footer");
  if (footer) {
    footer.hidden = isHome;
    footer.style.display = isHome ? "none" : "";
  }
  document.querySelectorAll("[data-page-link]").forEach((link) => {
    link.classList.toggle("active", link.dataset.pageLink === page);
  });
  const titles = {
    home: state.lang === "en" ? "Gawr Gura Memories · Home" : "Gawr Gura Memories · 历史档案",
    streams: state.lang === "en" ? "Gawr Gura Memories · Streams" : "Gawr Gura Memories · 直播档案",
    disco: state.lang === "en" ? "Gawr Gura Memories · Discography" : "Gawr Gura Memories · 歌曲",
    videos: state.lang === "en" ? "Gawr Gura Memories · Videos" : "Gawr Gura Memories · 视频",
    fanworks: state.lang === "en" ? "Gawr Gura Memories · Fan works" : "Gawr Gura Memories · 二创",
    timeline: state.lang === "en" ? "Gawr Gura Memories · Timeline" : "Gawr Gura Memories · 时间线",
    method: state.lang === "en" ? "Gawr Gura Memories · Archive method" : "Gawr Gura Memories · 整理说明",
  };
  document.title = titles[page];
}

function openStream(id, updateHash = true) {
  const stream = state.data.streams.find((item) => item.id === id);
  if (!stream) return;
  const detailPage = $("#stream-detail-page");
  if (updateHash) {
    const nextHash = `#stream=${encodeURIComponent(id)}`;
    if (location.hash !== nextHash) {
      location.hash = nextHash;
      return;
    }
  }
  const [label, className] = statusLabel(stream);
  const sources = (stream.sources || []).filter((source) => source.url);
  const primarySource = primarySourceFor(stream);
  const secondarySources = primarySource ? sources.filter((source) => source !== primarySource) : sources;
  const related = relatedStreamsFor(stream);
  const replayCount = sources.length;
  const views = stream.view_count ? `${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(stream.view_count)} ${state.lang === "en" ? "views" : "次观看"}` : (state.lang === "en" ? "Views unknown" : "观看数待确认");
  const description = stream.description || "";
  detailPage.innerHTML = `<div class="stream-detail-shell">
    <a class="detail-back" href="index.html?page=streams">${t("detailBack")}</a>
    <article class="stream-detail-card">
      <div class="stream-detail-cover" data-detail-cover>${stream.thumbnail ? `<img src="${escapeHtml(thumbnailUrl(stream.thumbnail))}" alt="${escapeHtml(stream.title || t("streamType"))}" referrerpolicy="no-referrer" />` : `<span>GURA</span>`}<button class="detail-cover-toggle" type="button" data-detail-cover-toggle aria-expanded="false">${t("expandCover")}</button></div>
      <div class="stream-detail-content">
        <p class="detail-kicker">STREAM EVENT</p>
        <h1 class="detail-title">${escapeHtml(stream.title || t("streamType"))}</h1>
        <div class="detail-status-row"><span class="status-chip ${className}">${escapeHtml(label)}</span><span class="muted">${escapeHtml(streamTypeLabel(stream))}</span></div>
        <div class="detail-facts">
          <div><span>${t("time")}</span><strong>${escapeHtml(formatDate(stream.actual_start || stream.scheduled_start, true))}</strong></div>
          <div><span>${t("duration")}</span><strong>${escapeHtml(stream.duration || t("timePending"))}</strong></div>
          <div><span>${t("views")}</span><strong>${escapeHtml(views)}</strong></div>
          <div><span>${t("replayCount")}</span><strong>${replayCount}</strong></div>
        </div>
        ${stream.game ? `<p class="detail-game"><span>${t("game")}</span><strong>${escapeHtml(stream.game)}</strong></p>` : ""}
        <section class="detail-note"><h2>${t("streamIntro")}</h2><p>${description ? escapeHtml(description) : ""}</p></section>
        <div class="detail-links">${primarySource ? `<a class="detail-primary-link" href="${escapeHtml(primarySource.url)}" target="_blank" rel="noreferrer">${t("openStream")}</a>` : ""}${secondarySources.map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label || source.platform || (state.lang === "en" ? "Open replay" : "打开回放"))} ↗</a>`).join("") || (!primarySource ? `<span class="muted">${t("noReplay")}</span>` : "")}</div>
        ${stream.notes ? `<section class="detail-note"><h2>${t("notes")}</h2><p>${escapeHtml(stream.notes)}</p></section>` : ""}
        ${related.length ? `<section class="detail-related"><h2>${t("sameGame")}</h2><div class="detail-related-list">${related.map((item) => { const [itemLabel, itemClass] = statusLabel(item); return `<a class="detail-related-item" href="#stream=${encodeURIComponent(item.id)}"><div class="detail-related-thumb">${item.thumbnail ? `<img src="${escapeHtml(thumbnailUrl(item.thumbnail))}" alt="${escapeHtml(item.title || t("streamType"))}" loading="lazy" referrerpolicy="no-referrer" />` : `<span>GURA</span>`}</div><div class="detail-related-info"><span>${escapeHtml(formatDate(streamDateValue(item)))}</span><strong>${escapeHtml(item.title || t("streamType"))}</strong><small>${escapeHtml(item.duration || t("timePending"))}</small></div><span class="status-chip ${itemClass}">${escapeHtml(itemLabel)} <span aria-hidden="true">›</span></span></a>`; }).join("")}</div></section>` : ""}
      </div>
    </article>
  </div>`;
  const coverToggle = detailPage.querySelector("[data-detail-cover-toggle]");
  if (coverToggle) coverToggle.addEventListener("click", () => {
    const cover = detailPage.querySelector("[data-detail-cover]");
    const expanded = cover.classList.toggle("is-expanded");
    coverToggle.setAttribute("aria-expanded", String(expanded));
    coverToggle.textContent = expanded ? t("collapseCover") : t("expandCover");
  });
  $("main").hidden = true;
  detailPage.hidden = false;
  document.title = `${stream.title || "直播详情"} · Gawr Gura Memories`;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function renderRoute() {
  const timelineMatch = location.hash.match(/^#timeline-event=(.+)$/);
  if (timelineMatch) {
    const id = decodeURIComponent(timelineMatch[1]);
    if ((state.data.meta?.timeline_events || []).some((event) => event.id === id)) openTimelineEvent(id, false);
    else showArchive();
    return;
  }
  const match = location.hash.match(/^#stream=(.+)$/);
  if (!match) {
    showArchive();
    return;
  }
  const id = decodeURIComponent(match[1]);
  if (state.data.streams.some((stream) => stream.id === id)) openStream(id, false);
  else showArchive();
}

function bindNavigation() {
  document.querySelectorAll("[data-view-link]").forEach((link) => link.addEventListener("click", () => {
    document.querySelectorAll("[data-view-link]").forEach((item) => item.classList.toggle("active", item === link));
  }));
  $("#stream-search").addEventListener("input", (event) => { state.query = event.target.value.trim(); renderStreams(); });
  $("#stream-status").addEventListener("change", (event) => { state.status = event.target.value; renderStreams(); });
  $("#stream-sort").addEventListener("change", (event) => { state.sort = event.target.value; renderStreams(); });
  $("#stream-view-toggle").addEventListener("click", () => {
    state.view = state.view === "grid" ? "list" : "grid";
    const button = $("#stream-view-toggle");
    button.setAttribute("aria-pressed", String(state.view === "grid"));
    button.textContent = state.view === "grid" ? t("listButton") : t("gridButton");
    renderStreams();
  });
  $("#favorites-filter").addEventListener("click", () => {
    state.marked = state.marked === "favorite" ? "all" : "favorite";
    renderStreams();
  });
  $("#later-filter").addEventListener("click", () => {
    state.marked = state.marked === "later" ? "all" : "later";
    renderStreams();
  });
  $("#video-search").addEventListener("input", (event) => { state.videoQuery = event.target.value.trim(); renderVideos(); });
  $("#video-from").addEventListener("change", (event) => { state.videoFrom = event.target.value; renderVideos(); });
  $("#video-to").addEventListener("change", (event) => { state.videoTo = event.target.value; renderVideos(); });
  $("#video-sort").addEventListener("change", (event) => { state.videoSort = event.target.value; renderVideos(); });
  $("#fanwork-search").addEventListener("input", (event) => { state.fanworkQuery = event.target.value.trim(); renderFanworks(); });
  $("#fanwork-from").addEventListener("change", (event) => { state.fanworkFrom = event.target.value; renderFanworks(); });
  $("#fanwork-to").addEventListener("change", (event) => { state.fanworkTo = event.target.value; renderFanworks(); });
  $("#fanwork-sort").addEventListener("change", (event) => { state.fanworkSort = event.target.value; renderFanworks(); });
  $("#disco-search").addEventListener("input", (event) => { state.discoQuery = event.target.value.trim(); renderDisco(); });
  $("#disco-sort").addEventListener("change", (event) => { state.discoSort = event.target.value; renderDisco(); });
  $("#lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    try { localStorage.setItem(STORAGE_KEYS.language, state.lang); } catch { /* keep in memory */ }
    applyLanguage();
  });
  $("#back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", updateBackToTopButton, { passive: true });
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateBackToTopButton();
  updateHeaderState();
  bindHeroCharacterSwitcher();
  window.addEventListener("hashchange", renderRoute);
}

async function loadData() {
  try {
    if (EMBEDDED_DATA) {
      state.data = EMBEDDED_DATA;
    } else {
      const response = await fetch(DATA_URL, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      state.data = await response.json();
    }
  } catch (error) {
    $("#data-note").textContent = state.lang === "en" ? "The data file could not be loaded. Check that data/streams.json exists." : "数据文件暂时无法读取。请确认 data/streams.json 存在。";
    console.error(error);
  }
  renderStats();
  renderStreams();
  renderTimeline();
  renderDisco();
  renderVideos();
  renderFanworks();
  applyLanguage();
  renderRoute();
}

loadSaved();
bindNavigation();
loadData();
