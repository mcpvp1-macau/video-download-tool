import { j as e, b as l, r as i } from "./styles-iON4_R7f.js";
import { a as T, aM as L, u as S, G as r, R as d } from "./main-BaTcK_Oz.js";
const c = (s) => s,
  $ = "收藏与喜欢",
  P = "登录抖音",
  Y = "收藏",
  f = "收藏的合集",
  g = "喜欢",
  M = {
    collects: "/my-content/collects",
    collectmixes: "/my-content/collectmixes",
    likes: "/my-content/likes",
  },
  x = "还没有收藏夹数据",
  w = "点击同步开始抓取你的收藏",
  k = "还没有收藏的合集",
  v = "点击同步开始抓取你收藏的合集",
  y = "你还没有喜欢过任何视频",
  G = "点击同步开始抓取你的喜欢列表",
  U = "立即同步",
  j = "这次没有同步到内容",
  F = "同步提前结束，请重试",
  W = "服务未就绪",
  H = "暂时连不上本地服务，稍后重试即可。",
  X = "加载失败",
  K = "这次没有读到内容，请重试。",
  V = "同步失败",
  z = "这次同步没有完成，请重试。",
  q = "重试",
  J = "重试中…",
  u = "同步中…",
  A = "已同步",
  C = "同步失败",
  I = "已部分同步",
  R = "未同步",
  N = (s, t = c) => t(` · 已同步 ${s} 条`, ` · ${s} synced`),
  Q = (s, t = c) =>
    s > 0
      ? t(`正在同步… 已同步 ${s} 条`, `Syncing… ${s} synced`)
      : t("正在同步…"),
  Z = "提交任务",
  ss = "全选当前视图",
  ts = "同步当前收藏夹",
  os = "同步全部收藏夹",
  ns = "同步",
  es = "搜索作品标题 / 作者",
  as = "搜索合集标题 / 创建者",
  cs = {
    recentAdded: "最近喜欢",
    oldestAdded: "最早喜欢",
    newestPublished: "最新发布",
    oldestPublished: "最早发布",
    author: "按作者",
  },
  _s = {
    recentAdded: "最近收藏",
    oldestAdded: "最早收藏",
    newestPublished: "最新发布",
    oldestPublished: "最早发布",
    author: "按作者",
  },
  Es = "排序",
  is = "全选当前视图",
  Ts = "在浏览器中打开",
  ls = (s, t = c) => t(`发布于 ${s}`, `Published ${s}`),
  Ls = "已保存",
  Ss = (s, t, o = c) => o(`已加载 ${s} / ${t} 条`, `${s} / ${t} loaded`),
  rs = (s, t, o = c) =>
    o(
      `已达显示上限：仅显示最近 ${s} 条，共缓存 ${t} 条`,
      `Display limit reached: showing the latest ${s} of ${t} cached`,
    ),
  ds = "未取全：这次只加载到部分作品（接口限流或合集过大），可稍后重试",
  us = (s, t = c) => t(`本次新增 ${s} 条`, `${s} new this time`),
  As = "没有匹配结果",
  Cs = "换个关键词试试，或清除搜索",
  Is = "当前视图没有作品",
  Rs = "同步完成后，作品会出现在这里",
  Ns = ["抖音", "Douyin"],
  h = ["上次同步", "Last synced"],
  hs = ["点一下选中，再提交成任务", "Click to select, then submit as tasks"],
  Ds = ["全选", "Select all"],
  Os = ["收藏夹", "Folders"],
  ms = ["已保存到本机", "Saved on this computer"],
  Bs = [
    "同步只更新这份列表，不会自动保存文件。",
    "Syncing only refreshes this list. It does not save any files.",
  ],
  bs = [
    "这类批量任务需要内测版",
    "This kind of batch task needs the beta edition",
  ],
  ps = (s) => [`保存整个收藏夹（${s} 条）`, `Save whole folder (${s})`],
  $s = (s) => [`保存全部收藏（${s} 条）`, `Save all saved posts (${s})`],
  Ps = ["保存最近 200 条", "Save latest 200"],
  Ys = ["保存整个合集", "Save whole collection"],
  fs = (s) => [
    `共 ${s} 个合集`,
    `${s} ${s === 1 ? "collection" : "collections"}`,
  ],
  gs = (s) => [`${s} 条`, `${s} ${s === 1 ? "post" : "posts"}`],
  Ms = (s) => [`已选 ${s} 条`, `${s} selected`],
  xs = (s) => [`提交 ${s} 个任务`, `Submit ${s} ${s === 1 ? "task" : "tasks"}`],
  ws = ["取消选择", "Clear selection"],
  ks = ["就这些了", "That is everything"],
  vs = [
    "列表来自上次同步；有新的收藏或喜欢，先同步一次",
    "This list comes from the last sync. Sync again to pick up anything new",
  ],
  ys = ["合集会整套保存", "Collections are saved whole"],
  Gs = [
    "每个合集提交成一个任务，保存到各自的目录",
    "Each collection becomes one task and is saved into its own folder",
  ],
  Us = [
    "这里会列出你收藏和喜欢的作品",
    "Your saved and liked posts will appear here",
  ],
  js = [
    "登录抖音后才能读取收藏和喜欢。登录窗口内嵌，无需手动复制 Cookie。",
    "Sign in to Douyin to read your saved and liked posts. The sign-in window is built in, so there is no need to copy cookies by hand.",
  ],
  Fs = [
    [
      ["收藏", "Saved"],
      [
        "按收藏夹浏览，可以整夹保存",
        "Browse by folder and save a whole folder at once",
      ],
    ],
    [
      ["收藏的合集", "Saved collections"],
      [
        "每个合集整套保存到自己的目录",
        "Each collection is saved whole into its own folder",
      ],
    ],
    [
      ["喜欢", "Likes"],
      [
        "挑出想留下的作品，一次提交",
        "Pick the posts you want to keep and submit them together",
      ],
    ],
  ],
  D = {
    running: "bg-p-d",
    success: "bg-ok",
    partial: "bg-warn",
    error: "bg-bad",
    idle: "bg-muted",
  },
  O = { running: u, success: A, partial: I, error: C, idle: R };
