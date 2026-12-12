import { j as t, r as u } from "./styles-iON4_R7f.js";
import { T as W } from "./SettingsTail-DlMI0H2S.js";
import {
  w as H,
  aG as z,
  aH as Y,
  a as h,
  u as f,
  G as F,
  O as T,
  D as E,
  t as x,
  g as _,
  z as U,
  ae as J,
  a7 as p,
  a8 as K,
  aC as m,
  A as S,
  N as L,
  x as q,
  R as Z,
  L as X,
  aI as Q,
  r as ee,
  s as C,
  j as k,
  aJ as v,
  Z as te,
  a3 as ae,
  aK as se,
  aL as ne,
  e as ie,
} from "./main-BaTcK_Oz.js";
import { S as re, a as ce, A as oe } from "./SkeletonView-DVapsPP-.js";
import {
  H as le,
  T as de,
  J as ue,
  K as me,
  O as he,
  Q as we,
  R as xe,
  U as be,
  V as ge,
  W as fe,
  X as je,
  Y as _e,
  Z as pe,
  _ as Ee,
  $ as Ne,
  a0 as Te,
  a1 as Se,
  a2 as Le,
  a3 as Ce,
  a4 as ke,
  a5 as ve,
  a6 as Ae,
  a7 as ye,
  a8 as Ie,
  a9 as Re,
  aa as De,
  ab as Oe,
  ac as Be,
  ad as Pe,
  ae as $e,
  af as Ge,
  ag as Me,
  ah as Ve,
  ai as We,
  aj as He,
} from "./MyContentSlots-CHU4QKBV.js";
import { n as ze, i as Ye } from "./index-DvYmsiNZ.js";
import { L as Fe } from "./layout-grid-D_sWhSxH.js";
import { H as Ue } from "./heart-d7ps8fFb.js";
import { L as Je } from "./log-in-D6XeePW5.js";
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ke = [
    [
      "path",
      {
        d: "M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417",
        key: "10r6g4",
      },
    ],
    [
      "path",
      {
        d: "M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z",
        key: "15cy7q",
      },
    ],
  ],
  qe = H("folder-heart", Ke),
  Ze = 46;
