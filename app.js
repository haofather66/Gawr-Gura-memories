const DATA_URL = "data/streams.json";
const EMBEDDED_DATA = window.__GURA_ARCHIVE_DATA__ || null;
const STORAGE_KEYS = {
  favorite: "gura-memories-favorites",
  later: "gura-memories-watch-later",
};

const state = {
  data: { meta: {}, streams: [], works: [] },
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
  saved: { favorite: new Set(), later: new Set() },
  highlightedStreamId: null,
};

const $ = (selector) => document.querySelector(selector);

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
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(String(value));
  if (includeTime && dateOnly) return new Intl.DateTimeFormat("zh-CN", { timeZone: "UTC", year: "numeric", month: "short", day: "numeric" }).format(date);
  return new Intl.DateTimeFormat("zh-CN", includeTime
    ? { timeZone: "UTC", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }
    : { timeZone: "UTC", year: "numeric", month: "short", day: "numeric" }).format(date);
}

function statusLabel(stream) {
  const status = stream.status || "pending";
  const category = stream.category || (status === "youtube" || status === "confirmed" ? "youtube" : ["deleted", "member_only", "private"].includes(status) ? "deleted" : "");
  if (category === "song") return ["歌回", "song"];
  if (category === "deleted") return ["删档", "deleted"];
  if (category === "youtube") return ["YouTube 公开", ""];
  if (status === "confirmed") return ["已确认", ""];
  if (status === "youtube") return ["YouTube 可观看", ""];
  if (status === "bilibili") return ["Bilibili 已找回", "bilibili"];
  if (["deleted", "member_only", "private"].includes(status)) return ["删档", "deleted"];
  return ["待确认", "pending"];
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
  jumpList.innerHTML = `<span class="saved-jump-label">已标记直播 · 点击条目定位到完整直播列表</span><div class="saved-jump-items">${markedStreams.map((stream) => {
    const marks = [
      state.saved.favorite.has(stream.id) ? "♥ 喜欢" : "",
      state.saved.later.has(stream.id) ? "◷ 稍后" : "",
    ].filter(Boolean).join(" · ");
    const date = formatDate(streamDateValue(stream));
    return `<button class="saved-jump" type="button" data-jump-id="${escapeHtml(stream.id)}"><span>${escapeHtml(marks)} · ${escapeHtml(date)}</span>${escapeHtml(stream.title || "未命名直播")}<small>定位到完整列表 ↗</small></button>`;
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
  viewToggle.textContent = state.view === "grid" ? "列表显示" : "宫格显示";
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
  $("#stat-streams").textContent = total;
  $("#stat-replays").textContent = replayCount;
  $("#stat-pending").textContent = pendingCount;
  $("#stat-works").textContent = works.length;
  $("#progress-label").textContent = `${confirmedCount} / ${total}`;
  $("#progress-fill").style.width = total ? `${Math.round((confirmedCount / total) * 100)}%` : "0%";
  $("#archive-status").textContent = total ? `${confirmedCount} 场已收录` : "准备收录";
  $("#archive-subtitle").textContent = total
    ? (pendingCount ? `${pendingCount} 场仍需补充来源，${datePendingCount} 场日期待核实。` : `${datePendingCount} 场日期待核实，首场已校正为 2020-09-13。`)
    : "先建立直播主索引，再逐场补齐回放。";
  $("#data-note").textContent = total
    ? `YouTube 公开直播已整理完成。当前收录 ${total} 场直播，其中 ${bilibiliStreams.length} 场为 Bilibili 完整歌回，来源 UP 主 ${bilibiliUploaderCount} 个，二创与切片 ${works.length} 条。`
    : "暂无直播数据。将数据写入 data/streams.json 后，页面会自动渲染。";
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
    list.innerHTML = `<div class="empty-state"><strong>${state.data.streams.length ? "没有符合条件的直播" : "直播档案正在建立"}</strong><p>${state.data.streams.length ? "换一个关键词或筛选条件试试。" : "把已确认的直播写入 data/streams.json，这里会自动显示。"}</p></div>`;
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
      <div class="stream-thumb">${stream.thumbnail ? `<img src="${escapeHtml(thumbnailUrl(stream.thumbnail))}" alt="${escapeHtml(stream.title || "直播封面")}" loading="lazy" referrerpolicy="no-referrer" />` : `<span>GURA</span>`}</div>
      <div class="stream-card-body"><div class="stream-date">${escapeHtml(formatDate(streamDateValue(stream)))}<small>${escapeHtml(stream.type || "直播")}</small></div>
      <div><h3 class="stream-title">${escapeHtml(stream.title || "未命名直播")}</h3><div class="stream-meta"><span>${escapeHtml(stream.duration || "时长待确认")}</span>${stream.view_count ? `<span>${escapeHtml(new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(stream.view_count))} 次观看</span>` : ""}<span>${replayCount} 个回放来源</span></div></div></div>
      <div class="stream-card-side"><span class="status-chip ${className}">${escapeHtml(label)} <span aria-hidden="true">›</span></span>${primarySource ? `<a class="stream-open-link" href="${escapeHtml(primarySource.url)}" target="_blank" rel="noreferrer" data-external-link>打开直播 ↗</a>` : ""}<div class="stream-actions" role="group" aria-label="直播标记"><button class="stream-action ${favorite ? "is-active favorite" : ""}" type="button" data-mark-action="favorite" aria-pressed="${favorite}" title="${favorite ? "取消喜欢" : "标记喜欢"}"><span aria-hidden="true">♥</span><span class="sr-only">${favorite ? "取消喜欢" : "标记喜欢"}</span></button><button class="stream-action ${later ? "is-active later" : ""}" type="button" data-mark-action="later" aria-pressed="${later}" title="${later ? "移除稍后观看" : "加入稍后观看"}"><span aria-hidden="true">◷</span><span class="sr-only">${later ? "移除稍后观看" : "加入稍后观看"}</span></button></div></div>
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
  const streams = [...state.data.streams].sort((a, b) => new Date(streamSortValue(a)) - new Date(streamSortValue(b)));
  if (!streams.length) {
    list.innerHTML = `<div class="empty-state"><strong>时间线还没有事件</strong><p>直播资料加入后，直播事件会按时间出现在这里。</p></div>`;
    return;
  }
  list.innerHTML = streams.map((stream) => `<article class="timeline-item"><div class="timeline-date">${escapeHtml(formatDate(streamDateValue(stream)))}</div><div class="timeline-body"><span class="timeline-dot"></span><h3>${escapeHtml(stream.title || "未命名直播")}</h3><p>${escapeHtml(stream.type || "直播")} · ${escapeHtml((statusLabel(stream)[0]))}</p></div></article>`).join("");
}

function renderWorks() {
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

function showArchive() {
  $("main").hidden = false;
  $("#stream-detail-page").hidden = true;
  document.title = "Gawr Gura Memories · 历史档案";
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
  const views = stream.view_count ? `${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(stream.view_count)} 次观看` : "观看数待确认";
  const description = stream.description || "";
  detailPage.innerHTML = `<div class="stream-detail-shell">
    <a class="detail-back" href="#streams">← 返回直播列表</a>
    <article class="stream-detail-card">
      <div class="stream-detail-cover" data-detail-cover>${stream.thumbnail ? `<img src="${escapeHtml(thumbnailUrl(stream.thumbnail))}" alt="${escapeHtml(stream.title || "直播封面")}" referrerpolicy="no-referrer" />` : `<span>GURA</span>`}<button class="detail-cover-toggle" type="button" data-detail-cover-toggle aria-expanded="false">展开完整封面 ↓</button></div>
      <div class="stream-detail-content">
        <p class="detail-kicker">STREAM EVENT</p>
        <h1 class="detail-title">${escapeHtml(stream.title || "未命名直播")}</h1>
        <div class="detail-status-row"><span class="status-chip ${className}">${escapeHtml(label)}</span><span class="muted">${escapeHtml(stream.type || "直播")}</span></div>
        <div class="detail-facts">
          <div><span>时间</span><strong>${escapeHtml(formatDate(stream.actual_start || stream.scheduled_start, true))}</strong></div>
          <div><span>时长</span><strong>${escapeHtml(stream.duration || "待确认")}</strong></div>
          <div><span>观看量</span><strong>${escapeHtml(views)}</strong></div>
          <div><span>回放来源</span><strong>${replayCount} 个</strong></div>
        </div>
        ${stream.game ? `<p class="detail-game"><span>游戏</span><strong>${escapeHtml(stream.game)}</strong></p>` : ""}
        <section class="detail-note"><h2>直播简介</h2><p>${description ? escapeHtml(description) : ""}</p></section>
        <div class="detail-links">${primarySource ? `<a class="detail-primary-link" href="${escapeHtml(primarySource.url)}" target="_blank" rel="noreferrer">打开直播 ↗</a>` : ""}${secondarySources.map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label || source.platform || "打开回放")} ↗</a>`).join("") || (!primarySource ? `<span class="muted">暂无可用回放链接</span>` : "")}</div>
        ${stream.notes ? `<section class="detail-note"><h2>资料备注</h2><p>${escapeHtml(stream.notes)}</p></section>` : ""}
        ${related.length ? `<section class="detail-related"><h2>同游戏其他场次</h2><div class="detail-related-list">${related.map((item) => { const [itemLabel, itemClass] = statusLabel(item); return `<a class="detail-related-item" href="#stream=${encodeURIComponent(item.id)}"><div class="detail-related-thumb">${item.thumbnail ? `<img src="${escapeHtml(thumbnailUrl(item.thumbnail))}" alt="${escapeHtml(item.title || "直播封面")}" loading="lazy" referrerpolicy="no-referrer" />` : `<span>GURA</span>`}</div><div class="detail-related-info"><span>${escapeHtml(formatDate(streamDateValue(item)))}</span><strong>${escapeHtml(item.title || "未命名直播")}</strong><small>${escapeHtml(item.duration || "时长待确认")}</small></div><span class="status-chip ${itemClass}">${escapeHtml(itemLabel)} <span aria-hidden="true">›</span></span></a>`; }).join("")}</div></section>` : ""}
      </div>
    </article>
  </div>`;
  const coverToggle = detailPage.querySelector("[data-detail-cover-toggle]");
  if (coverToggle) coverToggle.addEventListener("click", () => {
    const cover = detailPage.querySelector("[data-detail-cover]");
    const expanded = cover.classList.toggle("is-expanded");
    coverToggle.setAttribute("aria-expanded", String(expanded));
    coverToggle.textContent = expanded ? "收起封面 ↑" : "展开完整封面 ↓";
  });
  $("main").hidden = true;
  detailPage.hidden = false;
  document.title = `${stream.title || "直播详情"} · Gawr Gura Memories`;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function renderRoute() {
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
    button.textContent = state.view === "grid" ? "列表显示" : "宫格显示";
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
  $("#work-search").addEventListener("input", (event) => { state.workQuery = event.target.value.trim(); renderWorks(); });
  $("#work-type").addEventListener("change", (event) => { state.workType = event.target.value; renderWorks(); });
  $("#work-from").addEventListener("change", (event) => { state.workFrom = event.target.value; renderWorks(); });
  $("#work-to").addEventListener("change", (event) => { state.workTo = event.target.value; renderWorks(); });
  $("#work-sort").addEventListener("change", (event) => { state.workSort = event.target.value; renderWorks(); });
  $("#back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", updateBackToTopButton, { passive: true });
  updateBackToTopButton();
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
    $("#data-note").textContent = "数据文件暂时无法读取。请确认 data/streams.json 存在。";
    console.error(error);
  }
  renderStats();
  renderStreams();
  renderTimeline();
  renderWorks();
  renderRoute();
}

loadSaved();
bindNavigation();
loadData();
