import { r as b, j as t } from "./styles-iON4_R7f.js";
import {
  u as $,
  a as h,
  r as S,
  B as E,
  b as q,
  N as f,
  D as T,
  t as w,
  e as x,
  c as o,
  d as g,
  F as A,
  U as z,
  L as F,
  M,
  f as O,
  g as _,
  h as K,
  E as U,
  i as Q,
  j as N,
  s as B,
  k as X,
  l as Y,
  C as Z,
  m as W,
  n as H,
  o as J,
  X as V,
  P as G,
  p as ee,
  A as se,
  q as te,
  v as ne,
  T as ae,
} from "./main-BaTcK_Oz.js";
import { C as re } from "./circle-check-g5fqi-Bx.js";
import { T as P } from "./SettingsTail-DlMI0H2S.js";
import { S as ie } from "./scan-search-B0P-ZyJG.js";
import { W as le } from "./WindowedRows-DcYO6-97.js";
import "./index-DvYmsiNZ.js";
function ce() {
  const e = $((n) => n.loggedIn),
    s = h();
  return (
    b.useEffect(() => {
      S();
      const n = window.api.onCookiesChanged(() => {
        S(!0);
      });
      return () => n();
    }, []),
    e
      ? null
      : t.jsx(E, {
          variant: "warn",
          title: s("尚未登录抖音", "Not signed in to Douyin"),
          action: {
            label: s("登录", "Sign in"),
            onClick: () => window.api.openLoginWindow(),
          },
          children: s(
            "用户主页批量任务、收藏夹、登录态 Cookie 所限的内容都需要先登录。 登录窗口内嵌，无需手动复制 Cookie。",
            "Creator profile batch tasks, saved folders and anything limited by sign-in cookies require you to sign in first. The sign-in window is built in, so you do not need to copy cookies manually.",
          ),
        })
  );
}
const oe = {
  pending: "待处理",
  running: "下载中",
  success: "成功",
  partial: "部分成功",
  failed: "失败",
  skipped: "已跳过",
  cancelled: "已取消",
};
function R(e) {
  return e.status === "failed" || e.status === "partial";
}
function I(e) {
  return [...new Set(e.filter(R).map((s) => s.normalizedUrl))];
}
function ue(e) {
  return R(e)
    ? e.failureReason ||
        e.rawError ||
        (e.error && q[e.error]) ||
        "未提供具体失败原因"
    : "";
}
function C(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return null;
  const s = new Date(e);
  return Number.isNaN(s.getTime()) ? null : s.toISOString();
}
function de(e, s) {
  var n, a, r, i;
  return {
    sequence: s + 1,
    original_url: e.rawUrl,
    url: e.normalizedUrl,
    url_type: e.urlType ?? e.kind,
    status: e.status,
    status_label: oe[e.status],
    total: ((n = e.stats) == null ? void 0 : n.total) ?? null,
    success: ((a = e.stats) == null ? void 0 : a.success) ?? null,
    failed: ((r = e.stats) == null ? void 0 : r.failed) ?? null,
    skipped: ((i = e.stats) == null ? void 0 : i.skipped) ?? null,
    failure_reason: ue(e),
    error_code: e.error,
    job_id: e.jobId,
    started_at: C(e.startedAt),
    ended_at: C(e.endedAt),
  };
}
function me(e) {
  const s = e == null ? "" : String(e),
    n = /^\s*[=+\-@]/.test(s) || /^[\t\r]/.test(s) ? `'${s}` : s;
  return /[",\r\n]/.test(n) ? `"${n.replace(/"/g, '""')}"` : n;
}
function he(e, s, n) {
  const a = e.map(de);
  return s === "json"
    ? JSON.stringify({ exported_at: n.toISOString(), results: a }, null, 2)
    : "\uFEFF" +
        [
          Object.keys(a[0]).join(","),
          ...a.map((i) => Object.values(i).map(me).join(",")),
        ].join(`\r
`) +
        `\r
`;
}
function pe(e, s, n = new Date()) {
  if (!e.length) return null;
  const a = s === "failed-links" ? I(e) : [];
  if (s === "failed-links" && !a.length) return null;
  const r = s === "failed-links" ? "txt" : s,
    i = n
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");
  return {
    count: s === "failed-links" ? a.length : e.length,
    options: {
      defaultName: `douzy-batch-${s === "failed-links" ? "failed-links" : "results"}-${i}.${r}`,
      content:
        s === "failed-links"
          ? a.join(`\r
`) +
            `\r
`
          : he(e, s, n),
      filters: [{ name: r.toUpperCase(), extensions: [r] }],
    },
  };
}
const be = [
  { format: "csv", label: "导出结果 CSV" },
  { format: "json", label: "导出结果 JSON" },
  { format: "failed-links", label: "仅导出失败链接" },
];
function xe({ items: e, disabled: s = !1 }) {
  const n = h(),
    [a, r] = b.useState(!1),
    i = I(e).length > 0;
  async function u(d) {
    if (a || s) return;
    const l = pe(e, d);
    if (l) {
      r(!0);
      try {
        if ("cancelled" in (await window.api.saveDialog(l.options))) return;
        w.success(
          d === "failed-links"
            ? n(
                `已导出 ${l.count} 条失败链接`,
                `Exported ${l.count} failed ${x(l.count, "link")}`,
              )
            : n(
                `已导出 ${l.count} 条结果`,
                `Exported ${l.count} ${x(l.count, "result")}`,
              ),
        );
      } catch (c) {
        w.errorFrom(c);
      } finally {
        r(!1);
      }
    }
  }
  return t.jsxs("div", {
    role: "group",
    "aria-label": n("批量结果导出"),
    "aria-busy": a,
    className: "space-y-2",
    children: [
      t.jsx("div", {
        className: "flex flex-wrap gap-2",
        children: be.map(({ format: d, label: l }) =>
          t.jsx(
            f,
            {
              variant: "ghost",
              size: "sm",
              leading: t.jsx(T, { size: 12, "aria-hidden": "true" }),
              disabled: s || a || !e.length || (d === "failed-links" && !i),
              title:
                d === "failed-links" && !i
                  ? n("当前没有失败或部分成功的链接")
                  : void 0,
              onClick: () => void u(d),
              children: n(l),
            },
            d,
          ),
        ),
      }),
      t.jsx("p", {
        className: "text-xs text-muted",
        children: n(
          "每个提交链接一行，包含当前状态、成功／失败数量和失败原因；失败链接 TXT 包含部分成功的任务入口，可重新导入。",
        ),
      }),
    ],
  });
}
function D(e) {
  const s = { N: e.length, X: 0, P: 0, Y: 0, Z: 0, K: 0 };
  for (const n of e)
    n.status === "success"
      ? (s.X += 1)
      : n.status === "partial"
        ? (s.P += 1)
        : n.status === "failed"
          ? (s.Y += 1)
          : n.status === "skipped"
            ? (s.Z += 1)
            : n.status === "cancelled" && (s.K += 1);
  return s;
}
function L() {
  const e = h(),
    s = o((l) => l.parseSummary);
  if (!s) return null;
  const { recognized: n, deduped: a, skipped: r, discarded: i } = s,
    u = n - a,
    d = [
      e(`识别 ${n} 条`, `${n} recognized`),
      e(`去重后 ${a} 条`, `${a} after removing duplicates`),
      r > 0 &&
        e(
          `其中 ${r} 条无法处理（已跳过）`,
          `${r} cannot be processed (skipped)`,
        ),
      i > 0 &&
        e(`丢弃 ${i} 段无效内容`, `${i} invalid ${x(i, "segment")} discarded`),
      u > 0 &&
        e(
          `去重合并 ${u} 条（K = N - M）`,
          `${u} ${x(u, "duplicate")} merged (K = N - M)`,
        ),
    ].filter((l) => typeof l == "string");
  return t.jsx("span", {
    className: "bq-sum",
    children: d.map((l, c) =>
      t.jsxs(
        b.Fragment,
        { children: [c > 0 && " · ", t.jsx("span", { children: l })] },
        l,
      ),
    ),
  });
}
function fe() {
  const e = h(),
    s = o((p) => p.items),
    { N: n, X: a, P: r, Y: i, Z: u, K: d } = b.useMemo(() => D(s), [s]),
    l = a + r + i + u + d,
    c = n === 0 ? 0 : Math.round((l / n) * 100);
  return t.jsxs("div", {
    className: "bq-prog",
    "aria-live": "polite",
    children: [
      t.jsx("span", { children: e(`总数 ${n}`, `Total ${n}`) }),
      t.jsx("span", { children: e(`已完成 ${l}`, `Done ${l}`) }),
      t.jsx("span", {
        className: "text-ok",
        children: e(`成功 ${a}`, `Succeeded ${a}`),
      }),
      t.jsx("span", {
        className: "text-warn",
        children: e(`部分成功 ${r}`, `Partial ${r}`),
      }),
      t.jsx("span", {
        className: "text-bad",
        children: e(`失败 ${i}`, `Failed ${i}`),
      }),
      t.jsx("span", {
        className: "text-warn",
        children: e(`跳过 ${u}`, `Skipped ${u}`),
      }),
      t.jsx("span", {
        className: "text-muted",
        children: e(`已取消 ${d}`, `Cancelled ${d}`),
      }),
      t.jsx("span", {
        className: "bq-prog-bar",
        children: t.jsx("i", { style: { width: `${c}%` } }),
      }),
    ],
  });
}
function ge() {
  const e = o((u) => u.items),
    s = o((u) => u.dismissSummary),
    n = o((u) => u.retryFailed),
    a = h(),
    r = b.useMemo(() => D(e), [e]),
    i = r.Y + r.K > 0;
  return t.jsxs("div", {
    className: "bq-done",
    children: [
      t.jsx(re, { size: 18, className: "bq-done-icon", "aria-hidden": !0 }),
      t.jsxs("div", {
        className: "bq-done-text",
        children: [
          t.jsx("b", { children: a("批量任务完成", "Batch task complete") }),
          t.jsx("p", {
            children: a(
              `批量任务完成：成功 ${r.X} 条、部分成功 ${r.P} 条、失败 ${r.Y} 条、跳过 ${r.Z} 条、取消 ${r.K} 条（共 ${r.N} 条）`,
              `Batch task complete: ${r.X} succeeded, ${r.P} partial, ${r.Y} failed, ${r.Z} skipped, ${r.K} cancelled (${r.N} in total)`,
            ),
          }),
        ],
      }),
      t.jsxs("div", {
        className: "bq-done-acts",
        children: [
          i &&
            t.jsx(g, {
              variant: "primary",
              size: "sm",
              onClick: n,
              children: a("重跑失败项", "Run failed items again"),
            }),
          t.jsx(g, {
            variant: "ghost",
            size: "sm",
            onClick: s,
            children: a("关闭摘要", "Close summary"),
          }),
        ],
      }),
    ],
  });
}
const je = [
    [
      ["贴入链接", "Paste links"],
      ["每行一条，一次可以贴很多条", "One per line, as many as you like"],
    ],
    [
      ["解析", "Parse"],
      [
        "先看清每一条是什么，重复的自动合并",
        "See what each link is; duplicates are merged",
      ],
    ],
    [
      ["一起提交", "Submit together"],
      [
        "按顺序一条一条处理，每条是任务中心里的一个任务",
        "Processed one by one in order; each becomes a task in Tasks",
      ],
    ],
  ],
  ke = [
    [
      A,
      ["视频 / 图文", "Videos / photo posts"],
      "douyin.com/video/… · douyin.com/note/…",
      ["直接保存", "Saved directly"],
    ],
    [
      z,
      ["博主主页", "Creator profiles"],
      "douyin.com/user/…",
      ["默认全部作品", "All posts by default"],
    ],
    [
      F,
      ["合集", "Collections"],
      "douyin.com/collection/…",
      ["整套保存", "Saved as a whole"],
    ],
    [
      M,
      ["音乐", "Sounds"],
      "douyin.com/music/…",
      ["保存音频", "Saves the audio"],
    ],
    [
      O,
      ["分享短链", "Share short links"],
      "v.douyin.com/…",
      ["自动展开后识别", "Expanded, then recognized"],
    ],
  ];
function ye() {
  const e = h(),
    s = o((n) => n.parseSummary) !== null;
  return t.jsxs("section", {
    className: "acct-card acct-list bq-list",
    "data-testid": "batch-guide",
    children: [
      t.jsx("div", {
        className: "bq-steps",
        children: je.map(([n, a], r) =>
          t.jsxs(
            "div",
            {
              className: "bq-step",
              children: [
                t.jsx("i", { children: r + 1 }),
                t.jsx("b", { children: e(...n) }),
                t.jsx("span", { children: e(...a) }),
              ],
            },
            n[0],
          ),
        ),
      }),
      t.jsxs("div", {
        className: "acct-list-head",
        children: [
          t.jsx("span", { children: e("能识别的链接", "Supported links") }),
          s &&
            t.jsxs(t.Fragment, {
              children: [t.jsx("span", { className: "acct-sp" }), t.jsx(L, {})],
            }),
        ],
      }),
      t.jsxs("div", {
        className: "acct-rows bq-rows",
        children: [
          ke.map(([n, a, r, i]) =>
            t.jsxs(
              "div",
              {
                className: "bq-kind",
                children: [
                  t.jsx("span", {
                    className: "bq-kind-mark",
                    children: t.jsx(n, { size: 16, "aria-hidden": !0 }),
                  }),
                  t.jsxs("span", {
                    className: "bq-text",
                    children: [
                      t.jsx("b", { children: e(...a) }),
                      t.jsx("span", { className: "bq-url", children: r }),
                    ],
                  }),
                  t.jsx("span", {
                    className: "bq-kind-how",
                    children: e(...i),
                  }),
                ],
              },
              a[0],
            ),
          ),
          t.jsx("div", {
            className: "settings-tail",
            children: t.jsx(P, {
              platform: "douyin",
              title: e("解析结果会列在这里", "Parse results appear here"),
              sub: e(
                "重复的会合并，无法处理的会标为已跳过，不会提交",
                "Duplicates are merged; links that can’t be processed are marked skipped and won’t be submitted",
              ),
            }),
          }),
        ],
      }),
    ],
  });
}
const v = 65536;
function we(e) {
  return e
    .split(
      `
`,
    )
    .filter((s) => s.trim() !== "").length;
}
function Ne(e, s, n, a) {
  return !e && !s && !n
    ? a("解析链接", "Parse links")
    : e
      ? a("解析链接（需要启用内测）", "Parse links (Beta required)")
      : s
        ? a("解析链接（队列运行中）", "Parse links (queue running)")
        : a(
            "解析链接（请粘贴链接后再解析）",
            "Parse links (paste links first)",
          );
}
function ve(e) {
  const s = o((l) => l.inputText),
    n = o((l) => l.setInputText),
    a = o((l) => l.parseText),
    r = o((l) => l.items.some((c) => c.status === "running")),
    i = e || r;
  return {
    inputText: s,
    parseText: a,
    isRunning: r,
    readOnly: i,
    handleChange: (l) => {
      if (i) return;
      let c = l.target.value;
      (c.length > v &&
        ((c = c.slice(0, v)),
        w.warn(
          _($.getState().uiLanguage)(
            "输入过长，已截断到 65536 字符",
            "Input too long. Trimmed to 65,536 characters.",
          ),
        )),
        n(c));
    },
    handleKeyDown: (l) => {
      i ||
        ((l.metaKey || l.ctrlKey) &&
          l.key === "Enter" &&
          (l.preventDefault(), s.trim() !== "" && a()));
    },
  };
}
function Se({ disabled: e }) {
  const s = h(),
    n = ve(e),
    a = we(n.inputText),
    r = n.inputText.trim() === "",
    i = n.readOnly || r;
  return t.jsxs("section", {
    className: "acct-card acct-pad bq-in",
    children: [
      t.jsxs("div", {
        className: "acct-head",
        children: [
          t.jsx("h2", { children: s("链接", "Links") }),
          t.jsx("span", {
            className: "acct-head-n",
            children: s(`${a} 行`, `${a} ${x(a, "line")}`),
          }),
        ],
      }),
      t.jsx("textarea", {
        "aria-label": s(
          "批量任务链接输入框，支持多行粘贴",
          "Batch task link input; multi-line paste supported",
        ),
        rows: 8,
        maxLength: v,
        readOnly: n.readOnly,
        "aria-disabled": n.readOnly,
        spellCheck: !1,
        placeholder: s(
          "每行粘贴一个抖音链接，支持单作品 / 图文 / 博主主页 / 合集 / 短链混合",
          "Paste one Douyin link per line. Single posts, photo posts, creator profiles, collections, and short links can be mixed.",
        ),
        value: n.inputText,
        onChange: n.handleChange,
        onKeyDown: n.handleKeyDown,
        className:
          "bq-ta" + (n.readOnly ? " cursor-not-allowed opacity-70" : ""),
      }),
      n.isRunning &&
        t.jsx("p", {
          className: "acct-hint",
          children: s(
            "队列运行中，暂不可修改输入",
            "The queue is running. Input cannot be changed now.",
          ),
        }),
      t.jsx("div", {
        className: "bq-in-acts",
        children: t.jsx(f, {
          accent: "magenta",
          onClick: () => n.parseText(),
          disabled: i,
          "aria-label": Ne(e, n.isRunning, r, s),
          leading: t.jsx(ie, { size: 14, "aria-hidden": !0 }),
          children: s("解析链接", "Parse links"),
        }),
      }),
    ],
  });
}
const k = Q.map((e) => e.key);
function Ce(e) {
  const s = { ...U };
  for (const n of k) {
    const a = e[n];
    typeof a == "number" && Number.isFinite(a) && a > 0 && (s[n] = String(a));
  }
  return s;
}
function $e(e) {
  const s = {};
  for (const n of k) {
    const a = e[n];
    if (a != null && a !== "") {
      const r = Number.parseInt(a, 10);
      Number.isFinite(r) && r > 0 && (s[n] = r);
    }
  }
  return s;
}
function qe({ disabled: e }) {
  const s = o((c) => c.params),
    n = o((c) => c.setParams),
    a = o((c) => c.items.some((p) => p.status === "running")),
    r = e || a,
    i = b.useMemo(() => new Set(s.mode), [s.mode]),
    u = b.useMemo(() => Ce(s.number), [s.number]),
    d = (c) => {
      const p = s.mode.includes(c)
        ? s.mode.filter((j) => j !== c)
        : [...s.mode, c];
      n({ mode: p });
    },
    l = () => n({ mode: s.mode.length === k.length ? [] : [...k] });
  return t.jsx("div", {
    className: "bq-params",
    children: t.jsx(K, {
      selected: i,
      onToggle: d,
      onSelectAll: l,
      limits: u,
      setLimits: (c) => n({ number: $e(c) }),
      startTime: s.startTime,
      endTime: s.endTime,
      setStartTime: (c) => n({ startTime: c }),
      setEndTime: (c) => n({ endTime: c }),
      increment: s.increment,
      setIncrement: (c) => n({ increment: c }),
      readOnly: r,
    }),
  });
}
function Te(e, s, n) {
  return e
    ? n(
        "权益已恢复，点下方「继续」恢复派发。",
        "Beta access is restored. Click Resume below to continue dispatching.",
      )
    : s
      ? n(
          "内测服务未运行，队列已暂停派发；在顶部横幅点「重试」恢复后再点「继续」。",
          "The Beta service is not running, so the queue is paused. Click Retry in the banner at the top, then Resume.",
        )
      : n(
          "内测权益已失效，队列已暂停派发。恢复权益后点下方「继续」。",
          "Beta access has expired, so the queue is paused. Restore access, then click Resume below.",
        );
}
function Be({ reason: e, failureCount: s, isPro: n, serviceDown: a }, r) {
  switch (e) {
    case "consecutive_errors":
      return s
        ? r(
            `连续 ${s} 次同类失败，队列已自动暂停。请先确认网络和登录状态，再点下方「继续」。`,
            `The queue paused automatically after ${s} similar ${x(s, "failure")} in a row. Check your network and sign-in, then click Resume below.`,
          )
        : r(
            "连续同类失败已达设置的次数，队列已自动暂停。请先确认网络和登录状态，再点下方「继续」。",
            "The queue paused automatically after repeated similar failures. Check your network and sign-in, then click Resume below.",
          );
    case "pro_required":
      return Te(n, a, r);
    case "platform_access":
      return r(
        "平台面板状态已变化，队列已暂停。完成确认后点下方「继续」。",
        "The platform panel changed, so the queue is paused. Confirm, then click Resume below.",
      );
    case "restored":
      return r(
        "队列记录已恢复。确认任务状态后，点击「继续」才会派发剩余条目。",
        "Queue records were restored. Check the task status, then click Resume to dispatch the remaining items.",
      );
    case "manual":
    default:
      return r(
        "队列已暂停，不再派发新的条目。点下方「继续」恢复；已经在下载的那一条会自己跑完。",
        "The queue is paused and will not start new items. Click Resume below to continue. The item already downloading will finish on its own.",
      );
  }
}
function Pe() {
  const e = h(),
    s = o((c) => c.status),
    n = o((c) => c.pausedReason),
    a = o((c) => c.consecutiveErrorCount),
    r = N(B),
    i = N(X),
    u = Y();
  if (s !== "paused") return null;
  const d = a > 0 ? a : null,
    l = Be({ reason: n, failureCount: d, isPro: r, serviceDown: i }, e);
  return t.jsxs("div", {
    className: "bq-paused",
    "data-testid": "batch-paused-notice",
    role: "status",
    children: [
      t.jsx(Z, {
        size: 16,
        className: "mt-0.5 shrink-0 text-warn",
        "aria-hidden": !0,
      }),
      t.jsxs("div", {
        className: "min-w-0 flex-1",
        children: [
          t.jsx("p", { children: l }),
          n === "consecutive_errors" &&
            t.jsx("button", {
              type: "button",
              onClick: () => u("/settings?section=network"),
              "data-testid": "batch-paused-settings-link",
              className:
                "mt-1 inline-flex items-center gap-1 font-medium text-lilac-d underline decoration-lilac-m underline-offset-2 transition-colors hover:decoration-lilac-d focus:outline-none focus:ring-2 focus:ring-p-m rounded",
              children: e(
                "去 设置 · 网络 调整自动暂停次数 →",
                "Adjust the auto-pause count in Settings · Network →",
              ),
            }),
        ],
      }),
    ],
  });
}
function Re() {
  const e = o((s) => s.items);
  return t.jsx(le, {
    role: "list",
    className: "bq-queue",
    rowClassName: "pb-0.5",
    items: e,
    itemKey: (s) => s.id,
    renderRow: (s, n) => t.jsx(Ie, { item: s, index: n, total: e.length }),
  });
}
function Ie({ item: e, index: s, total: n }) {
  const a = o((i) => i.expandedItemId === e.id),
    r =
      e.error !== null &&
      (e.status === "failed" ||
        e.status === "skipped" ||
        e.status === "cancelled");
  return t.jsxs("div", {
    role: "listitem",
    "aria-posinset": s + 1,
    "aria-setsize": n,
    className: "bq-row",
    "data-status": e.status,
    children: [
      t.jsxs("div", {
        className: "bq-row-main",
        children: [
          t.jsx("span", { className: "bq-idx", children: s + 1 }),
          t.jsxs("span", {
            className: "bq-text",
            children: [
              t.jsx(ze, { kind: e.kind, urlType: e.urlType }),
              t.jsx("code", {
                title: e.normalizedUrl,
                className: "bq-url",
                children: e.normalizedUrl,
              }),
            ],
          }),
          t.jsx(Me, { status: e.status }),
          t.jsx(De, { item: e, expanded: a }),
        ],
      }),
      a &&
        e.jobId &&
        t.jsx("div", {
          id: `job-progress-${e.jobId}`,
          className: "bq-row-more",
          children: t.jsx(W, {
            jobId: e.jobId,
            failedItemRequest: e.submittedRequest,
          }),
        }),
      r && e.error && t.jsx(Le, { status: e.status, error: e.error }),
      e.status === "partial" && e.stats && t.jsx(Ee, { stats: e.stats }),
      e.status === "failed" &&
        e.error === "JOB_FAILED" &&
        e.rawError &&
        t.jsx(Oe, { rawError: e.rawError }),
    ],
  });
}
function De({ item: e, expanded: s }) {
  const n = h(),
    a = o((d) => d.expandItem),
    r = o((d) => d.removeItem),
    i = o((d) => d.cancelItem),
    u = e.status === "running";
  return t.jsxs("span", {
    className: "bq-acts",
    children: [
      u &&
        t.jsx(f, {
          size: "sm",
          variant: "ghost",
          onClick: () => {
            i(e.id);
          },
          "aria-label": n("取消此条", "Cancel this item"),
          children: n("取消此条", "Cancel this item"),
        }),
      u &&
        t.jsx("button", {
          type: "button",
          "aria-label": s ? n("折叠", "Collapse") : n("展开", "Expand"),
          onClick: () => a(s ? null : e.id),
          className: "ui-icon-button",
          "aria-expanded": s,
          children: s
            ? t.jsx(H, { size: 14, strokeWidth: 1.5 })
            : t.jsx(J, { size: 14, strokeWidth: 1.5 }),
        }),
      t.jsx("button", {
        type: "button",
        className: "ui-icon-button",
        onClick: () => {
          r(e.id);
        },
        "aria-label": n("移除", "Remove"),
        title: n("移除", "Remove"),
        children: t.jsx(V, { size: 14, "aria-hidden": !0 }),
      }),
    ],
  });
}
function Le({ status: e, error: s }) {
  const n = h();
  return t.jsx("p", {
    "data-testid": "batch-row-error",
    className: `bq-row-note ${e === "failed" ? "text-bad" : "text-muted"}`,
    children: n(q[s]),
  });
}
function Ee({ stats: e }) {
  const s = h();
  return t.jsx("p", {
    "data-testid": "batch-row-partial",
    className: "bq-row-note text-warn",
    children: s(
      `成功 ${e.success} 个 · 失败 ${e.failed} 个 · 跳过 ${e.skipped} 个（共 ${e.total} 个作品）`,
      `${e.success} succeeded · ${e.failed} failed · ${e.skipped} skipped (${e.total} ${x(e.total, "post")} in total)`,
    ),
  });
}
function Ae(e, s) {
  switch (e) {
    case "single":
      return s === "gallery"
        ? "图文"
        : s === "live_replay"
          ? "直播回放"
          : "单作品";
    case "batch":
      return s === "user"
        ? "博主主页"
        : s === "collection"
          ? "合集"
          : s === "music"
            ? "音乐"
            : s === "live"
              ? "直播"
              : "博主主页";
    case "short":
      return "短链";
    case "unknown":
      return "未识别";
  }
}
function ze({ kind: e, urlType: s }) {
  const n = h(),
    a = Ae(e, s);
  return t.jsx("b", {
    className: "bq-type",
    children: n(a, a === "音乐" ? "Sound" : void 0),
  });
}
const Fe = {
  pending: { label: "待处理", className: "bg-card2 text-muted" },
  running: { label: "处理中", className: "bg-p-s text-p-d" },
  success: { label: "已完成", className: "bg-ok-bg text-ok" },
  partial: { label: "部分成功", className: "bg-warn-bg text-warn" },
  failed: { label: "失败", className: "bg-bad-bg text-bad" },
  skipped: { label: "已跳过", className: "bg-warn-bg text-warn" },
  cancelled: { label: "已取消", className: "bg-card2 text-muted" },
};
function Me({ status: e }) {
  const s = h(),
    n = Fe[e];
  return t.jsx("span", {
    "aria-label": s(`状态：${n.label}`, `Status: ${s(n.label)}`),
    className: `ui-status ${n.className}`,
    children: s(n.label),
  });
}
function Oe({ rawError: e }) {
  const s = h();
  return t.jsxs("details", {
    className: "bq-row-note",
    children: [
      t.jsx("summary", {
        className: "cursor-pointer text-xs text-muted hover:text-fg2",
        children: s("查看详情"),
      }),
      t.jsx("pre", {
        className:
          "mt-2 max-h-[60vh] overflow-auto whitespace-pre-wrap rounded bg-card2 p-2 font-mono text-xs text-fg2",
        children: s(e),
      }),
    ],
  });
}
function _e(e, s, n) {
  return e.disabled
    ? n("提交批量任务（需要启用内测）", "Submit batch task (Beta required)")
    : e.emptyMode
      ? n(
          "提交批量任务（请至少选择一个模式）",
          "Submit batch task (select at least one mode)",
        )
      : e.noItems
        ? n(
            "提交批量任务（请先解析链接）",
            "Submit batch task (parse links first)",
          )
        : e.hasPending
          ? s
          : n(
              "提交批量任务（没有待处理项）",
              "Submit batch task (nothing pending)",
            );
}
function Ke(e) {
  const s = h(),
    n = o((m) => m.status),
    a = o((m) => m.items),
    r = o((m) => m.params),
    i = o((m) => m.startQueue),
    u = o((m) => m.pauseQueue),
    d = o((m) => m.resumeQueue);
  if (n === "running") {
    const m = s("暂停", "Pause");
    return {
      label: m,
      icon: G,
      onClick: () => u("manual"),
      disabled: e,
      ariaLabel: m,
    };
  }
  if (n === "paused") {
    const m = s("继续", "Resume");
    return { label: m, icon: ee, onClick: d, disabled: e, ariaLabel: m };
  }
  const l = a.some((m) => m.status === "pending"),
    c = a.some(
      (m) =>
        m.urlType === "user" &&
        (m.status === "pending" || m.status === "running"),
    ),
    p = {
      disabled: e,
      emptyMode: r.mode.length === 0 && c,
      noItems: a.length === 0,
      hasPending: l,
    },
    j = !e && l && !p.emptyMode && !p.noItems,
    y = s("提交批量任务", "Submit batch task");
  return {
    label: y,
    icon: T,
    onClick: () => i(),
    disabled: !j,
    ariaLabel: j ? y : _e(p, y, s),
  };
}
function Ue({ disabled: e }) {
  const s = h(),
    n = o((p) => p.items),
    a = o((p) => p.cancelAll),
    [r, i] = b.useState(!1),
    u = Ke(e),
    d = n.filter((p) => p.status === "pending").length,
    l = n.some((p) => p.status === "running"),
    c = e || (!l && d === 0);
  return t.jsxs(t.Fragment, {
    children: [
      t.jsx("div", {
        className: "task-bar-anchor",
        children: t.jsxs("div", {
          className: "task-bar",
          role: "toolbar",
          "aria-label": s("队列操作", "Queue actions"),
          "data-testid": "batch-toolbar",
          children: [
            t.jsx("b", { children: s(`${d} 条待处理`, `${d} pending`) }),
            t.jsx(g, {
              variant: "ghost",
              size: "sm",
              onClick: () => {
                a();
              },
              disabled: c,
              "aria-label": c
                ? s(
                    "全部取消（无可取消的任务）",
                    "Cancel all (no tasks to cancel)",
                  )
                : s("全部取消", "Cancel all"),
              children: s("全部取消", "Cancel all"),
            }),
            t.jsx(Qe, { disabled: e, hasRunning: l, onClick: () => i(!0) }),
            t.jsxs(g, {
              variant: "primary",
              size: "sm",
              onClick: u.onClick,
              disabled: u.disabled,
              "aria-label": u.ariaLabel,
              children: [
                t.jsx(u.icon, { size: 14, "aria-hidden": !0 }),
                u.label,
              ],
            }),
          ],
        }),
      }),
      r && t.jsx(Xe, { onClose: () => i(!1) }),
    ],
  });
}
function Qe({ disabled: e, hasRunning: s, onClick: n }) {
  const a = h(),
    r = e || s,
    i = r
      ? s
        ? a(
            "清空列表（请先停止当前任务）",
            "Clear list (stop the current task first)",
          )
        : a("清空列表（需要启用内测）", "Clear list (Beta required)")
      : a("清空列表", "Clear list");
  return t.jsx(g, {
    variant: "ghost",
    size: "sm",
    onClick: n,
    disabled: r,
    "aria-label": i,
    title: s
      ? a("请先停止当前任务再清空", "Stop the current task before clearing")
      : void 0,
    children: a("清空列表", "Clear list"),
  });
}
function Xe({ onClose: e }) {
  const s = h(),
    n = o((i) => i.clearAll),
    a = o((i) => i.dismissSummary),
    r = () => {
      (n(), a(), e());
    };
  return t.jsx("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center bg-scrim px-4",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "batch-clear-confirm-title",
    children: t.jsxs(se, {
      accent: "amber",
      title: t.jsx("span", {
        id: "batch-clear-confirm-title",
        children: s("清空批量列表", "Clear batch list"),
      }),
      className: "w-full max-w-md",
      children: [
        t.jsx("p", {
          className: "text-sm leading-relaxed text-fg2",
          children: s(
            "清空当前批量列表，已完成项的输出结果保留（可在任务中心/历史页查看）。",
            "Clears the current batch list. Output from finished items is kept and can be viewed in Tasks or Archive.",
          ),
        }),
        t.jsxs("div", {
          className: "mt-4 flex justify-end gap-2",
          children: [
            t.jsx(f, {
              autoFocus: !0,
              variant: "ghost",
              onClick: e,
              "aria-label": s("取消"),
              children: s("取消"),
            }),
            t.jsx(f, {
              accent: "amber",
              onClick: r,
              "aria-label": s("确认清空", "Confirm clear"),
              children: s("确认"),
            }),
          ],
        }),
      ],
    }),
  });
}
const Ye = [
  "一次粘贴多个链接",
  "混合单作品 / 博主主页 / 合集一次性处理",
  "自动串行处理、失败可重试",
];
function Ze({ recovery: e }) {
  const s = h();
  return t.jsxs("div", {
    className: "gate-bar",
    role: "status",
    children: [
      e === "pending"
        ? s("正在核对恢复的任务记录…", "Checking restored task records…")
        : s(
            "恢复记录核对失败，队列不会自动派发。",
            "Could not verify restored records. The queue will not dispatch on its own.",
          ),
      e === "error" &&
        t.jsx("button", {
          type: "button",
          onClick: () => o.setState({ recoveryStatus: "pending" }),
          children: s("重新核对", "Check again"),
        }),
    ],
  });
}
function We({ disabled: e }) {
  const s = h(),
    n = o((l) => l.items),
    a = o((l) => l.recoveryStatus),
    r = o((l) => l.status),
    i = o((l) => l.summaryDismissed),
    u = o((l) => l.parseSummary) !== null,
    d = (r === "completed" || r === "cancelled") && !i && n.length > 0;
  return t.jsxs("section", {
    className: "acct-card acct-list bq-list",
    "data-testid": "batch-queue",
    children: [
      t.jsxs("div", {
        className: "acct-list-head",
        children: [
          u ? t.jsx(L, {}) : t.jsx("span", { children: s("队列", "Queue") }),
          t.jsx("span", {
            className: "bq-hint",
            children: s(
              "博主主页默认保存全部作品，合集整套保存",
              "Creator profiles save all posts by default; collections are saved whole",
            ),
          }),
        ],
      }),
      d && t.jsx(ge, {}),
      t.jsx(Pe, {}),
      t.jsx(fe, {}),
      t.jsxs("div", {
        "data-row-scroll": !0,
        className: "acct-rows bq-rows",
        children: [
          t.jsx(Re, {}),
          t.jsx("div", {
            className: "bq-export",
            children: t.jsx(xe, { items: n, disabled: a !== "ready" }),
          }),
          t.jsx("div", {
            className: "settings-tail",
            children: t.jsx(P, {
              platform: "douyin",
              title: s("一条一条按顺序处理", "One link at a time, in order"),
              sub: s(
                "已跳过的不会提交；每一条的进度也会出现在任务中心",
                "Skipped links won’t be submitted; each link’s progress also shows in Tasks",
              ),
            }),
          }),
        ],
      }),
      t.jsx(Ue, { disabled: e }),
    ],
  });
}
function ns() {
  const e = h(),
    s = N(B),
    n = o((i) => i.items),
    a = o((i) => i.recoveryStatus),
    r = n.some((i) => i.urlType === "user");
  return t.jsxs("div", {
    className: "acct-page bq-page",
    "data-testid": "batch-download-page",
    children: [
      t.jsx(te, {
        title: e("多链接队列", "Multi-link Queue"),
        subtitle: e(
          "抖音 · 一次贴很多条链接，解析后一起提交",
          "Douyin · Paste many links at once, parse them, then submit them together",
        ),
        accent: "magenta",
        variant: "compact",
      }),
      t.jsx(ce, {}),
      !s && t.jsx(ne, { reason: "batch", customBullets: Ye.map((i) => e(i)) }),
      a !== "ready" && t.jsx(Ze, { recovery: a }),
      t.jsxs("div", {
        className: "bq-duo",
        children: [
          t.jsxs("div", {
            className: "bq-side",
            children: [
              t.jsx(Se, { disabled: !s }),
              r && t.jsx(qe, { disabled: !s }),
            ],
          }),
          n.length > 0 ? t.jsx(We, { disabled: !s }) : t.jsx(ye, {}),
        ],
      }),
      t.jsx(ae, {}),
    ],
  });
}
export { ns as default };