function Xe() {
  return t.jsx(Y, {
    variant: "line",
    size: Ze,
    title: "",
    className: "cover-cat",
  });
}
function A({ urls: e, className: a = "h-16 w-12" }) {
  return t.jsx(z, {
    urls: e,
    className: a,
    fallback: "placeholder",
    placeholder: t.jsx(Xe, {}),
    imgTestId: "cover-thumb-img",
    placeholderTestId: "cover-thumb-placeholder",
  });
}
function y(e) {
  Promise.resolve(window.api.openExternal(e)).catch(() =>
    x.error(_(f.getState().uiLanguage)("无法打开链接")),
  );
}
function Qe({
  entry: e,
  selected: a,
  onToggle: s,
  onDownload: r,
  now: c,
  downloadDisabled: i,
}) {
  const n = h(),
    o = f((l) => l.uiLanguage),
    d = e.create_time > 0,
    w = d ? le(F(e.create_time, c ?? Date.now(), o), n) : "—",
    b = n(de),
    g = () => y(e.detail_url);
  return t.jsxs("div", {
    className: "aweme-row",
    "data-testid": "aweme-row",
    "data-aweme-id": e.aweme_id,
    "data-selected": a ? "true" : "false",
    children: [
      t.jsx("input", {
        type: "checkbox",
        className: "acct-check",
        checked: a,
        onChange: () => s(e.aweme_id),
        "aria-label": `${n("选择")} ${e.title || e.aweme_id}`,
        "data-testid": "aweme-row-checkbox",
      }),
      t.jsx("button", {
        type: "button",
        onClick: g,
        title: b,
        "aria-label": b,
        className: "aweme-row-thumb",
        "data-testid": "aweme-row-cover-link",
        children: t.jsx(A, { urls: e.cover_urls, className: "h-full w-full" }),
      }),
      t.jsxs("div", {
        className: "min-w-0",
        children: [
          t.jsxs("button", {
            type: "button",
            onClick: g,
            title: b,
            className: "aweme-row-title group",
            "data-testid": "aweme-row-title-link",
            children: [
              t.jsx("span", {
                className: "truncate",
                title: e.title,
                "data-testid": "aweme-row-title",
                children: e.title || n("(无标题)"),
              }),
              t.jsx(T, {
                size: 12,
                strokeWidth: 1.5,
                "aria-hidden": !0,
                className:
                  "shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100",
              }),
            ],
          }),
          t.jsxs("p", {
            className: "aweme-row-meta",
            children: [
              t.jsx("span", {
                "data-testid": "aweme-row-author",
                children: e.author_nickname || n("匿名作者"),
              }),
              t.jsx("span", { "aria-hidden": !0, children: " · " }),
              t.jsx("span", {
                "data-testid": "aweme-row-create-time",
                title: d
                  ? new Date(e.create_time * 1e3).toLocaleString(
                      o === "en-US" ? "en-US" : void 0,
                    )
                  : void 0,
                children: w,
              }),
            ],
          }),
        ],
      }),
      t.jsx("span", {
        children:
          e.downloaded &&
          t.jsx("span", {
            className: "ui-status bg-ok-bg text-ok",
            "data-testid": "aweme-row-downloaded",
            children: n(ue, "Saved"),
          }),
      }),
      t.jsxs("button", {
        type: "button",
        className: "ui-button ui-button-secondary ui-button-sm",
        onClick: () => r(e.aweme_id),
        disabled: i,
        "data-testid": "aweme-row-download",
        children: [
          t.jsx(E, { size: 14, strokeWidth: 2, "aria-hidden": !0 }),
          n(me),
        ],
      }),
    ],
  });
}
function et({
  entry: e,
  selected: a,
  onToggle: s,
  onDownload: r,
  downloadDisabled: c,
}) {
  const i = h(),
    n = e.title || i("(无标题)"),
    o = i("在浏览器中打开"),
    d = i("提交任务");
  return t.jsxs("article", {
    className: a ? "aweme-card on" : "aweme-card",
    "data-testid": "aweme-row",
    "data-aweme-id": e.aweme_id,
    "data-selected": String(a),
    children: [
      t.jsxs("div", {
        className: `aweme-card-cover k-${J(e.aweme_id)}`,
        children: [
          t.jsx("button", {
            type: "button",
            className: "aweme-card-preview",
            onClick: () => s(e.aweme_id),
            "aria-label": `${i("选择")} ${n}`,
            children: t.jsx(A, {
              urls: e.cover_urls,
              className: "h-full w-full",
            }),
          }),
          t.jsx("input", {
            "data-testid": "aweme-row-checkbox",
            type: "checkbox",
            className: "acct-check",
            checked: a,
            onChange: () => s(e.aweme_id),
            "aria-label": `${i("勾选")} ${n}`,
          }),
          e.downloaded &&
            t.jsxs("span", {
              className: "ui-status bg-ok-bg text-ok aweme-card-saved",
              "data-testid": "aweme-row-downloaded",
              children: [
                t.jsx(U, { size: 12, strokeWidth: 2.5, "aria-hidden": !0 }),
                i("已保存", "Saved"),
              ],
            }),
        ],
      }),
      t.jsxs("div", {
        className: "aweme-card-body",
        children: [
          t.jsx("p", {
            className: "aweme-card-title",
            title: n,
            "data-testid": "aweme-row-title",
            children: n,
          }),
          t.jsx("p", {
            className: "aweme-card-meta",
            "data-testid": "aweme-row-author",
            children: e.author_nickname || i("匿名作者"),
          }),
        ],
      }),
      t.jsxs("div", {
        className: "aweme-card-actions",
        children: [
          t.jsx("button", {
            type: "button",
            className: "ui-icon-button",
            "aria-label": o,
            title: o,
            onClick: () => y(e.detail_url),
            children: t.jsx(T, { size: 15, "aria-hidden": !0 }),
          }),
          t.jsx("button", {
            type: "button",
            "data-testid": "aweme-row-download",
            className: "ui-icon-button",
            "aria-label": d,
            title: d,
            disabled: c,
            onClick: () => r(e.aweme_id),
            children: t.jsx(E, { size: 15, "aria-hidden": !0 }),
          }),
        ],
      }),
    ],
  });
}
const I = u.forwardRef((e, a) =>
  t.jsx("div", { ...e, ref: a, className: "aweme-grid" }),
);
I.displayName = "MyContentGrid";
const tt = { List: I },
  R = u.forwardRef((e, a) =>
    t.jsx("div", { ...e, ref: a, className: "aweme-list" }),
  );
