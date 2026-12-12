import { j as t, r as h } from "./styles-iON4_R7f.js";
import {
  w as G,
  C as H,
  L as V,
  be as W,
  a as _,
  R as B,
  u as C,
  aX as K,
  ba as q,
  aG as Y,
  F as P,
  G as M,
  Z as f,
  cc as X,
  j as w,
  k as Q,
  bs as J,
  bp as Z,
  bg as ee,
  cd as te,
  ce as se,
  O as ne,
  W as ae,
  t as g,
  s as ie,
  q as oe,
  l as U,
  a1 as S,
  aQ as ce,
} from "./main-BaTcK_Oz.js";
import { C as L } from "./ConfirmSheet-DkGPpe-C.js";
import { E as re } from "./EmptyHistoryIllustration-B1CjLdRt.js";
import { C as le } from "./circle-check-g5fqi-Bx.js";
import { L as de } from "./log-in-D6XeePW5.js";
import { A as ue } from "./AvatarWithFallback-CoA32WWB.js";
import { s as be } from "./settingsWrite-CQ_NPzZq.js";
import { P as he } from "./plus-Cjky3PIZ.js";
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pe = [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }],
  ],
  me = G("link-2", pe),
  _e = "订阅",
  fe = "正在获取博主资料…",
  xe = "暂未获取博主昵称",
  ge = "账号标识",
  ke = "粉丝",
  ve = "作品",
  je = "最近检查",
  Ne = "尚未检查",
  we = "粘贴博主主页链接、短链接或分享文案",
  Ce = "添加订阅",
  I = "正在识别链接…",
  Ee = "支持 v.douyin.com 短链，自动识别博主主页。仅追踪订阅后的新作品。",
  Se = "已添加订阅",
  Le = "请粘贴抖音博主主页链接或主页分享短链，作品链接不能订阅",
  ye = "短链接解析失败，请检查网络后重试",
  Ae = "立即检查",
  Ie = "检查任务正在进行中",
  Oe = "仍要立即检查吗？",
  Re = "当前处于限流退避中，强制检查可能延长封禁。仍要检查？",
  De = "仍要检查",
  Te = "磁盘空间不足，自动下载已暂停",
  O = {
    ok: "正常",
    no_new: "无新作品",
    capped: "本轮已达上限，续接中",
    backlog_confirm: "积压待确认",
    manual_busy: "手动任务进行中，本轮跳过",
    cookie_expired: "登录失效",
    rate_limited: "已限流",
    pro_required: "授权已失效，已暂停",
    paused_by_cancel: "已暂停：你取消了自动下载任务",
    skipped: "本轮跳过",
    error: "检查出错",
    "": "等待首次检查",
  },
  R = {
    ok: "Normal",
    no_new: "No new works",
    capped: "Round limit reached; continuing",
    backlog_confirm: "Backlog awaiting confirmation",
    manual_busy: "Skipped: a manual task is running",
    cookie_expired: "Sign-in expired",
    rate_limited: "Rate limited",
    pro_required: "License expired; paused",
    paused_by_cancel: "Paused: you cancelled the automatic download",
    skipped: "Skipped this round",
    error: "Check failed",
    "": "Waiting for the first check",
  },
  $e = "已开始追踪，首次检查后这里会显示状态；历史作品请用主页下载",
  Fe = "加载中…";