function m({ syncState: s }) {
  const t = T();
  if (!s) return null;
  const o =
      s.status === "running" && s.entries_synced > 0
        ? N(s.entries_synced, t)
        : "",
    n =
      (s.status === "error" || s.status === "partial") && s.error_message
        ? t(s.error_message)
        : void 0;
  return e.jsxs("span", {
    className: "inline-flex items-center gap-2 text-xs text-fg2",
    "data-testid": "my-content-sync-badge",
    "data-status": s.status,
    title: n,
    children: [
      e.jsx("span", {
        className: `inline-block h-1.5 w-1.5 rounded-full ${D[s.status]}`,
      }),
      e.jsx("span", { children: `${t(O[s.status])}${o}` }),
    ],
  });
}
const B = { sub: "acct-hint", actions: "mc-head-acts", tools: "acct-tools" };
function Ws() {
  const [s, t] = i.useState({ sub: null, actions: null, tools: null }),
    o = i.useMemo(() => {
      const n = (a) => (_) => t((E) => (E[a] === _ ? E : { ...E, [a]: _ }));
      return { sub: n("sub"), actions: n("actions"), tools: n("tools") };
    }, []);
  return { nodes: s, refs: o };
}
function Hs({ name: s, children: t }) {
  const o = L();
  if (!o) return e.jsx("div", { className: B[s], children: t });
  const n = o[s];
  return n ? l.createPortal(t, n) : null;
}
function Xs({ syncState: s }) {
  const t = T(),
    o = S((a) => a.uiLanguage);
  if (!s) return null;
  const n = s.status !== "running" ? s.finished_at : null;
  return e.jsxs(e.Fragment, {
    children: [
      " · ",
      e.jsx(m, { syncState: s }),
      n != null &&
        e.jsxs(e.Fragment, {
          children: [
            " · ",
            e.jsxs("span", { children: [t(...h), " ", r(n, Date.now(), o)] }),
          ],
        }),
    ],
  });
}
function Ks({
  label: s,
  syncing: t,
  disabled: o = !1,
  icon: n = !0,
  onClick: a,
  testId: _,
}) {
  return e.jsxs("button", {
    type: "button",
    className: "ui-button ui-button-ghost",
    onClick: a,
    disabled: t || o,
    "data-testid": _,
    children: [
      n &&
        e.jsx(d, {
          size: 14,
          className: t ? "animate-spin motion-reduce:animate-none" : "",
          "aria-hidden": !0,
        }),
      e.jsx("span", { children: s }),
    ],
  });
}
export {
  ks as $,
  cs as A,
  ns as B,
  Q as C,
  ds as D,
  v as E,
  Os as F,
  Ps as G,
  ls as H,
  Hs as I,
  Ls as J,
  Z as K,
  rs as L,
  Xs as M,
  bs as N,
  As as O,
  Ns as P,
  Cs as Q,
  Is as R,
  Y as S,
  Ts as T,
  Rs as U,
  es as V,
  Es as W,
  is as X,
  Ds as Y,
  hs as Z,
  vs as _,
  $ as a,
  Ms as a0,
  ss as a1,
  ws as a2,
  xs as a3,
  m as a4,
  U as a5,
  J as a6,
  q as a7,
  W as a8,
  H as a9,
  X as aa,
  K as ab,
  V as ac,
  z as ad,
  F as ae,
  j as af,
  Fs as ag,
  P as ah,
  js as ai,
  Us as aj,
  M as b,
  f as c,
  g as d,
  Ys as e,
  k as f,
  Ks as g,
  as as h,
  fs as i,
  Gs as j,
  ys as k,
  ms as l,
  gs as m,
  Bs as n,
  w as o,
  x as p,
  _s as q,
  Ss as r,
  ts as s,
  os as t,
  Ws as u,
  $s as v,
  ps as w,
  G as x,
  y,
  us as z,
};