R.displayName = "MyContentRows";
const at = { List: R };
function D(e, a) {
  return a.aweme_id !== "" ? a.aweme_id : `__aweme_idx_${e}`;
}
function st({ variant: e, className: a }) {
  const s = h(),
    [r, c] = e === "no-match" ? [he, we] : [xe, be];
  return t.jsxs("div", {
    className: [
      "flex h-full min-h-[160px] flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line bg-transparent px-4 py-10 text-center",
      a,
    ]
      .filter(Boolean)
      .join(" "),
    "data-testid": "aweme-list",
    "data-empty": "true",
    "data-empty-variant": e,
    children: [
      t.jsx("p", { className: "text-sm font-medium text-fg2", children: s(r) }),
      t.jsx("p", { className: "text-xs text-muted", children: s(c) }),
    ],
  });
}
function O(e, a) {
  return {
    entry: e,
    selected: a.selectedIds.has(e.aweme_id),
    onToggle: a.onToggle,
    onDownload: a.onDownload,
    downloadDisabled: a.downloadDisabled ?? !1,
    now: a.now,
  };
}
function B(e) {
  return e ? { customScrollParent: e } : { style: { height: "100%" } };
}
function nt({ scrollParent: e, ...a }) {
  return t.jsx(ze, {
    ref: a.virtuosoRef,
    components: at,
    ...B(e),
    data: a.entries,
    overscan: 200,
    computeItemKey: D,
    itemContent: (s, r) =>
      t.jsx("div", {
        "data-testid": "aweme-list-item",
        children: t.jsx(Qe, { ...O(r, a) }),
      }),
  });
}
function it({ scrollParent: e, ...a }) {
  return t.jsx(Ye, {
    ref: a.virtuosoRef,
    components: tt,
    ...B(e),
    data: a.entries,
    overscan: 200,
    computeItemKey: D,
    itemContent: (s, r) =>
      t.jsx("div", {
        className: "h-full",
        "data-testid": "aweme-list-item",
        children: t.jsx(et, { ...O(r, a) }),
      }),
  });
}
function rt(e) {
  const {
      entries: a,
      loading: s = !1,
      emptyVariant: r = "default",
      className: c = "",
      view: i = "grid",
      scrollParentSelector: n,
    } = e,
    [o, d] = u.useState(n ? void 0 : null),
    w = u.useCallback(
      (g) => {
        var N;
        if (!g || !n) return;
        const l =
          ((N = g.parentElement) == null ? void 0 : N.closest(n)) ?? null;
        d(l && l.clientHeight > 0 ? l : null);
      },
      [n],
    );
  if (a.length === 0) return t.jsx(st, { variant: r, className: c });
  const b = o ? "flex flex-col" : "flex h-full min-h-0 flex-col";
  return t.jsx("div", {
    ref: w,
    className: [b, c].filter(Boolean).join(" "),
    "data-testid": "aweme-list",
    "data-empty": "false",
    "data-loading": s ? "true" : "false",
    "data-view": i,
    children:
      o !== void 0 &&
      (i === "list"
        ? t.jsx(nt, { ...e, scrollParent: o })
        : t.jsx(it, { ...e, scrollParent: o })),
  });
}
function ct() {
  const e = h(),
    a = p((r) => r.contentView),
    s = p((r) => r.setContentView);
  return t.jsxs("div", {
    className: "archive-views",
    role: "group",
    "aria-label": e("查看方式", "View"),
    "data-testid": "my-content-view-toggle",
    children: [
      t.jsx("button", {
        type: "button",
        "aria-label": e("列表视图", "List view"),
        title: e("列表视图", "List view"),
        "aria-pressed": a === "list",
        onClick: () => s("list"),
        children: t.jsx(K, { size: 15, "aria-hidden": !0 }),
      }),
      t.jsx("button", {
        type: "button",
        "aria-label": e("网格视图", "Grid view"),
        title: e("网格视图", "Grid view"),
        "aria-pressed": a === "grid",
        onClick: () => s("grid"),
        children: t.jsx(Fe, { size: 15, "aria-hidden": !0 }),
      }),
    ],
  });
}
const ot = ".mc-rows";
function At({ family: e, query: a, sortKey: s, sortLabels: r }) {
  const c = h(),
    i = m((o) => o.setSearch),
    n = m((o) => o.setSort);
  return t.jsxs(t.Fragment, {
    children: [
      t.jsx("div", {
        className: "mc-search",
        children: t.jsx(re, {
          value: a,
          onChange: (o) => i(e, o),
          placeholder: c(ge),
        }),
      }),
      t.jsx("select", {
        value: s,
        onChange: (o) => n(e, o.target.value),
        "aria-label": c(fe),
        className: "ui-input mc-sort",
        "data-testid": `my-content-${e}-sort`,
        children: Object.entries(r).map(([o, d]) =>
          t.jsx("option", { value: o, children: c(d) }, o),
        ),
      }),
      t.jsx(ct, {}),
    ],
  });
}
function yt({ tone: e, testId: a, children: s }) {
  return t.jsx("p", {
    className: `mc-note mc-note-${e}`,
    role: "status",
    "aria-live": "polite",
    "data-testid": a,
    children: s,
  });
}
function lt({ title: e, sub: a }) {
  return t.jsx("div", {
    className: "settings-tail",
    children: t.jsx(W, { platform: "douyin", title: e, sub: a }),
  });
}
function It(e) {
  const a = h(),
    s = p((n) => n.contentView),
    { family: r, entries: c, picker: i } = e;
  return t.jsxs("section", {
    className: "acct-card acct-list mc-list",
    children: [
      t.jsxs("div", {
        className: "acct-list-head mc-pick",
        children: [
          t.jsxs("label", {
            className: "mc-pick-all",
            children: [
              t.jsx("input", {
                type: "checkbox",
                className: "acct-check",
                checked: i.all,
                onChange: i.toggleAll,
                ref: (n) => {
                  n && (n.indeterminate = i.some);
                },
                "aria-label": a(je),
                "data-testid": `my-content-${r}-select-all`,
              }),
              t.jsx("span", { children: a(..._e) }),
            ],
          }),
          t.jsx("span", {
            className: "mc-pick-n",
            "data-testid": `my-content-${r}-summary`,
            children: e.summary,
          }),
          t.jsx("span", { className: "mc-pick-hint", children: a(...pe) }),
          t.jsx("span", { className: "acct-sp" }),
          e.bulk,
        ],
      }),
      e.notices,
      t.jsxs("div", {
        className: "acct-rows mc-rows",
        children: [
          e.placeholder ??
            t.jsx(rt, {
              view: s,
              entries: c,
              selectedIds: i.selection,
              onToggle: i.toggle,
              onDownload: e.onDownload,
              loading: e.syncing,
              downloadDisabled: e.downloadGuard,
              emptyVariant: e.emptyVariant,
              scrollParentSelector: ot,
            }),
          !e.placeholder &&
            c.length > 0 &&
            t.jsx(lt, { title: a(...Ne), sub: a(...Ee) }),
        ],
      }),
      e.bar,
    ],
  });
}
function Rt({
  selectionSize: e,
  activeJobId: a,
  onSelectAllVisible: s,
  selectAllDisabled: r = !1,
  onClearSelection: c,
  onSubmit: i,
}) {
  const n = h(),
    o = e === 0 || a !== null;
  return t.jsx("div", {
    className: "task-bar-anchor",
    children: t.jsxs("div", {
      className: "task-bar",
      role: "toolbar",
      "aria-label": n("批量操作"),
      "data-testid": "batch-action-bar",
      "data-selection-size": e,
      children: [
        t.jsx("b", {
          "data-testid": "batch-action-bar-count",
          children: n(...Te(e)),
        }),
        t.jsx("button", {
          type: "button",
          className: "ui-button ui-button-ghost ui-button-sm",
          onClick: s,
          disabled: r,
          "data-testid": "batch-action-bar-select-all",
          children: n(Se),
        }),
        t.jsx("button", {
          type: "button",
          className: "ui-button ui-button-ghost ui-button-sm",
          onClick: c,
          disabled: e === 0,
          "data-testid": "batch-action-bar-clear",
          children: n(...Le),
        }),
        t.jsxs("button", {
          type: "button",
          className: "ui-button ui-button-primary ui-button-sm",
          onClick: i,
          disabled: o,
          "data-testid": "batch-action-bar-submit",
          children: [t.jsx(E, { size: 13, "aria-hidden": !0 }), n(...Ce(e))],
        }),
      ],
    }),
  });
}
function dt({
  title: e,
  description: a,
  onSync: s,
  syncDisabled: r,
  syncState: c,
}) {
  const i = h();
  return t.jsxs(S, {
    accent: "violet",
    title: i(e),
    hover: !1,
    compact: !0,
    className: "text-fg2",
    children: [
      t.jsx("p", {
        className: "mb-4 text-sm leading-relaxed text-muted",
        children: i(a),
      }),
      c &&
        t.jsx("div", {
          className: "mb-4",
          children: t.jsx(ke, { syncState: c }),
        }),
      s &&
        t.jsx(L, {
          variant: "primary",
          accent: "violet",
          onClick: s,
          disabled: r,
          "data-testid": "my-content-empty-sync",
          children: i(ve),
        }),
    ],
  });
}
function ut({ title: e, description: a, onRetry: s }) {
  const r = h(),
    [c, i] = u.useState(!1),
    n = async () => {
      if (!c) {
        i(!0);
        try {
          await s();
        } finally {
          i(!1);
        }
      }
    };
  return t.jsx("div", {
    className: "flex w-full items-center justify-center px-4 py-12",
    "data-testid": "my-content-error-state",
    children: t.jsx("div", {
      className: "w-full max-w-md",
      children: t.jsx(S, {
        accent: "amber",
        title: r(e),
        children: t.jsxs("div", {
          className: "space-y-4",
          children: [
            t.jsxs("div", {
              className:
                "flex items-start gap-2 rounded-lg border border-transparent bg-bad-bg px-3 py-2 text-sm text-bad",
              children: [
                t.jsx(q, {
                  size: 16,
                  strokeWidth: 1.5,
                  className: "mt-0.5 flex-shrink-0",
                  "aria-hidden": !0,
                }),
                t.jsx("span", { children: r(a) }),
              ],
            }),
            t.jsx(L, {
              variant: "primary",
              accent: "amber",
              onClick: () => void n(),
              disabled: c,
              leading: t.jsx(Z, {
                size: 16,
                strokeWidth: 1.5,
                className: c ? "animate-spin" : void 0,
              }),
              "data-testid": "my-content-error-retry",
              children: r(c ? Ae : ye),
            }),
          ],
        }),
      }),
    }),
  });
}
const mt = new Set(["SidecarDown", "LoadError", "SyncError"]);
function Dt(e, a, s) {
  return e.pageState === "NotLoggedIn"
    ? "gate"
    : e.pageState === "CheckingCookie" || e.pageState === "LoadingCache"
      ? "loading"
      : !a && mt.has(e.pageState)
        ? "error"
        : s
          ? "empty"
          : null;
}
const ht = [qe, X, Ue];
function wt(e) {
  const a = m((s) => s.hydrateFamily);
  return u.useCallback(async () => {
    Q("login_requested", { platform: "douyin", entryPoint: `my-content-${e}` });
    const s = f.getState().loggedIn;
    try {
      if (!(await window.api.openLoginWindow()).completed) return;
      (await ee(!0)) === "logged-in" && s && (await a(e));
    } catch (r) {
      x.errorFrom(r);
    }
  }, [e, a]);
}
function xt({ family: e }) {
  const a = h(),
    s = wt(e);
  return t.jsx(oe, {
    title: a(...He),
    text: a(...We),
    action: t.jsxs("button", {
      type: "button",
      className: "ui-button ui-button-primary",
      onClick: () => void s(),
      children: [t.jsx(Je, { size: 14, "aria-hidden": !0 }), a(Ve)],
    }),
    tiles: Me.map(([r, c], i) => ({
      icon: ht[i],
      title: a(...r),
      desc: a(...c),
    })),
  });
}
function bt({ kind: e, family: a, slice: s, empty: r, onSync: c }) {
  const i = h();
  if (e === "gate") return t.jsx(xt, { family: a });
  if (e === "loading")
    return t.jsx("div", {
      className: "acct-card acct-list",
      children: t.jsx(ce, {}),
    });
  const n = s.syncState;
  if (e === "error") {
    const [d, w] =
      s.pageState === "SidecarDown"
        ? [Ie, Re]
        : s.pageState === "LoadError"
          ? [De, Oe]
          : [Be, (n == null ? void 0 : n.error_message) || Pe];
    return t.jsx("div", {
      className: "acct-card acct-list mc-state",
      children: t.jsx(ut, {
        title: i(d),
        description: w,
        onRetry: () => m.getState().hydrateFamily(a),
      }),
    });
  }
  const o = (n == null ? void 0 : n.status) === "partial";
  return t.jsx("div", {
    className: "acct-card acct-list mc-state",
    children: t.jsx(dt, {
      title: i(o ? Ge : r.title),
      description: o ? (n == null ? void 0 : n.error_message) || $e : r.desc,
      syncState: n,
      onSync: c,
      syncDisabled: (n == null ? void 0 : n.status) === "running",
    }),
  });
}
function Ot(e) {
  const a =
    e.kind === "gate"
      ? "NotLoggedIn"
      : e.kind === "empty"
        ? "Empty"
        : e.slice.pageState;
  return t.jsx("div", {
    className: "mc-body",
    "data-testid": `my-content-${e.family}-subtab`,
    "data-state": a,
    children: t.jsx(bt, { ...e }),
  });
}
class P extends Error {
  constructor() {
    (super("整夹和整源批量任务需要内测版，单个作品可照常提交"),
      (this.name = "BatchTierGuardError"));
  }
}
class $ extends Error {
  constructor() {
    (super("已有任务在执行，请稍后再试"), (this.name = "ActiveJobGuardError"));
  }
}
function G(e) {
  if (!v(e)) {
    if (e instanceof $ || e instanceof P) {
      x.warn(_(f.getState().uiLanguage)(e.message));
      return;
    }
    x.errorFrom(e);
  }
}
function M(e) {
  return `https://www.douyin.com/video/${e}`;
}
function gt(e) {
  return `https://www.douyin.com/collection/${e}`;
}
function ft() {
  const e = window.location.hash.replace(/^#/, "");
  return e.startsWith("/my-content") ? e : "/my-content";
}
async function j(e, a) {
  try {
    return await te.submitDownload(e);
  } catch (s) {
    throw (
      ae(
        s,
        { platform: "douyin", url: e.url, recordId: a, returnTo: ft() },
        se,
      ),
      s
    );
  }
}
async function jt(e) {
  const a = C(k.getState()) ? e.length : 1,
    s = { succeeded: [], failed: [], deferred: e.slice(a) };
  for (const [r, c] of e.slice(0, a).entries())
    try {
      (await j({ url: M(c), scope: "single" }, c), s.succeeded.push(c));
    } catch (i) {
      if (v(i)) throw i;
      if (ne(i)) {
        if (s.succeeded.length === 0) throw i;
        s.deferred = e.slice(r);
        break;
      }
      s.failed.push({
        awemeId: c,
        reason: i instanceof Error ? i.message : String(i),
      });
    }
  return s;
}
function V() {
  return u.useCallback(async (e) => {
    if (f.getState().activeJobId !== null) throw new $();
    if (
      e.kind !== "single-aweme" &&
      e.kind !== "batch-awemes" &&
      !C(k.getState())
    )
      throw new P();
    if (e.kind === "single-aweme") {
      const s = { url: M(e.awemeId), scope: "single" };
      return j(s, e.awemeId);
    }
    if (e.kind === "batch-awemes") return jt(e.awemeIds);
    if (e.kind === "whole-folder") {
      const s = {
        url: e.selfUserUrl,
        scope: "batch",
        mode: ["collect"],
        collects_id: e.collectsId,
        number: { collect: 0 },
      };
      return j(s, e.collectsId);
    }
    if (e.kind === "recent-likes")
      return j({
        url: "https://www.douyin.com/user/self",
        scope: "batch",
        mode: ["like"],
        number: { like: 200 },
      });
    if (e.kind === "whole-collects")
      return j({
        url: "https://www.douyin.com/user/self?showTab=favorite_collection",
        scope: "batch",
        mode: ["collect"],
        number: { collect: 0 },
      });
    const a = { url: gt(e.mixId), scope: "batch" };
    return j(a, e.mixId);
  }, []);
}
function Bt(e, a) {
  const s = m((l) => l[e].selection),
    r = m((l) => l.selectAll),
    c = m((l) => l.clearSelection),
    i = m((l) => l.toggleSelection),
    n = u.useMemo(() => a.filter((l) => s.has(l.aweme_id)).length, [a, s]),
    o = a.length > 0 && n === a.length,
    d = u.useCallback(
      () =>
        r(
          e,
          a.map((l) => l.aweme_id),
        ),
      [e, a, r],
    ),
    w = u.useCallback(() => c(e), [e, c]),
    b = u.useCallback(() => (o ? w() : d()), [o, w, d]),
    g = u.useCallback((l) => i(e, l), [e, i]);
  return {
    selection: s,
    all: o,
    some: n > 0 && !o,
    selectVisible: d,
    clear: w,
    toggleAll: b,
    toggle: g,
  };
}
function Pt() {
  const e = V();
  return u.useCallback(
    async (a) => {
      try {
        (await e({ kind: "single-aweme", awemeId: a }),
          x.success(_(f.getState().uiLanguage)("已加入任务队列")));
      } catch (s) {
        G(s);
      }
    },
    [e],
  );
}
function _t(e) {
  const a = _(f.getState().uiLanguage);
  (e.succeeded.length > 0 &&
    x.success(
      a(
        `已加入 ${e.succeeded.length} 个任务`,
        `${e.succeeded.length} ${ie(e.succeeded.length, "task")} added`,
      ),
    ),
    e.deferred.length > 0 &&
      x.warn(
        a(
          `标准版同时只能进行一个任务，其余 ${e.deferred.length} 项请等当前任务结束后再提交`,
          `Standard allows one task at a time. Submit the remaining ${e.deferred.length} after the current task ends.`,
        ),
      ),
    e.failed.length > 0 &&
      x.error(
        a(
          `${e.failed.length} 项未能加入任务队列，已保留在选择中`,
          `${e.failed.length} could not be added to the queue and stay selected`,
        ),
      ));
}
function $t(e) {
  const a = V(),
    s = m((c) => c.clearSelection),
    r = m((c) => c.selectAll);
  return u.useCallback(async () => {
    const c = Array.from(m.getState()[e].selection);
    if (c.length !== 0)
      try {
        const i = await a({ kind: "batch-awemes", awemeIds: c });
        _t(i);
        const n = new Set(i.succeeded),
          o = Array.from(m.getState()[e].selection).filter((d) => !n.has(d));
        (s(e), r(e, o));
      } catch (i) {
        G(i);
      }
  }, [e, a, s, r]);
}
function Gt(e) {
  return m((a) => a[e]);
}
export {
  rt as A,
  Rt as B,
  Ot as F,
  yt as L,
  $t as a,
  lt as b,
  V as c,
  Pt as d,
  Bt as e,
  Dt as f,
  At as g,
  It as h,
  G as r,
  Gt as u,
};