function Be(e) {
  return `已跳过 ${e} 条失败作品`;
}
const Pe = "如何处理积压作品？",
  Me = "从现在开始（推荐）",
  Ue = "全部补下",
  ze = "从现在开始：跳过当前积压的作品，仅追更之后新发布的内容。",
  Ge =
    "全部补下：保留积压，按发布时间从旧到新逐步补齐后再追更最新内容，补齐期间可能耗时较长。",
  He = "取消订阅这位博主？",
  Ve =
    "删除后重新添加将从添加时刻重新开始,期间发布的作品不会自动补下;如只是暂时停用,请用暂停开关。已下载的文件不会被删除。",
  We = "确认删除",
  Ke = "已取消订阅",
  A = (e, s) => `${e} ${s}${e === 1 ? "" : "s"}`,
  qe = [
    "按博主保存新作品，或在开播时自动录制。",
    "Save new posts or record creators when they go live.",
  ],
  Ye = (e, s, n) => [
    `${e} 位博主 · ${s} 位追作品 · ${n} 位监控直播`,
    `${A(e, "creator")} · ${s} saving posts · ${n} watching live`,
  ],
  Xe = ["去关注里挑", "Pick from Following"],
  Qe = ["还没有订阅", "No subscriptions yet"],
  Je = [
    "粘贴博主主页，选择保存新作品或录制直播。",
    "Paste a creator’s profile and choose new posts or live recording.",
  ],
  Ze = ["作品自动下载已关闭", "Automatic post downloads are off"],
  et = [
    "登录已失效，重新登录后继续",
    "Sign-in expired. Checks resume after you sign in again",
  ],
  tt = (e) => {
    const s = e > 100 ? "100+" : String(e);
    return [
      `有 ${s} 条更早的作品还没保存`,
      `${s} earlier ${e === 1 ? "post" : "posts"} not saved yet`,
    ];
  },
  st = (e) => [`已自动保存 ${e} 条`, `${e} auto-saved`],
  nt = (e) => [Be(e), `Skipped ${A(e, "failed post")}`],
  at = (e) => [`检查失败：${e}`, `Check failed: ${e}`],
  it = ["处理积压", "Resolve backlog"],
  ot = ["立即检查这一位", "Check this creator"],
  ct = ["查看已保存的作品", "View saved works"],
  rt = ["打开主页", "Open profile"],
  lt = ["取消订阅", "Unsubscribe"],
  k = [
    "检查需要内测版和有效的抖音登录",
    "Checks need Beta and a valid Douyin sign-in",
  ],
  dt = (e, s) => [`${e} · 订阅于 ${s}`, `${e} · Subscribed ${s}`],
  ut = [
    "抖音登录已失效，自动检查已暂停。重新登录后会接着检查。",
    "Douyin sign-in expired, so automatic checks are paused. They resume after you sign in again.",
  ],
  bt = [
    "自动检查需要内测版。订阅列表可以照常添加和整理。",
    "Automatic checks need Beta. You can still add and organise subscriptions.",
  ],
  ht = [
    "内测服务没有运行，自动检查已暂停。可以在顶部横幅里重试。",
    "The beta service is not running, so automatic checks are paused. Retry from the banner at the top.",
  ],
  pt = [
    "作品自动检查已关闭，直播监控按各博主的设置运行。",
    "Automatic post checks are off. Live monitoring follows each creator’s settings.",
  ],
  mt = ["打开作品检查", "Enable post checks"],
  _t = [
    "启用后，关闭主窗口也会继续检查。新作品按下载设置的目录和画质保存。退出 视频下载工具 后检查停止。",
    "When enabled, checks continue after you close the main window. New posts use your download folder and quality settings. Quit Video Download Tool to stop checks.",
  ],
  ft = ["自动检查没有在运行", "Automatic checks are not running"],
  xt = (e, s) => [`下次检查 ${e} · 上次 ${s}`, `Next check ${e} · last ${s}`],
  gt = (e, s) => [
    `上一轮 ${e} 位博主更新，新存 ${s} 条`,
    `Last round: ${A(e, "creator")} updated, ${s} new`,
  ],
  kt = (e) =>
    e % 60 === 0
      ? [`${e / 60} 小时`, `${e / 60} hr`]
      : [`${e} 分钟`, `${e} min`],
  vt = (e) => [`${e} 条`, `${e} posts`],
  jt = ["添加", "Add"];
function v(e) {
  return e.enabled
    ? e.pending_backlog > 0
      ? { label: "有积压", action: "处理积压", kind: "backlog" }
      : e.last_check_status === "cookie_expired"
        ? { label: "需登录", action: "登录抖音", kind: "login" }
        : ["", "ok", "no_new", "capped", "manual_busy", "skipped"].includes(
              e.last_check_status,
            )
          ? { label: "正常", action: "", kind: "normal" }
          : { label: "出错", action: "重试", kind: "error" }
    : { label: "已暂停", action: "", kind: "paused" };
}
const Nt = "bg-ok-bg text-ok",
  E = "bg-warn-bg text-warn",
  wt = "bg-bad-bg text-bad",
  Ct = "bg-card2 text-fg2",
  Et = new Set(["pro_required", "rate_limited"]);
function St(e) {
  const s = v(e).kind;
  return s === "normal"
    ? { tone: Nt, icon: le }
    : s === "paused"
      ? { tone: Ct, icon: H }
      : s === "backlog"
        ? { tone: E, icon: V }
        : s === "login"
          ? { tone: E, icon: de }
          : { tone: Et.has(e.last_check_status) ? E : wt, icon: W };
}
function Lt(e) {
  const s = v(e).kind,
    n = e.last_check_status;
  if ((s !== "normal" && s !== "error") || !n || n === "ok") return null;
  const o = O[n] ?? (s === "error" ? O.error : "");
  return o ? { zh: o, en: R[n] ?? R.error } : null;
}
const j = (e) => String(e).padStart(2, "0");
function y(e, s = Date.now()) {
  if (e == null) return "—";
  const n = new Date(e * 1e3),
    o = `${j(n.getHours())}:${j(n.getMinutes())}`;
  return n.toDateString() === new Date(s).toDateString()
    ? o
    : `${j(n.getMonth() + 1)}-${j(n.getDate())} ${o}`;
}
const yt = [15, 30, 60, 120],
  At = [10, 20, 50];
function D({
  label: e,
  value: s,
  options: n,
  format: o,
  disabled: r,
  onPick: c,
}) {
  const a = [...new Set([...n, s])].sort((i, l) => i - l);
  return t.jsxs("div", {
    className: "subs-cfg",
    role: "group",
    "aria-label": e,
    children: [
      t.jsx("span", { children: e }),
      t.jsx("div", {
        className: "subs-cfg-opts",
        children: a.map((i) =>
          t.jsx(
            "button",
            {
              type: "button",
              className: "acct-chip",
              "aria-pressed": i === s,
              disabled: r,
              onClick: () => c(i),
              children: o(i),
            },
            i,
          ),
        ),
      }),
    ],
  });
}
function It({ auto: e, scheduler: s, pro: n, loggedIn: o, onCheck: r }) {
  const c = _(),
    { settings: a, saving: i, error: l } = e,
    u = !!(
      (a == null ? void 0 : a.enabled) !== !1 &&
      n &&
      o &&
      s &&
      !s.paused_reason
    ),
    b = c(...(u && s ? xt(y(s.next_run_at), y(s.last_run_at)) : ft)),
    d =
      u && s && s.last_round_updated > 0
        ? c(...gt(s.last_round_updated, s.last_round_new_count))
        : "",
    p = !n || !o;
  return t.jsxs("section", {
    id: "subscription-auto-check",
    className: "acct-card acct-pad",
    children: [
      t.jsxs("div", {
        className: "acct-head",
        children: [
          t.jsx("h2", { children: c("作品自动检查", "Automatic post checks") }),
          a &&
            t.jsx("span", {
              className: "acct-head-more",
              children: t.jsx("input", {
                type: "checkbox",
                className: "ui-switch",
                "aria-label": c("启用自动检查"),
                checked: a.enabled,
                disabled: !n || !o || i,
                onChange: (m) => void e.save({ enabled: m.target.checked }),
              }),
            }),
        ],
      }),
      t.jsx("p", { className: "acct-hint", children: c(..._t) }),
      a &&
        t.jsxs(t.Fragment, {
          children: [
            t.jsx(D, {
              label: c("检查间隔"),
              value: a.interval_minutes,
              options: yt,
              format: (m) => c(...kt(m)),
              disabled: !n || i,
              onPick: (m) => void e.save({ interval_minutes: m }),
            }),
            t.jsx(D, {
              label: c("每位上限"),
              value: a.max_per_round,
              options: At,
              format: (m) => c(...vt(m)),
              disabled: !n || i,
              onPick: (m) => void e.save({ max_per_round: m }),
            }),
          ],
        }),
      t.jsxs("div", {
        className: "subs-when",
        children: [
          t.jsxs("span", {
            className: "acct-hint acct-sp",
            "data-testid": "subscriptions-auto-when",
            children: [
              b,
              d && t.jsxs(t.Fragment, { children: [t.jsx("br", {}), d] }),
            ],
          }),
          t.jsxs("button", {
            type: "button",
            className: "ui-button ui-button-secondary ui-button-sm",
            disabled: p || i,
            title: p ? c(...k) : void 0,
            onClick: r,
            "data-testid": "subscriptions-check-now",
            children: [t.jsx(B, { size: 13, "aria-hidden": !0 }), c(Ae)],
          }),
        ],
      }),
      l &&
        t.jsxs("p", {
          className: "text-xs text-bad",
          role: "alert",
          children: [
            c(l, a ? void 0 : "Could not load automatic check settings."),
            t.jsx("button", {
              type: "button",
              className: "ml-2 underline",
              onClick: e.retry,
              children: c("重试"),
            }),
          ],
        }),
    ],
  });
}
const Ot = 15e3;
function Rt() {
  const e = _(),
    s = C((a) => a.uiLanguage),
    [n, o] = h.useState([]),
    [r, c] = h.useState(!1);
  return (
    h.useEffect(() => {
      let a = !0;
      const i = () => {
        f.subscriptions.recentSaved &&
          f.subscriptions
            .recentSaved()
            .then((u) => {
              a && (o(u.items), c(!1));
            })
            .catch(() => {
              a && c(!0);
            });
      };
      i();
      const l = setInterval(i, Ot);
      return () => {
        ((a = !1), clearInterval(l));
      };
    }, []),
    t.jsxs("section", {
      className: "acct-card acct-pad subs-recent",
      children: [
        t.jsxs("div", {
          className: "acct-head",
          children: [
            t.jsx("h2", { children: e("最近自动保存", "Recently auto-saved") }),
            t.jsxs(K, {
              to: "/history",
              className: "acct-link acct-head-more",
              children: [
                e("作品档案", "Archive"),
                t.jsx(q, { size: 13, "aria-hidden": !0 }),
              ],
            }),
          ],
        }),
        n.length
          ? t.jsx("div", {
              className: "subs-works",
              children: n.map((a) =>
                t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "subs-work",
                    onClick: () => void window.api.revealInFinder(a.file_path),
                    children: [
                      t.jsx(Y, {
                        urls: a.cover_urls || [],
                        className: "subs-work-cover",
                        placeholder: t.jsx(P, {
                          size: 18,
                          className: "text-p-d",
                          "aria-hidden": !0,
                        }),
                      }),
                      t.jsxs("span", {
                        className: "subs-work-text",
                        children: [
                          t.jsx("b", { children: a.title || e("无标题") }),
                          t.jsx("span", {
                            children: [
                              a.author_name,
                              a.download_time
                                ? M(a.download_time, Date.now(), s)
                                : "",
                            ]
                              .filter(Boolean)
                              .join(" · "),
                          }),
                        ],
                      }),
                    ],
                  },
                  a.aweme_id,
                ),
              ),
            })
          : t.jsx("p", {
              className: "acct-hint",
              children: e(
                r
                  ? "读取失败，下次检查后会重试。"
                  : "自动检查保存的作品会出现在这里。",
              ),
            }),
      ],
    })
  );
}
const T = "ui-button ui-button-secondary ui-button-sm";
function Dt() {
  return null;
}
function Tt({
  scheduler: e,
  pro: s,
  loggedIn: n,
  autoEnabled: o,
  onEnable: r,
}) {
  const c = _(),
    a = w(Q),
    i = (e == null ? void 0 : e.paused_reason) ?? "";
  if (!n || i === "cookie_expired")
    return {
      reason: "cookie_expired",
      text: c(...ut),
      actions: t.jsx("button", {
        type: "button",
        className: T,
        onClick: () => void window.api.openLoginWindow(),
        "data-testid": "subscriptions-banner-action",
        children: c("登录抖音"),
      }),
    };
  if (a) return { reason: "service_down", text: c(...ht) };
  if (!s || i === "pro_required" || i === "pro_expired")
    return {
      reason: i || "pro_required",
      text: c(...bt),
      actions: t.jsx(Dt, {}),
    };
  if (i === "disabled" || o === !1)
    return {
      reason: "disabled",
      text: c(...pt),
      actions: t.jsx("button", {
        type: "button",
        className: T,
        onClick: r,
        "data-testid": "subscriptions-banner-action",
        children: c(...mt),
      }),
    };
  if (i === "rate_limited") {
    const l = y((e == null ? void 0 : e.next_run_at) ?? null);
    return {
      reason: i,
      text: c(
        `触发平台限流，已退避到 ${l}，到时会自动接着检查。`,
        `Rate limited by the platform. Checks resume automatically at ${l}.`,
      ),
    };
  }
  return i === "disk_low" ? { reason: i, text: c(Te), error: !0 } : null;
}
function $t(e) {
  const s = Tt(e);
  return s
    ? t.jsx("div", {
        "data-testid": "subscriptions-banner",
        "data-paused-reason": s.reason,
        className: "contents",
        children: t.jsx(X, {
          actions: s.actions,
          error: s.error,
          children: s.text,
        }),
      })
    : null;
}
const $ = {
  off: ["已关闭", "Off"],
  checking: ["正在检查", "Checking"],
  waiting: ["等待开播", "Waiting for live"],
  unknown: ["状态未知，稍后重查", "Status unknown · retrying"],
  queued: ["等待录制名额", "Waiting for a recording slot"],
  recording: ["正在录制", "Recording"],
  connecting: ["正在连接直播", "Connecting"],
  reconnecting: ["正在重连", "Reconnecting"],
  saving: ["正在停止并保存", "Stopping and saving"],
  stopped: ["本场已停，等待下一场", "Stopped for this broadcast"],
  retry: ["录制中断，稍后重查", "Interrupted · retrying"],
  login_required: ["请登录抖音", "Sign in to Douyin"],
  pro_required: ["需要激活 Pro", "Requires Pro"],
};
function Ft({
  entry: e,
  name: s,
  canStart: n,
  onToggle: o,
  onStop: r,
  onOpen: c,
}) {
  const a = _(),
    i = e.live_watch,
    l = i == null ? void 0 : i.job_id,
    u = !!(i != null && i.enabled),
    b = (i == null ? void 0 : i.state) ?? "off",
    [d, p] = h.useState(!1),
    m = async (x) => {
      p(!0);
      try {
        await x();
      } finally {
        p(!1);
      }
    };
  return t.jsxs("div", {
    className: "subs-mode",
    "data-live-state": b,
    children: [
      t.jsxs("label", {
        className: "subs-mode-label",
        children: [
          t.jsx(ee, { size: 14, "aria-hidden": !0 }),
          a("开播自动录制", "Auto-record live"),
          t.jsx("input", {
            type: "checkbox",
            className: "ui-switch",
            checked: u,
            disabled: d || (!u && !n),
            "aria-label": a(`${s} 开播自动录制`, `Auto-record live for ${s}`),
            onChange: () =>
              void m(() => (o == null ? void 0 : o(e.sec_uid, !u))),
          }),
        ],
      }),
      t.jsxs("div", {
        className: "subs-live-detail",
        children: [
          t.jsx("span", {
            "aria-live": "polite",
            children: a(...($[b] ?? $.unknown)),
          }),
          l &&
            t.jsxs(t.Fragment, {
              children: [
                t.jsx("button", {
                  type: "button",
                  className: "acct-link",
                  onClick: () => (c == null ? void 0 : c(l)),
                  children: a("查看任务", "View task"),
                }),
                b !== "saving" &&
                  t.jsx("button", {
                    type: "button",
                    className: "acct-link",
                    disabled: d,
                    onClick: () => void m(() => (r == null ? void 0 : r(l))),
                    children: a("停止本场并保存", "Stop and save"),
                  }),
              ],
            }),
        ],
      }),
    ],
  });
}
function Bt(e) {
  const s = h.useRef(null),
    [n, o] = h.useState(typeof IntersectionObserver > "u"),
    [r, c] = h.useState(null),
    [a, i] = h.useState(!0);
  return (
    h.useEffect(() => {
      if (n || !s.current) return;
      const l = new IntersectionObserver(
        ([u]) => {
          u.isIntersecting && o(!0);
        },
        { rootMargin: "160px" },
      );
      return (l.observe(s.current), () => l.disconnect());
    }, [n]),
    h.useEffect(() => {
      if (!n) return;
      const l = new AbortController();
      return (
        i(!0),
        c(null),
        f.subscriptions
          .profile(e, l.signal)
          .then((u) => {
            l.signal.aborted || c(u);
          })
          .catch(() => {})
          .finally(() => {
            l.signal.aborted || i(!1);
          }),
        () => l.abort()
      );
    }, [e, n]),
    { ref: s, profile: r, loading: a }
  );
}
const F = new Map();
function Pt(e, s) {
  const n = e === "en-US" ? "en-US" : "zh-CN";
  let o = F.get(n);
  return (
    o ||
      ((o = new Intl.NumberFormat(n, {
        notation: "compact",
        maximumFractionDigits: 1,
      })),
      F.set(n, o)),
    o.format(s)
  );
}
function Mt(e, s, n, o) {
  const r =
      s != null && s.unique_id
        ? `${o("抖音号", "Douyin ID")} ${s.unique_id}`
        : `${o(ge)} ${e.sec_uid}`,
    c = new Date(e.added_at * 1e3).toLocaleDateString(
      n === "en-US" ? "en-US" : "zh-CN",
    ),
    a = [o(...dt(r, c))],
    i = [
      (s == null ? void 0 : s.follower_count) != null &&
        `${o(ke)} ${Pt(n, s.follower_count)}`,
      (s == null ? void 0 : s.aweme_count) != null &&
        `${o(ve)} ${s.aweme_count.toLocaleString(n === "en-US" ? "en-US" : "zh-CN")}`,
    ].filter(Boolean);
  return (
    i.length && a.push(i.join(" · ")),
    s != null && s.signature && a.push(s.signature),
    a.join(`
`)
  );
}
function Ut({ entry: e, now: s }) {
  var i;
  const n = _(),
    o = C((l) => l.uiLanguage),
    r = v(e).kind,
    c = Lt(e),
    a = [];
  return (
    r === "paused"
      ? ((i = e.live_watch) != null && i.enabled) || a.push({ text: n(...Ze) })
      : r === "backlog"
        ? a.push({ text: n(...tt(e.pending_backlog)) })
        : r === "login"
          ? a.push({ text: n(...et) })
          : e.last_check_at == null && !e.last_check_status
            ? a.push({ text: n($e) })
            : a.push({
                text: `${n(je)} ${e.last_check_at != null ? M(e.last_check_at, s, o) : n(Ne)}`,
              }),
    c && a.push({ text: n(c.zh, c.en), testId: "subscriptions-row-result" }),
    e.last_error && a.push({ text: n(...at(e.last_error)) }),
    e.auto_download_count > 0 &&
      a.push({ text: n(...st(e.auto_download_count)) }),
    e.skipped_count > 0 &&
      a.push({
        text: n(...nt(e.skipped_count)),
        testId: "subscriptions-row-skipped",
      }),
    a.length
      ? t.jsx("span", {
          className: "subs-row-line",
          title: a.map((l) => l.text).join(" · "),
          children: a.map((l, u) =>
            t.jsxs(
              h.Fragment,
              {
                children: [
                  u > 0 && " · ",
                  t.jsx("span", { "data-testid": l.testId, children: l.text }),
                ],
              },
              u,
            ),
          ),
        })
      : null
  );
}
function zt({ entry: e, profile: s, name: n, now: o }) {
  const r = _(),
    c = C((a) => a.uiLanguage);
  return t.jsxs("div", {
    className: "subs-row-text",
    children: [
      t.jsx("h3", {
        className: "subs-row-name",
        title: Mt(e, s, c, r),
        children: n,
      }),
      t.jsx(Ut, { entry: e, now: o }),
    ],
  });
}
const N = 14;
async function Gt(e) {
  try {
    await window.api.openExternal(
      `https://www.douyin.com/user/${encodeURIComponent(e)}`,
    );
  } catch (s) {
    g.errorFrom(s);
  }
}
function Ht({ entry: e }) {
  const s = _(),
    { tone: n, icon: o } = St(e);
  return t.jsxs("span", {
    className: `ui-status ${n}`,
    "data-testid": "subscriptions-row-status",
    children: [t.jsx(o, { size: 13, "aria-hidden": !0 }), s(v(e).label)],
  });
}
function Vt({ props: e, onBacklog: s }) {
  const n = _(),
    { entry: o, canCheck: r, onCheck: c } = e,
    a = v(o).kind,
    i = "ui-button ui-button-secondary ui-button-sm";
  return a === "backlog"
    ? t.jsx("button", {
        type: "button",
        className: i,
        onClick: s,
        "data-testid": "subscriptions-row-backlog",
        children: n(...it),
      })
    : a === "login"
      ? t.jsx("button", {
          type: "button",
          className: i,
          onClick: () => void window.api.openLoginWindow(),
          children: n("登录抖音"),
        })
      : a !== "error" || !c
        ? null
        : t.jsx("button", {
            type: "button",
            className: i,
            disabled: !r,
            title: r ? void 0 : n(...k),
            onClick: () => c(o.sec_uid),
            children: n("重试"),
          });
}
function Wt(e, s, n) {
  const { entry: o, canCheck: r, onCheck: c } = e,
    a = !!c && o.enabled && !o.pending_backlog;
  return [
    {
      id: "check",
      label: s(...ot),
      leadingIcon: t.jsx(B, { size: N, "aria-hidden": !0 }),
      disabled: !a || !r,
      disabledReason: a ? s(...k) : void 0,
      onSelect: () => (c == null ? void 0 : c(o.sec_uid)),
    },
    {
      id: "saved",
      label: s(...ct),
      leadingIcon: t.jsx(se, { size: N, "aria-hidden": !0 }),
      testId: "subscriptions-row-history",
      onSelect: () => e.onViewHistory(o.sec_uid),
    },
    {
      id: "profile",
      label: s(...rt),
      leadingIcon: t.jsx(ne, { size: N, "aria-hidden": !0 }),
      onSelect: () => void Gt(o.sec_uid),
    },
    {
      id: "delete",
      label: s(...lt),
      leadingIcon: t.jsx(ae, { size: N, "aria-hidden": !0 }),
      destructive: !0,
      separatorBefore: !0,
      testId: "subscriptions-row-delete",
      onSelect: n,
    },
  ];
}
function Kt({ props: e, name: s, dialog: n, onClose: o }) {
  const r = _(),
    { entry: c, onDelete: a, onConfirmBacklog: i } = e,
    l = (u) => {
      (o(), i(c.sec_uid, u));
    };
  return t.jsxs(t.Fragment, {
    children: [
      t.jsx(L, {
        open: n === "backlog",
        title: r(Pe),
        body: t.jsxs("div", {
          className: "space-y-2",
          children: [
            t.jsx("p", { className: "font-medium text-fg", children: s }),
            t.jsx("p", { children: r(ze) }),
            t.jsx("p", { children: r(Ge) }),
          ],
        }),
        primaryLabel: r(Me),
        onPrimary: () => l("start_fresh"),
        secondaryLabel: r(Ue),
        secondaryDisabled: !e.canCheck,
        onSecondary: () => l("catch_up"),
        onDismiss: o,
      }),
      t.jsx(L, {
        open: n === "delete",
        title: r(He),
        body: t.jsxs(t.Fragment, {
          children: [
            t.jsx("p", { className: "mb-2 font-medium text-fg", children: s }),
            t.jsx("p", { children: r(Ve) }),
          ],
        }),
        primaryLabel: r(We),
        onPrimary: () => {
          (o(), a(c.sec_uid));
        },
        onDismiss: o,
        variant: "danger",
      }),
    ],
  });
}
function qt(e) {
  const s = _(),
    { entry: n, onToggleEnabled: o, now: r } = e,
    [c, a] = h.useState(null),
    { ref: i, profile: l, loading: u } = Bt(n.sec_uid),
    b = (l == null ? void 0 : l.nickname) || n.nickname || s(u ? fe : xe);
  return t.jsxs("div", {
    ref: i,
    className: "subs-row",
    "data-testid": "subscriptions-row",
    "data-sec-uid": n.sec_uid,
    children: [
      t.jsx(ue, {
        src: (l == null ? void 0 : l.avatar_url) || n.avatar_url,
        alt: b,
        nickname: b,
        size: 34,
      }),
      t.jsx(zt, { entry: n, profile: l, name: b, now: r ?? Date.now() }),
      t.jsx(te, { items: Wt(e, s, () => a("delete")) }),
      t.jsxs("div", {
        className: "subs-modes",
        children: [
          t.jsxs("div", {
            className: "subs-mode",
            children: [
              t.jsxs("label", {
                className: "subs-mode-label",
                children: [
                  t.jsx(P, { size: 14, "aria-hidden": !0 }),
                  s("作品自动下载", "Auto-save posts"),
                  t.jsx("input", {
                    type: "checkbox",
                    className: "ui-switch",
                    checked: n.enabled,
                    onChange: (d) => o(n.sec_uid, d.target.checked),
                    "aria-label": s(
                      `${b} 作品自动下载`,
                      `Auto-save posts for ${b}`,
                    ),
                    "data-testid": "subscriptions-row-checkbox",
                  }),
                ],
              }),
              t.jsxs("div", {
                className: "subs-live-detail",
                children: [
                  t.jsx(Ht, { entry: n }),
                  t.jsx(Vt, { props: e, onBacklog: () => a("backlog") }),
                ],
              }),
            ],
          }),
          t.jsx(Ft, {
            entry: n,
            name: b,
            canStart: !!e.canCheck,
            onToggle: e.onToggleLive,
            onStop: e.onStopLive,
            onOpen: e.onOpenLive,
          }),
        ],
      }),
      t.jsx(Kt, { props: e, name: b, dialog: c, onClose: () => a(null) }),
    ],
  });
}
function Yt(e) {
  const [s, n] = h.useState(null),
    [o, r] = h.useState(""),
    [c, a] = h.useState(!1),
    [i, l] = h.useState(0);
  h.useEffect(() => {
    var p, m;
    let d = !0;
    return (
      r(""),
      (m = (p = f).getSettings) == null ||
        m
          .call(p)
          .then((x) => {
            d && n(x.auto_download);
          })
          .catch(() => {
            d && r("无法读取自动检查设置");
          }),
      () => {
        d = !1;
      }
    );
  }, [i]);
  const u = h.useCallback(
      async (d) => {
        if (!s || c) return;
        const p = { ...s, ...d };
        (n(p), a(!0), r(""));
        try {
          (await be({ auto_download: p }), e == null || e());
        } catch {
          r("保存失败，输入已保留。请重试。");
        } finally {
          a(!1);
        }
      },
      [s, c, e],
    ),
    b = h.useCallback(() => {
      s ? u({}) : l((d) => d + 1);
    }, [s, u]);
  return { settings: s, error: o, saving: c, save: u, retry: b };
}
const Xt = 3e4,
  Qt = 4e3;
function Jt() {
  const [e, s] = h.useState([]),
    [n, o] = h.useState(null),
    [r, c] = h.useState(!0),
    a = h.useRef(0),
    i = h.useCallback(async () => {
      const u = ++a.current;
      try {
        const b = await f.subscriptions.list();
        if (u !== a.current) return;
        (s(b.entries), o(b.scheduler));
      } catch {
      } finally {
        u === a.current && c(!1);
      }
    }, []),
    l = e.some((u) => {
      var b, d;
      return (
        ((b = u.live_watch) == null ? void 0 : b.enabled) ||
        ((d = u.live_watch) == null ? void 0 : d.job_id)
      );
    })
      ? Qt
      : Xt;
  return (
    h.useEffect(() => {
      let u = !0,
        b;
      async function d() {
        (await i(), u && (b = window.setTimeout(() => void d(), l)));
      }
      return (
        d(),
        () => {
          ((u = !1), window.clearTimeout(b));
        }
      );
    }, [i, l]),
    { entries: e, scheduler: n, loading: r, refetch: i }
  );
}
function Zt(e, s) {
  e instanceof S && e.status === 400 && e.body.includes("INVALID_URL")
    ? g.error(s(Le))
    : e instanceof S && e.body.includes("RESOLVE_FAILED")
      ? g.error(s(ye))
      : g.errorFrom(e);
}
function es({ onAdded: e, canCheck: s }) {
  const n = _(),
    [o, r] = h.useState(""),
    [c, a] = h.useState(!1),
    [i, l] = h.useState(!1);
  async function u() {
    const b = o.trim();
    if (!(!b || i || (c && !s))) {
      l(!0);
      try {
        const d = await f.subscriptions.add(b, c ? "live" : "works");
        (g.success(
          c
            ? n("已开启直播监控", "Live monitoring enabled")
            : d.created
              ? n(Se)
              : n("已开启作品自动下载", "Automatic post downloads enabled"),
        ),
          r(""),
          await e());
      } catch (d) {
        Zt(d, n);
      } finally {
        l(!1);
      }
    }
  }
  return t.jsxs("form", {
    className: "acct-card acct-pad",
    onSubmit: (b) => {
      (b.preventDefault(), u());
    },
    children: [
      t.jsx("div", {
        className: "acct-head",
        children: t.jsx("h2", {
          children: t.jsx("label", {
            htmlFor: "subscription-url",
            children: n(Ce, "Add subscription"),
          }),
        }),
      }),
      t.jsxs("div", {
        className: "subs-kind",
        role: "group",
        "aria-label": n("订阅方式", "Subscription type"),
        children: [
          t.jsx("button", {
            type: "button",
            disabled: i,
            "aria-pressed": !c,
            onClick: () => a(!1),
            children: n("新作品", "New posts"),
          }),
          t.jsx("button", {
            type: "button",
            disabled: i,
            "aria-pressed": c,
            onClick: () => a(!0),
            children: n("直播", "Live"),
          }),
        ],
      }),
      t.jsxs("div", {
        className: "subs-add",
        children: [
          t.jsxs("span", {
            className: "subs-add-input",
            children: [
              t.jsx(me, { size: 15, "aria-hidden": !0 }),
              t.jsx("input", {
                id: "subscription-url",
                type: "text",
                className: "ui-input",
                value: o,
                onChange: (b) => r(b.target.value),
                placeholder: n(we),
                disabled: i,
                spellCheck: !1,
                "aria-describedby": "subscription-add-hint",
                "data-testid": "subscriptions-add-input",
              }),
            ],
          }),
          t.jsxs("button", {
            type: "submit",
            className: "ui-button ui-button-primary",
            disabled: i || !o.trim() || (c && !s),
            "data-testid": "subscriptions-add-button",
            children: [
              i
                ? t.jsx(ce, {
                    size: 15,
                    className: "animate-spin motion-reduce:animate-none",
                    "aria-hidden": !0,
                  })
                : t.jsx(he, { size: 15, "aria-hidden": !0 }),
              i ? n(I) : n(...jt),
            ],
          }),
        ],
      }),
      t.jsx("p", {
        id: "subscription-add-hint",
        className: "acct-hint",
        role: i ? "status" : void 0,
        children: i
          ? n(I)
          : c
            ? s
              ? n(
                  "视频下载工具 运行时约每分钟检查一次，开播后自动录制。",
                  "Checks about once a minute while Video Download Tool is running. Recording starts when the creator goes live.",
                )
              : n(...k)
            : n(Ee),
      }),
    ],
  });
}
function ts({ entries: e, loading: s, children: n }) {
  const o = _(),
    r = U(),
    c = t.jsx("button", {
      type: "button",
      className: "acct-link",
      onClick: () => r("/following"),
      children: o(...Xe),
    });
  if (s && e.length === 0)
    return t.jsx("div", {
      className: "acct-card acct-list",
      children: t.jsx("div", {
        className: "acct-empty",
        "data-testid": "subscriptions-loading",
        children: o(Fe),
      }),
    });
  if (e.length === 0)
    return t.jsx("div", {
      className: "acct-card acct-list",
      children: t.jsxs("div", {
        className: "acct-empty",
        "data-testid": "subscriptions-empty",
        children: [
          t.jsx(re, { size: 150 }),
          t.jsx("b", { children: o(...Qe) }),
          t.jsx("span", { children: o(...Je) }),
          c,
        ],
      }),
    });
  const a = e.filter((i) => i.enabled).length;
  return t.jsxs("div", {
    className: "acct-card acct-list",
    "data-testid": "subscriptions-list",
    children: [
      t.jsxs("div", {
        className: "acct-list-head",
        children: [
          t.jsx("span", {
            children: o(
              ...Ye(
                e.length,
                a,
                e.filter((i) => {
                  var l;
                  return (l = i.live_watch) == null ? void 0 : l.enabled;
                }).length,
              ),
            ),
          }),
          t.jsx("span", { className: "acct-sp" }),
          c,
        ],
      }),
      t.jsx("div", { className: "acct-rows", children: n }),
    ],
  });
}
function ss(e, s, n) {
  const o = _(),
    r = U(),
    [c, a] = h.useState(!1),
    i = h.useCallback(
      async (d, p) => {
        try {
          (await d(), p && g.success(p), await s());
        } catch (m) {
          g.errorFrom(m);
        }
      },
      [s],
    ),
    l = h.useCallback(
      (d) => {
        var m, x;
        const p =
          (x =
            (m = e.find((z) => z.sec_uid === d)) == null
              ? void 0
              : m.nickname) == null
            ? void 0
            : x.trim();
        r(
          p
            ? `/history?view_author=${encodeURIComponent(p)}`
            : `/history?author=${encodeURIComponent(d)}`,
        );
      },
      [r, e],
    ),
    u = h.useCallback(
      async (d) => {
        if (!n) {
          g.warn(o(...k));
          return;
        }
        try {
          ((await f.subscriptions.check({ force: d })).status ===
            "already-in-progress" && g.info(o(Ie)),
            await s());
        } catch (p) {
          if (p instanceof S && p.status === 409) {
            a(!0);
            return;
          }
          g.errorFrom(p);
        }
      },
      [s, n, o],
    );
  return {
    row: {
      onCheck: (d) => void i(() => f.subscriptions.check({ sec_uid: d })),
      onToggleLive: (d, p) =>
        i(() => f.subscriptions.update(d, { live_enabled: p })),
      onStopLive: (d) => i(() => f.stopJob(d)),
      onOpenLive: (d) => r(`/batch?focus=${encodeURIComponent(d)}`),
      onToggleEnabled: (d, p) =>
        void i(() => f.subscriptions.update(d, { enabled: p })),
      onDelete: (d) => void i(() => f.subscriptions.remove(d), o(Ke)),
      onConfirmBacklog: (d, p) =>
        void i(() => f.subscriptions.confirmBacklog(d, p)),
      onViewHistory: l,
    },
    runCheck: u,
    backoffOpen: c,
    setBackoffOpen: a,
  };
}
function bs() {
  var m;
  const e = _(),
    s = w(ie),
    n = C((x) => x.loggedIn),
    o = s && n,
    { entries: r, scheduler: c, loading: a, refetch: i } = Jt(),
    l = Yt(() => void i()),
    { row: u, runCheck: b, backoffOpen: d, setBackoffOpen: p } = ss(r, i, o);
  return t.jsxs("div", {
    className: "acct-page",
    "data-testid": "subscriptions-page",
    children: [
      t.jsx(oe, { variant: "compact", title: e(_e), subtitle: e(...qe) }),
      t.jsx($t, {
        scheduler: c,
        pro: s,
        loggedIn: n,
        autoEnabled: ((m = l.settings) == null ? void 0 : m.enabled) ?? null,
        onEnable: () => void l.save({ enabled: !0 }),
      }),
      t.jsxs("div", {
        className: "subs-duo",
        children: [
          t.jsx(ts, {
            entries: r,
            loading: a,
            children: r.map((x) =>
              t.jsx(qt, { entry: x, canCheck: o, ...u }, x.sec_uid),
            ),
          }),
          t.jsxs("aside", {
            className: "subs-side",
            children: [
              t.jsx(es, { onAdded: i, canCheck: o }),
              t.jsx(It, {
                auto: l,
                scheduler: c,
                pro: s,
                loggedIn: n,
                onCheck: () => void b(!1),
              }),
              t.jsx(Rt, {}),
            ],
          }),
        ],
      }),
      t.jsx(L, {
        open: d,
        title: e(Oe),
        body: e(Re),
        primaryLabel: e(De),
        onPrimary: () => {
          (p(!1), b(!0));
        },
        onDismiss: () => p(!1),
      }),
    ],
  });
}
export { bs as default };
