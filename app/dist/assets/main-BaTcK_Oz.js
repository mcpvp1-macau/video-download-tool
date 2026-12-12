const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./JobProgress-DuqfJW-g.js",
      "./styles-iON4_R7f.js",
      "./styles-B4Xq9YVo.css",
      "./failedItemsRetry-DEM40Iot.js",
      "./youtubeAuth-BpOJB90R.js",
      "./plus-Cjky3PIZ.js",
      "./settings-2-CWFzqDyN.js",
      "./BatchDownload-j-dg4iaz.js",
      "./circle-check-g5fqi-Bx.js",
      "./SettingsTail-DlMI0H2S.js",
      "./scan-search-B0P-ZyJG.js",
      "./WindowedRows-DcYO6-97.js",
      "./index-DvYmsiNZ.js",
      "./FollowingPage-BU9ATMXO.js",
      "./ConfirmSheet-DkGPpe-C.js",
      "./log-in-D6XeePW5.js",
      "./index-BhV9UzjP.js",
      "./AvatarWithFallback-CoA32WWB.js",
      "./badge-check-DkpcMxDl.js",
      "./SkeletonView-DVapsPP-.js",
      "./list-checks-3sTPinhQ.js",
      "./sparkles-DgXSIXiQ.js",
      "./History-CnptUEUs.js",
      "./TaskTable-D_Y1YCHk.js",
      "./EmptyHistoryIllustration-B1CjLdRt.js",
      "./layout-grid-D_sWhSxH.js",
      "./useDebouncedValue-Biz6obmC.js",
      "./MyContentPage-B5n1Q7ZL.js",
      "./MyContentSlots-CHU4QKBV.js",
      "./CollectMixesSubTab-BWxUu6DL.js",
      "./useFamilyState-Cn1ydywp.js",
      "./heart-d7ps8fFb.js",
      "./CollectsSubTab-2fbacgQ4.js",
      "./useFilteredEntries-D0V6LxrC.js",
      "./LikesSubTab-BJOb1Cwt.js",
      "./PluginCenter-DROVt-Zz.js",
      "./platformNotes-BD4fiRrq.js",
      "./Settings-Cuw3F74I.js",
      "./settingsWrite-CQ_NPzZq.js",
      "./list-x-B6B8Wgm5.js",
      "./telegram-Cnoxzb-P.js",
      "./KeyReveal-om0jiiJb.js",
      "./SubscriptionsPage-Dl5S3o4T.js",
      "./TasksCenter-GadIABG5.js",
      "./TelegramWorkbench-BVXbU1WK.js",
      "./video-Bsx-MDrB.js",
      "./YouTubeWorkbench-ChcQwjx7.js",
      "./InstagramWorkbench-D1ZUbotl.js",
      "./XWorkbench-BsMKTa66.js",
      "",
    ]),
) => i.map((i) => d[i]);
var Ep = Object.defineProperty;
var Np = (e, t, n) =>
  t in e
    ? Ep(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
    : (e[t] = n);
var K = (e, t, n) => Np(e, typeof t != "symbol" ? t + "" : t, n);
import {
  r as d,
  R as En,
  g as Pp,
  E as ji,
  w as Rp,
  a as Ap,
  N as kn,
  j as s,
  b as cs,
  h as Gu,
  c as Oa,
  W as Lp,
  u as Ip,
  d as Bl,
  s as Dp,
  e as Mp,
  f as Op,
} from "./styles-iON4_R7f.js";
/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Hr() {
  return (
    (Hr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Hr.apply(this, arguments)
  );
}
var Wt;
(function (e) {
  ((e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE"));
})(Wt || (Wt = {}));
const Wl = "popstate";
function $p(e) {
  e === void 0 && (e = {});
  function t(o, a) {
    let {
      pathname: i = "/",
      search: l = "",
      hash: c = "",
    } = Nn(o.location.hash.substr(1));
    return (
      !i.startsWith("/") && !i.startsWith(".") && (i = "/" + i),
      $a(
        "",
        { pathname: i, search: l, hash: c },
        (a.state && a.state.usr) || null,
        (a.state && a.state.key) || "default",
      )
    );
  }
  function n(o, a) {
    let i = o.document.querySelector("base"),
      l = "";
    if (i && i.getAttribute("href")) {
      let c = o.location.href,
        u = c.indexOf("#");
      l = u === -1 ? c : c.slice(0, u);
    }
    return l + "#" + (typeof a == "string" ? a : Ho(a));
  }
  function r(o, a) {
    us(
      o.pathname.charAt(0) === "/",
      "relative pathnames are not supported in hash history.push(" +
        JSON.stringify(a) +
        ")",
    );
  }
  return Fp(t, n, r, e);
}
function le(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function us(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function Up() {
  return Math.random().toString(36).substr(2, 8);
}
function Hl(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function $a(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    Hr(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? Nn(t) : t,
      { state: n, key: (t && t.key) || r || Up() },
    )
  );
}
function Ho(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function Nn(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    (r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e));
  }
  return t;
}
function Fp(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: o = document.defaultView, v5Compat: a = !1 } = r,
    i = o.history,
    l = Wt.Pop,
    c = null,
    u = f();
  u == null && ((u = 0), i.replaceState(Hr({}, i.state, { idx: u }), ""));
  function f() {
    return (i.state || { idx: null }).idx;
  }
  function h() {
    l = Wt.Pop;
    let y = f(),
      x = y == null ? null : y - u;
    ((u = y), c && c({ action: l, location: p.location, delta: x }));
  }
  function m(y, x) {
    l = Wt.Push;
    let w = $a(p.location, y, x);
    (n && n(w, y), (u = f() + 1));
    let k = Hl(w, u),
      v = p.createHref(w);
    try {
      i.pushState(k, "", v);
    } catch (T) {
      if (T instanceof DOMException && T.name === "DataCloneError") throw T;
      o.location.assign(v);
    }
    a && c && c({ action: l, location: p.location, delta: 1 });
  }
  function g(y, x) {
    l = Wt.Replace;
    let w = $a(p.location, y, x);
    (n && n(w, y), (u = f()));
    let k = Hl(w, u),
      v = p.createHref(w);
    (i.replaceState(k, "", v),
      a && c && c({ action: l, location: p.location, delta: 0 }));
  }
  function b(y) {
    let x = o.location.origin !== "null" ? o.location.origin : o.location.href,
      w = typeof y == "string" ? y : Ho(y);
    return (
      (w = w.replace(/ $/, "%20")),
      le(
        x,
        "No window.location.(origin|href) available to create URL for href: " +
          w,
      ),
      new URL(w, x)
    );
  }
  let p = {
    get action() {
      return l;
    },
    get location() {
      return e(o, i);
    },
    listen(y) {
      if (c) throw new Error("A history only accepts one active listener");
      return (
        o.addEventListener(Wl, h),
        (c = y),
        () => {
          (o.removeEventListener(Wl, h), (c = null));
        }
      );
    },
    createHref(y) {
      return t(o, y);
    },
    createURL: b,
    encodeLocation(y) {
      let x = b(y);
      return { pathname: x.pathname, search: x.search, hash: x.hash };
    },
    push: m,
    replace: g,
    go(y) {
      return i.go(y);
    },
  };
  return p;
}
var Yl;
(function (e) {
  ((e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error"));
})(Yl || (Yl = {}));
function zp(e, t, n) {
  return (n === void 0 && (n = "/"), Bp(e, t, n));
}
function Bp(e, t, n, r) {
  let o = typeof t == "string" ? Nn(t) : t,
    a = Xn(o.pathname || "/", n);
  if (a == null) return null;
  let i = Ju(e);
  Wp(i);
  let l = null;
  for (let c = 0; l == null && c < i.length; ++c) {
    let u = eg(a);
    l = Qp(i[c], u);
  }
  return l;
}
function Ju(e, t, n, r) {
  (t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = ""));
  let o = (a, i, l) => {
    let c = {
      relativePath: l === void 0 ? a.path || "" : l,
      caseSensitive: a.caseSensitive === !0,
      childrenIndex: i,
      route: a,
    };
    c.relativePath.startsWith("/") &&
      (le(
        c.relativePath.startsWith(r),
        'Absolute route path "' +
          c.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes.",
      ),
      (c.relativePath = c.relativePath.slice(r.length)));
    let u = Yt([r, c.relativePath]),
      f = n.concat(c);
    (a.children &&
      a.children.length > 0 &&
      (le(
        a.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + u + '".'),
      ),
      Ju(a.children, t, f, u)),
      !(a.path == null && !a.index) &&
        t.push({ path: u, score: Jp(u, a.index), routesMeta: f }));
  };
  return (
    e.forEach((a, i) => {
      var l;
      if (a.path === "" || !((l = a.path) != null && l.includes("?"))) o(a, i);
      else for (let c of Ku(a.path)) o(a, i, c);
    }),
    t
  );
}
function Ku(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    o = n.endsWith("?"),
    a = n.replace(/\?$/, "");
  if (r.length === 0) return o ? [a, ""] : [a];
  let i = Ku(r.join("/")),
    l = [];
  return (
    l.push(...i.map((c) => (c === "" ? a : [a, c].join("/")))),
    o && l.push(...i),
    l.map((c) => (e.startsWith("/") && c === "" ? "/" : c))
  );
}
function Wp(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : Kp(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex),
        ),
  );
}
const Hp = /^:[\w-]+$/,
  Yp = 3,
  Vp = 2,
  qp = 1,
  Xp = 10,
  Gp = -2,
  Vl = (e) => e === "*";
function Jp(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Vl) && (r += Gp),
    t && (r += Vp),
    n
      .filter((o) => !Vl(o))
      .reduce((o, a) => o + (Hp.test(a) ? Yp : a === "" ? qp : Xp), r)
  );
}
function Kp(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, o) => r === t[o])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function Qp(e, t, n) {
  let { routesMeta: r } = e,
    o = {},
    a = "/",
    i = [];
  for (let l = 0; l < r.length; ++l) {
    let c = r[l],
      u = l === r.length - 1,
      f = a === "/" ? t : t.slice(a.length) || "/",
      h = Ua(
        { path: c.relativePath, caseSensitive: c.caseSensitive, end: u },
        f,
      ),
      m = c.route;
    if (!h) return null;
    (Object.assign(o, h.params),
      i.push({
        params: o,
        pathname: Yt([a, h.pathname]),
        pathnameBase: sg(Yt([a, h.pathnameBase])),
        route: m,
      }),
      h.pathnameBase !== "/" && (a = Yt([a, h.pathnameBase])));
  }
  return i;
}
function Ua(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = Zp(e.path, e.caseSensitive, e.end),
    o = t.match(n);
  if (!o) return null;
  let a = o[0],
    i = a.replace(/(.)\/+$/, "$1"),
    l = o.slice(1);
  return {
    params: r.reduce((u, f, h) => {
      let { paramName: m, isOptional: g } = f;
      if (m === "*") {
        let p = l[h] || "";
        i = a.slice(0, a.length - p.length).replace(/(.)\/+$/, "$1");
      }
      const b = l[h];
      return (
        g && !b ? (u[m] = void 0) : (u[m] = (b || "").replace(/%2F/g, "/")),
        u
      );
    }, {}),
    pathname: a,
    pathnameBase: i,
    pattern: e,
  };
}
function Zp(e, t, n) {
  (t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    us(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'),
    ));
  let r = [],
    o =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (i, l, c) => (
            r.push({ paramName: l, isOptional: c != null }),
            c ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
        ? (o += "\\/*$")
        : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o, t ? void 0 : "i"), r]
  );
}
function eg(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      us(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ")."),
      ),
      e
    );
  }
}
function Xn(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
const tg = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  ng = (e) => tg.test(e);
function rg(e, t) {
  t === void 0 && (t = "/");
  let {
      pathname: n,
      search: r = "",
      hash: o = "",
    } = typeof e == "string" ? Nn(e) : e,
    a;
  if (n)
    if (ng(n)) a = n;
    else {
      if (n.includes("//")) {
        let i = n;
        ((n = n.replace(/\/\/+/g, "/")),
          us(
            !1,
            "Pathnames cannot have embedded double slashes - normalizing " +
              (i + " -> " + n),
          ));
      }
      n.startsWith("/") ? (a = ql(n.substring(1), "/")) : (a = ql(n, t));
    }
  else a = t;
  return { pathname: a, search: ag(r), hash: ig(o) };
}
function ql(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((o) => {
      o === ".." ? n.length > 1 && n.pop() : o !== "." && n.push(o);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function Qs(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function og(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0),
  );
}
function Ei(e, t) {
  let n = og(e);
  return t
    ? n.map((r, o) => (o === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function Ni(e, t, n, r) {
  r === void 0 && (r = !1);
  let o;
  typeof e == "string"
    ? (o = Nn(e))
    : ((o = Hr({}, e)),
      le(
        !o.pathname || !o.pathname.includes("?"),
        Qs("?", "pathname", "search", o),
      ),
      le(
        !o.pathname || !o.pathname.includes("#"),
        Qs("#", "pathname", "hash", o),
      ),
      le(!o.search || !o.search.includes("#"), Qs("#", "search", "hash", o)));
  let a = e === "" || o.pathname === "",
    i = a ? "/" : o.pathname,
    l;
  if (i == null) l = n;
  else {
    let h = t.length - 1;
    if (!r && i.startsWith("..")) {
      let m = i.split("/");
      for (; m[0] === "..";) (m.shift(), (h -= 1));
      o.pathname = m.join("/");
    }
    l = h >= 0 ? t[h] : "/";
  }
  let c = rg(o, l),
    u = i && i !== "/" && i.endsWith("/"),
    f = (a || i === ".") && n.endsWith("/");
  return (!c.pathname.endsWith("/") && (u || f) && (c.pathname += "/"), c);
}
const Yt = (e) => e.join("/").replace(/\/\/+/g, "/"),
  sg = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  ag = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  ig = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function lg(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const Qu = ["post", "put", "patch", "delete"];
new Set(Qu);
const cg = ["get", ...Qu];
new Set(cg);
/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Yr() {
  return (
    (Yr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Yr.apply(this, arguments)
  );
}
const ds = d.createContext(null),
  Zu = d.createContext(null),
  St = d.createContext(null),
  fs = d.createContext(null),
  _t = d.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  ed = d.createContext(null);
function ug(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  nr() || le(!1);
  let { basename: r, navigator: o } = d.useContext(St),
    { hash: a, pathname: i, search: l } = hs(e, { relative: n }),
    c = i;
  return (
    r !== "/" && (c = i === "/" ? r : Yt([r, i])),
    o.createHref({ pathname: c, search: l, hash: a })
  );
}
function nr() {
  return d.useContext(fs) != null;
}
function De() {
  return (nr() || le(!1), d.useContext(fs).location);
}
function td(e) {
  d.useContext(St).static || d.useLayoutEffect(e);
}
function Je() {
  let { isDataRoute: e } = d.useContext(_t);
  return e ? _g() : dg();
}
function dg() {
  nr() || le(!1);
  let e = d.useContext(ds),
    { basename: t, future: n, navigator: r } = d.useContext(St),
    { matches: o } = d.useContext(_t),
    { pathname: a } = De(),
    i = JSON.stringify(Ei(o, n.v7_relativeSplatPath)),
    l = d.useRef(!1);
  return (
    td(() => {
      l.current = !0;
    }),
    d.useCallback(
      function (u, f) {
        if ((f === void 0 && (f = {}), !l.current)) return;
        if (typeof u == "number") {
          r.go(u);
          return;
        }
        let h = Ni(u, JSON.parse(i), a, f.relative === "path");
        (e == null &&
          t !== "/" &&
          (h.pathname = h.pathname === "/" ? t : Yt([t, h.pathname])),
          (f.replace ? r.replace : r.push)(h, f.state, f));
      },
      [t, r, i, a, e],
    )
  );
}
const nd = d.createContext(null);
function nA() {
  return d.useContext(nd);
}
function fg(e) {
  let t = d.useContext(_t).outlet;
  return t && d.createElement(nd.Provider, { value: e }, t);
}
function hs(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = d.useContext(St),
    { matches: o } = d.useContext(_t),
    { pathname: a } = De(),
    i = JSON.stringify(Ei(o, r.v7_relativeSplatPath));
  return d.useMemo(() => Ni(e, JSON.parse(i), a, n === "path"), [e, i, a, n]);
}
function hg(e, t) {
  return mg(e, t);
}
function mg(e, t, n, r) {
  nr() || le(!1);
  let { navigator: o } = d.useContext(St),
    { matches: a } = d.useContext(_t),
    i = a[a.length - 1],
    l = i ? i.params : {};
  i && i.pathname;
  let c = i ? i.pathnameBase : "/";
  i && i.route;
  let u = De(),
    f;
  if (t) {
    var h;
    let y = typeof t == "string" ? Nn(t) : t;
    (c === "/" || ((h = y.pathname) != null && h.startsWith(c)) || le(!1),
      (f = y));
  } else f = u;
  let m = f.pathname || "/",
    g = m;
  if (c !== "/") {
    let y = c.replace(/^\//, "").split("/");
    g = "/" + m.replace(/^\//, "").split("/").slice(y.length).join("/");
  }
  let b = zp(e, { pathname: g }),
    p = xg(
      b &&
        b.map((y) =>
          Object.assign({}, y, {
            params: Object.assign({}, l, y.params),
            pathname: Yt([
              c,
              o.encodeLocation
                ? o.encodeLocation(y.pathname).pathname
                : y.pathname,
            ]),
            pathnameBase:
              y.pathnameBase === "/"
                ? c
                : Yt([
                    c,
                    o.encodeLocation
                      ? o.encodeLocation(y.pathnameBase).pathname
                      : y.pathnameBase,
                  ]),
          }),
        ),
      a,
      n,
      r,
    );
  return t && p
    ? d.createElement(
        fs.Provider,
        {
          value: {
            location: Yr(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              f,
            ),
            navigationType: Wt.Pop,
          },
        },
        p,
      )
    : p;
}
function pg() {
  let e = Sg(),
    t = lg(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
        ? e.message
        : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    o = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return d.createElement(
    d.Fragment,
    null,
    d.createElement("h2", null, "Unexpected Application Error!"),
    d.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? d.createElement("pre", { style: o }, n) : null,
    null,
  );
}
const gg = d.createElement(pg, null);
class yg extends d.Component {
  constructor(t) {
    (super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      }));
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n,
    );
  }
  render() {
    return this.state.error !== void 0
      ? d.createElement(
          _t.Provider,
          { value: this.props.routeContext },
          d.createElement(ed.Provider, {
            value: this.state.error,
            children: this.props.component,
          }),
        )
      : this.props.children;
  }
}
function bg(e) {
  let { routeContext: t, match: n, children: r } = e,
    o = d.useContext(ds);
  return (
    o &&
      o.static &&
      o.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    d.createElement(_t.Provider, { value: t }, r)
  );
}
function xg(e, t, n, r) {
  var o;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var a;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (a = r) != null &&
      a.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let i = e,
    l = (o = n) == null ? void 0 : o.errors;
  if (l != null) {
    let f = i.findIndex(
      (h) => h.route.id && (l == null ? void 0 : l[h.route.id]) !== void 0,
    );
    (f >= 0 || le(!1), (i = i.slice(0, Math.min(i.length, f + 1))));
  }
  let c = !1,
    u = -1;
  if (n && r && r.v7_partialHydration)
    for (let f = 0; f < i.length; f++) {
      let h = i[f];
      if (
        ((h.route.HydrateFallback || h.route.hydrateFallbackElement) && (u = f),
        h.route.id)
      ) {
        let { loaderData: m, errors: g } = n,
          b =
            h.route.loader &&
            m[h.route.id] === void 0 &&
            (!g || g[h.route.id] === void 0);
        if (h.route.lazy || b) {
          ((c = !0), u >= 0 ? (i = i.slice(0, u + 1)) : (i = [i[0]]));
          break;
        }
      }
    }
  return i.reduceRight((f, h, m) => {
    let g,
      b = !1,
      p = null,
      y = null;
    n &&
      ((g = l && h.route.id ? l[h.route.id] : void 0),
      (p = h.route.errorElement || gg),
      c &&
        (u < 0 && m === 0
          ? (Tg("route-fallback"), (b = !0), (y = null))
          : u === m &&
            ((b = !0), (y = h.route.hydrateFallbackElement || null))));
    let x = t.concat(i.slice(0, m + 1)),
      w = () => {
        let k;
        return (
          g
            ? (k = p)
            : b
              ? (k = y)
              : h.route.Component
                ? (k = d.createElement(h.route.Component, null))
                : h.route.element
                  ? (k = h.route.element)
                  : (k = f),
          d.createElement(bg, {
            match: h,
            routeContext: { outlet: f, matches: x, isDataRoute: n != null },
            children: k,
          })
        );
      };
    return n && (h.route.ErrorBoundary || h.route.errorElement || m === 0)
      ? d.createElement(yg, {
          location: n.location,
          revalidation: n.revalidation,
          component: p,
          error: g,
          children: w(),
          routeContext: { outlet: null, matches: x, isDataRoute: !0 },
        })
      : w();
  }, null);
}
var rd = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(rd || {}),
  od = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(od || {});
function vg(e) {
  let t = d.useContext(ds);
  return (t || le(!1), t);
}
function wg(e) {
  let t = d.useContext(Zu);
  return (t || le(!1), t);
}
function kg(e) {
  let t = d.useContext(_t);
  return (t || le(!1), t);
}
function sd(e) {
  let t = kg(),
    n = t.matches[t.matches.length - 1];
  return (n.route.id || le(!1), n.route.id);
}
function Sg() {
  var e;
  let t = d.useContext(ed),
    n = wg(),
    r = sd();
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function _g() {
  let { router: e } = vg(rd.UseNavigateStable),
    t = sd(od.UseNavigateStable),
    n = d.useRef(!1);
  return (
    td(() => {
      n.current = !0;
    }),
    d.useCallback(
      function (o, a) {
        (a === void 0 && (a = {}),
          n.current &&
            (typeof o == "number"
              ? e.navigate(o)
              : e.navigate(o, Yr({ fromRouteId: t }, a))));
      },
      [e, t],
    )
  );
}
const Xl = {};
function Tg(e, t, n) {
  Xl[e] || (Xl[e] = !0);
}
function Cg(e, t) {
  (e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath);
}
function be(e) {
  let { to: t, replace: n, state: r, relative: o } = e;
  nr() || le(!1);
  let { future: a, static: i } = d.useContext(St),
    { matches: l } = d.useContext(_t),
    { pathname: c } = De(),
    u = Je(),
    f = Ni(t, Ei(l, a.v7_relativeSplatPath), c, o === "path"),
    h = JSON.stringify(f);
  return (
    d.useEffect(
      () => u(JSON.parse(h), { replace: n, state: r, relative: o }),
      [u, h, o, n, r],
    ),
    null
  );
}
function rA(e) {
  return fg(e.context);
}
function de(e) {
  le(!1);
}
function jg(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: o = Wt.Pop,
    navigator: a,
    static: i = !1,
    future: l,
  } = e;
  nr() && le(!1);
  let c = t.replace(/^\/*/, "/"),
    u = d.useMemo(
      () => ({
        basename: c,
        navigator: a,
        static: i,
        future: Yr({ v7_relativeSplatPath: !1 }, l),
      }),
      [c, l, a, i],
    );
  typeof r == "string" && (r = Nn(r));
  let {
      pathname: f = "/",
      search: h = "",
      hash: m = "",
      state: g = null,
      key: b = "default",
    } = r,
    p = d.useMemo(() => {
      let y = Xn(f, c);
      return y == null
        ? null
        : {
            location: { pathname: y, search: h, hash: m, state: g, key: b },
            navigationType: o,
          };
    }, [c, f, h, m, g, b, o]);
  return p == null
    ? null
    : d.createElement(
        St.Provider,
        { value: u },
        d.createElement(fs.Provider, { children: n, value: p }),
      );
}
function Eg(e) {
  let { children: t, location: n } = e;
  return hg(Fa(t), n);
}
new Promise(() => {});
function Fa(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    d.Children.forEach(e, (r, o) => {
      if (!d.isValidElement(r)) return;
      let a = [...t, o];
      if (r.type === d.Fragment) {
        n.push.apply(n, Fa(r.props.children, a));
        return;
      }
      (r.type !== de && le(!1), !r.props.index || !r.props.children || le(!1));
      let i = {
        id: r.props.id || a.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      (r.props.children && (i.children = Fa(r.props.children, a)), n.push(i));
    }),
    n
  );
}
/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Yo() {
  return (
    (Yo = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Yo.apply(this, arguments)
  );
}
function ad(e, t) {
  if (e == null) return {};
  var n = {},
    r = Object.keys(e),
    o,
    a;
  for (a = 0; a < r.length; a++)
    ((o = r[a]), !(t.indexOf(o) >= 0) && (n[o] = e[o]));
  return n;
}
function Ng(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Pg(e, t) {
  return e.button === 0 && (!t || t === "_self") && !Ng(e);
}
function za(e) {
  return (
    e === void 0 && (e = ""),
    new URLSearchParams(
      typeof e == "string" || Array.isArray(e) || e instanceof URLSearchParams
        ? e
        : Object.keys(e).reduce((t, n) => {
            let r = e[n];
            return t.concat(Array.isArray(r) ? r.map((o) => [n, o]) : [[n, r]]);
          }, []),
    )
  );
}
function Rg(e, t) {
  let n = za(e);
  return (
    t &&
      t.forEach((r, o) => {
        n.has(o) ||
          t.getAll(o).forEach((a) => {
            n.append(o, a);
          });
      }),
    n
  );
}
const Ag = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "viewTransition",
  ],
  Lg = [
    "aria-current",
    "caseSensitive",
    "className",
    "end",
    "style",
    "to",
    "viewTransition",
    "children",
  ],
  Ig = "6";
try {
  window.__reactRouterVersion = Ig;
} catch {}
const Dg = d.createContext({ isTransitioning: !1 }),
  Mg = "startTransition",
  Gl = En[Mg];
function Og(e) {
  let { basename: t, children: n, future: r, window: o } = e,
    a = d.useRef();
  a.current == null && (a.current = $p({ window: o, v5Compat: !0 }));
  let i = a.current,
    [l, c] = d.useState({ action: i.action, location: i.location }),
    { v7_startTransition: u } = r || {},
    f = d.useCallback(
      (h) => {
        u && Gl ? Gl(() => c(h)) : c(h);
      },
      [c, u],
    );
  return (
    d.useLayoutEffect(() => i.listen(f), [i, f]),
    d.useEffect(() => Cg(r), [r]),
    d.createElement(jg, {
      basename: t,
      children: n,
      location: l.location,
      navigationType: l.action,
      navigator: i,
      future: r,
    })
  );
}
const $g =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  Ug = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Kt = d.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: o,
        reloadDocument: a,
        replace: i,
        state: l,
        target: c,
        to: u,
        preventScrollReset: f,
        viewTransition: h,
      } = t,
      m = ad(t, Ag),
      { basename: g } = d.useContext(St),
      b,
      p = !1;
    if (typeof u == "string" && Ug.test(u) && ((b = u), $g))
      try {
        let k = new URL(window.location.href),
          v = u.startsWith("//") ? new URL(k.protocol + u) : new URL(u),
          T = Xn(v.pathname, g);
        v.origin === k.origin && T != null
          ? (u = T + v.search + v.hash)
          : (p = !0);
      } catch {}
    let y = ug(u, { relative: o }),
      x = zg(u, {
        replace: i,
        state: l,
        target: c,
        preventScrollReset: f,
        relative: o,
        viewTransition: h,
      });
    function w(k) {
      (r && r(k), k.defaultPrevented || x(k));
    }
    return d.createElement(
      "a",
      Yo({}, m, { href: b || y, onClick: p || a ? r : w, ref: n, target: c }),
    );
  }),
  id = d.forwardRef(function (t, n) {
    let {
        "aria-current": r = "page",
        caseSensitive: o = !1,
        className: a = "",
        end: i = !1,
        style: l,
        to: c,
        viewTransition: u,
        children: f,
      } = t,
      h = ad(t, Lg),
      m = hs(c, { relative: h.relative }),
      g = De(),
      b = d.useContext(Zu),
      { navigator: p, basename: y } = d.useContext(St),
      x = b != null && Wg(m) && u === !0,
      w = p.encodeLocation ? p.encodeLocation(m).pathname : m.pathname,
      k = g.pathname,
      v =
        b && b.navigation && b.navigation.location
          ? b.navigation.location.pathname
          : null;
    (o ||
      ((k = k.toLowerCase()),
      (v = v ? v.toLowerCase() : null),
      (w = w.toLowerCase())),
      v && y && (v = Xn(v, y) || v));
    const T = w !== "/" && w.endsWith("/") ? w.length - 1 : w.length;
    let C = k === w || (!i && k.startsWith(w) && k.charAt(T) === "/"),
      j =
        v != null &&
        (v === w || (!i && v.startsWith(w) && v.charAt(w.length) === "/")),
      M = { isActive: C, isPending: j, isTransitioning: x },
      Y = C ? r : void 0,
      $;
    typeof a == "function"
      ? ($ = a(M))
      : ($ = [
          a,
          C ? "active" : null,
          j ? "pending" : null,
          x ? "transitioning" : null,
        ]
          .filter(Boolean)
          .join(" "));
    let V = typeof l == "function" ? l(M) : l;
    return d.createElement(
      Kt,
      Yo({}, h, {
        "aria-current": Y,
        className: $,
        ref: n,
        style: V,
        to: c,
        viewTransition: u,
      }),
      typeof f == "function" ? f(M) : f,
    );
  });
var Ba;
(function (e) {
  ((e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState"));
})(Ba || (Ba = {}));
var Jl;
(function (e) {
  ((e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration"));
})(Jl || (Jl = {}));
function Fg(e) {
  let t = d.useContext(ds);
  return (t || le(!1), t);
}
function zg(e, t) {
  let {
      target: n,
      replace: r,
      state: o,
      preventScrollReset: a,
      relative: i,
      viewTransition: l,
    } = t === void 0 ? {} : t,
    c = Je(),
    u = De(),
    f = hs(e, { relative: i });
  return d.useCallback(
    (h) => {
      if (Pg(h, n)) {
        h.preventDefault();
        let m = r !== void 0 ? r : Ho(u) === Ho(f);
        c(e, {
          replace: m,
          state: o,
          preventScrollReset: a,
          relative: i,
          viewTransition: l,
        });
      }
    },
    [u, c, f, r, o, n, e, a, i, l],
  );
}
function Bg(e) {
  let t = d.useRef(za(e)),
    n = d.useRef(!1),
    r = De(),
    o = d.useMemo(() => Rg(r.search, n.current ? null : t.current), [r.search]),
    a = Je(),
    i = d.useCallback(
      (l, c) => {
        const u = za(typeof l == "function" ? l(o) : l);
        ((n.current = !0), a("?" + u, c));
      },
      [a, o],
    );
  return [o, i];
}
function Wg(e, t) {
  t === void 0 && (t = {});
  let n = d.useContext(Dg);
  n == null && le(!1);
  let { basename: r } = Fg(Ba.useViewTransitionState),
    o = hs(e, { relative: t.relative });
  if (!n.isTransitioning) return !1;
  let a = Xn(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    i = Xn(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return Ua(o.pathname, i) != null || Ua(o.pathname, a) != null;
}
const Hg = "modulepreload",
  Yg = function (e, t) {
    return new URL(e, t).href;
  },
  Kl = {},
  pe = function (t, n, r) {
    let o = Promise.resolve();
    if (n && n.length > 0) {
      const i = document.getElementsByTagName("link"),
        l = document.querySelector("meta[property=csp-nonce]"),
        c =
          (l == null ? void 0 : l.nonce) ||
          (l == null ? void 0 : l.getAttribute("nonce"));
      o = Promise.allSettled(
        n.map((u) => {
          if (((u = Yg(u, r)), u in Kl)) return;
          Kl[u] = !0;
          const f = u.endsWith(".css"),
            h = f ? '[rel="stylesheet"]' : "";
          if (!!r)
            for (let b = i.length - 1; b >= 0; b--) {
              const p = i[b];
              if (p.href === u && (!f || p.rel === "stylesheet")) return;
            }
          else if (document.querySelector(`link[href="${u}"]${h}`)) return;
          const g = document.createElement("link");
          if (
            ((g.rel = f ? "stylesheet" : Hg),
            f || (g.as = "script"),
            (g.crossOrigin = ""),
            (g.href = u),
            c && g.setAttribute("nonce", c),
            document.head.appendChild(g),
            f)
          )
            return new Promise((b, p) => {
              (g.addEventListener("load", b),
                g.addEventListener("error", () =>
                  p(new Error(`Unable to preload CSS for ${u}`)),
                ));
            });
        }),
      );
    }
    function a(i) {
      const l = new Event("vite:preloadError", { cancelable: !0 });
      if (((l.payload = i), window.dispatchEvent(l), !l.defaultPrevented))
        throw i;
    }
    return o.then((i) => {
      for (const l of i || []) l.status === "rejected" && a(l.reason);
      return t().catch(a);
    });
  },
  Vg = {},
  Ql = (e) => {
    let t;
    const n = new Set(),
      r = (f, h) => {
        const m = typeof f == "function" ? f(t) : f;
        if (!Object.is(m, t)) {
          const g = t;
          ((t =
            (h ?? (typeof m != "object" || m === null))
              ? m
              : Object.assign({}, t, m)),
            n.forEach((b) => b(t, g)));
        }
      },
      o = () => t,
      c = {
        setState: r,
        getState: o,
        getInitialState: () => u,
        subscribe: (f) => (n.add(f), () => n.delete(f)),
        destroy: () => {
          ((Vg ? "production" : void 0) !== "production" &&
            console.warn(
              "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected.",
            ),
            n.clear());
        },
      },
      u = (t = e(r, o, c));
    return c;
  },
  qg = (e) => (e ? Ql(e) : Ql);
var ld = { exports: {} },
  cd = {},
  ud = { exports: {} },
  dd = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Gn = d;
function Xg(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var Gg = typeof Object.is == "function" ? Object.is : Xg,
  Jg = Gn.useState,
  Kg = Gn.useEffect,
  Qg = Gn.useLayoutEffect,
  Zg = Gn.useDebugValue;
function ey(e, t) {
  var n = t(),
    r = Jg({ inst: { value: n, getSnapshot: t } }),
    o = r[0].inst,
    a = r[1];
  return (
    Qg(
      function () {
        ((o.value = n), (o.getSnapshot = t), Zs(o) && a({ inst: o }));
      },
      [e, n, t],
    ),
    Kg(
      function () {
        return (
          Zs(o) && a({ inst: o }),
          e(function () {
            Zs(o) && a({ inst: o });
          })
        );
      },
      [e],
    ),
    Zg(n),
    n
  );
}
function Zs(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Gg(e, n);
  } catch {
    return !0;
  }
}
function ty(e, t) {
  return t();
}
var ny =
  typeof window > "u" ||
  typeof window.document > "u" ||
  typeof window.document.createElement > "u"
    ? ty
    : ey;
dd.useSyncExternalStore =
  Gn.useSyncExternalStore !== void 0 ? Gn.useSyncExternalStore : ny;
ud.exports = dd;
var ry = ud.exports;
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ms = d,
  oy = ry;
function sy(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var ay = typeof Object.is == "function" ? Object.is : sy,
  iy = oy.useSyncExternalStore,
  ly = ms.useRef,
  cy = ms.useEffect,
  uy = ms.useMemo,
  dy = ms.useDebugValue;
cd.useSyncExternalStoreWithSelector = function (e, t, n, r, o) {
  var a = ly(null);
  if (a.current === null) {
    var i = { hasValue: !1, value: null };
    a.current = i;
  } else i = a.current;
  a = uy(
    function () {
      function c(g) {
        if (!u) {
          if (((u = !0), (f = g), (g = r(g)), o !== void 0 && i.hasValue)) {
            var b = i.value;
            if (o(b, g)) return (h = b);
          }
          return (h = g);
        }
        if (((b = h), ay(f, g))) return b;
        var p = r(g);
        return o !== void 0 && o(b, p) ? ((f = g), b) : ((f = g), (h = p));
      }
      var u = !1,
        f,
        h,
        m = n === void 0 ? null : n;
      return [
        function () {
          return c(t());
        },
        m === null
          ? void 0
          : function () {
              return c(m());
            },
      ];
    },
    [t, n, r, o],
  );
  var l = iy(e, a[0], a[1]);
  return (
    cy(
      function () {
        ((i.hasValue = !0), (i.value = l));
      },
      [l],
    ),
    dy(l),
    l
  );
};
ld.exports = cd;
var fy = ld.exports;
const hy = Pp(fy),
  fd = {},
  { useDebugValue: my } = ji,
  { useSyncExternalStoreWithSelector: py } = hy;
let Zl = !1;
const gy = (e) => e;
function yy(e, t = gy, n) {
  (fd ? "production" : void 0) !== "production" &&
    n &&
    !Zl &&
    (console.warn(
      "[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937",
    ),
    (Zl = !0));
  const r = py(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    n,
  );
  return (my(r), r);
}
const ec = (e) => {
    (fd ? "production" : void 0) !== "production" &&
      typeof e != "function" &&
      console.warn(
        "[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.",
      );
    const t = typeof e == "function" ? qg(e) : e,
      n = (r, o) => yy(t, r, o);
    return (Object.assign(n, t), n);
  },
  Me = (e) => (e ? ec(e) : ec);
function ze(e) {
  return e === "douyin" || e === "tiktok" || e === "youtube";
}
const tc = "PLUGIN_ACCESS_REQUIRED:",
  Pr =
    /https?:\/\/(?:(?:[a-z0-9-]+\.)?(?:douyin\.com|iesdouyin\.com)|webcast\.amemv\.com)\/[^\s]+/i,
  hd = /(?:(?:^|\.)(?:douyin\.com|iesdouyin\.com)$|^webcast\.amemv\.com$)/,
  by = /^\/vsdetail\/\d+\/?$/,
  xy = /^\/douyin\/webcast\/reflow\/episode\/\d+\/?$/,
  vy = /^\/douyin\/webcast\/reflow\/\d+\/?$/,
  md = /^\/\d+\/?$/,
  pd = /^\/(?:follow\/|share\/)?live\/\d+\/?$/;
function Vo(e, t) {
  return e === "webcast.amemv.com" ? xy.test(t) : by.test(t);
}
function gd(e, t) {
  return e === "webcast.amemv.com" && vy.test(t);
}
function yd(e) {
  const t = /^[a-z][a-z0-9+.-]*:\/\/[^\\/?#]*(\/[^?#]*)?(?:[?#]|$)/i.exec(
    e.trim(),
  );
  return t ? t[1] || "/" : null;
}
function Pi(e) {
  const t = Pr.exec(e);
  return t ? t[0] : null;
}
const wy = new RegExp(
  Pr.source,
  Pr.flags.includes("g") ? Pr.flags : Pr.flags + "g",
);
function ky(e) {
  return typeof e != "string" || e === ""
    ? []
    : (e.match(wy) ?? []).map((t) => t.replace(Wa, ""));
}
function Jn(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return "unknown";
  }
  const n = t.hostname.toLowerCase(),
    r = yd(e);
  if (r === null || !hd.test(n)) return "unknown";
  if (n === "webcast.amemv.com")
    return Vo(n, r) ? "single" : gd(n, r) ? "batch" : "unknown";
  const o = t.searchParams.get("modal_id");
  return o && o.trim()
    ? "single"
    : n === "live.douyin.com"
      ? md.test(r)
        ? "batch"
        : "unknown"
      : n === "v.douyin.com"
        ? "short"
        : Vo(n, r) || /\/share\/(?:video|note|gallery|slides)\//.test(r)
          ? "single"
          : /\/share\/(?:user|collection|mix|music)\//.test(r)
            ? "batch"
            : /\/(?:video|note|gallery|slides)\//.test(r)
              ? "single"
              : /\/(?:user|collection|mix|music)\//.test(r) || pd.test(r)
                ? "batch"
                : "unknown";
}
function Ri(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return null;
  }
  const n = t.hostname.toLowerCase(),
    r = yd(e);
  if (r === null || !hd.test(n)) return null;
  if (n === "webcast.amemv.com")
    return Vo(n, r) ? "live_replay" : gd(n, r) ? "live" : null;
  const o = t.searchParams.get("modal_id");
  return o && o.trim()
    ? "video"
    : n === "live.douyin.com"
      ? md.test(r)
        ? "live"
        : null
      : n === "v.douyin.com"
        ? null
        : Vo(n, r)
          ? "live_replay"
          : /\/lvdetail\//.test(r)
            ? "lvdetail"
            : /\/(?:share\/)?(?:video)\//.test(r)
              ? "video"
              : /\/(?:share\/)?(?:user)\//.test(r)
                ? "user"
                : /\/(?:share\/)?(?:note|gallery|slides)\//.test(r)
                  ? "gallery"
                  : /\/(?:share\/)?(?:collection|mix)\//.test(r)
                    ? "collection"
                    : /\/(?:share\/)?(?:music)\//.test(r)
                      ? "music"
                      : pd.test(r)
                        ? "live"
                        : null;
}
const Wa = /[,.。，；;!！?？>》\)）\]】}"'、]+$/u;
function Ha(e) {
  if (typeof e != "string")
    return { url: null, kind: "unknown", extractedFromText: !1 };
  const t = e.trim();
  if (t === "") return { url: null, kind: "unknown", extractedFromText: !1 };
  const n = t.replace(Wa, ""),
    r = Jn(n);
  if (r !== "unknown") return { url: n, kind: r, extractedFromText: n !== t };
  const o = Pi(e);
  if (o === null) return { url: null, kind: "unknown", extractedFromText: !1 };
  const a = o.replace(Wa, ""),
    i = Jn(a);
  return { url: a, kind: i, extractedFromText: !0 };
}
function bd(e, t) {
  if (typeof e != "string" || e.trim() === "") return null;
  const n = e.trim();
  return t === "video"
    ? `https://www.douyin.com/video/${n}`
    : t === "gallery"
      ? `https://www.douyin.com/note/${n}`
      : null;
}
const xd = /(?:^|\.)tiktok\.com$/;
function rr(e) {
  const t = (e ?? "").trim();
  return t === "" || t.includes("://") ? t : `https://${t}`;
}
const vd = new Set(["vm.tiktok.com", "vt.tiktok.com"]);
function wd(e) {
  let t;
  try {
    t = new URL(rr(e));
  } catch {
    return null;
  }
  const n = t.hostname.toLowerCase();
  if (!xd.test(n) || vd.has(n)) return null;
  const r = t.pathname;
  return /\/video\/\d+/.test(r)
    ? "video"
    : /\/photo\/\d+/.test(r)
      ? "gallery"
      : /\/playlist\/(?:[^/?#]*-)?\d+/.test(r) ||
          /\/collection\/(?:[^/?#]*-)?\d+/.test(r)
        ? "collection"
        : /\/music\/(?:[^/?#]*-)?\d+/.test(r)
          ? "music"
          : /\/@[A-Za-z0-9_.]+\/live\b/.test(r)
            ? "live"
            : /\/@[A-Za-z0-9_.]+\/?$/.test(r)
              ? "user"
              : null;
}
function Sy(e) {
  let t;
  try {
    t = new URL(rr(e));
  } catch {
    return "unknown";
  }
  const n = t.hostname.toLowerCase();
  if (!xd.test(n)) return "unknown";
  if (vd.has(n)) return "short";
  switch (wd(e)) {
    case "video":
    case "gallery":
      return "single";
    case "user":
    case "collection":
    case "music":
    case "live":
      return "batch";
    default:
      return "unknown";
  }
}
const nc =
  /^(accounts|explore|p|reels?|stories|direct|about|legal|api|developers?|web|share|tv)$/i;
function Zr(e) {
  try {
    const t = new URL(e.includes("://") ? e.trim() : "https://" + e.trim());
    if (
      !/^https?:$/.test(t.protocol) ||
      !/^(www\.)?instagram\.com$/.test(t.host) ||
      t.username ||
      t.password ||
      e.includes("\\")
    )
      return null;
    const n = t.pathname.replace(/^\/|\/$/g, ""),
      r = /^(?:(\w(?:[\w.]{0,28}\w)?)\/)?(p|reels?)\/([\w-]{1,32})$/.exec(n);
    if (r && !nc.test(r[1] ?? "")) {
      const a = r[2] === "p" ? "p" : "reel";
      return {
        kind: "post",
        id: r[3],
        url: `https://www.instagram.com/${a}/${r[3]}/`,
      };
    }
    const o = /^(\w(?:[\w.]{0,28}\w)?)(?:\/(posts|reels))?$/.exec(n);
    if (o && !nc.test(o[1]))
      return {
        kind: o[2] ?? "posts",
        id: o[1].toLowerCase(),
        url: "https://www.instagram.com/" + o[1].toLowerCase() + "/",
      };
  } catch {}
  return null;
}
function _y(e) {
  const t =
    /(?:^|[^a-z\d_@./-])((?:https?:\/\/)?(?:www\.)?instagram\.com\/[^\s<>"']+)/gi;
  for (const n of e.matchAll(t)) {
    const r = Zr(n[1].replace(/[\]),.!?;:，。！？；：】）]+$/, ""));
    if (r) return r.kind === "post" ? r.url : r.url + r.kind + "/";
  }
  return null;
}
const Ty = new Set([
    "x.com",
    "www.x.com",
    "mobile.x.com",
    "twitter.com",
    "www.twitter.com",
    "mobile.twitter.com",
  ]),
  Cy = /^[A-Za-z0-9_]{1,15}$/,
  qo = /^[1-9][0-9]{0,24}$/,
  jy = new Set([
    "compose",
    "explore",
    "home",
    "i",
    "intent",
    "messages",
    "notifications",
    "search",
  ]);
function kd(e) {
  return Cy.test(e) && !jy.has(e.toLowerCase());
}
function Ey(e) {
  const t = e.replace(/^[\t\n\r \uFEFF]+|[\t\n\r \uFEFF]+$/g, "");
  if (!t || t.length > 2048) return null;
  const n = t.includes("://") ? t : `https://${t}`;
  try {
    const r = new URL(n);
    return r.protocol !== "https:" ||
      r.username ||
      r.password ||
      r.port ||
      !Ty.has(r.hostname.toLowerCase()) ||
      r.pathname.includes("%") ||
      r.pathname.includes("//")
      ? null
      : r;
  } catch {
    return null;
  }
}
function Ny(e) {
  return e.length < 3 || e[1] !== "status" || !kd(e[0]) || !qo.test(e[2])
    ? null
    : e.length === 3 ||
        (e.length === 5 && ["photo", "video"].includes(e[3]) && qo.test(e[4]))
      ? "x_post"
      : null;
}
function Py(e, t) {
  if (
    e.length === 4 &&
    e[0] === "i" &&
    e[1] === "web" &&
    e[2] === "status" &&
    qo.test(e[3])
  )
    return "x_post";
  if (e.length === 2 && e[0] === "i" && e[1] === "bookmarks")
    return "x_bookmarks";
  if (e.length === 3 && e[0] === "i" && e[1] === "lists")
    return qo.test(e[2]) ? "x_list" : null;
  if (e.length !== 1 || e[0] !== "search") return null;
  const n = t.searchParams.getAll("q"),
    r = n.length === 1 ? n[0].trim().replace(/\s+/g, " ") : "";
  return r.length >= 1 && r.length <= 512 ? "x_search" : null;
}
function Ry(e) {
  return !e.length || !kd(e[0])
    ? null
    : e.length === 1 || (e.length === 2 && e[1] === "media")
      ? "x_media"
      : e.length === 2 && e[1] === "likes"
        ? "x_likes"
        : null;
}
function ps(e) {
  const t = Ey(e);
  if (!t) return null;
  const n = t.pathname.replace(/\/$/, "").split("/").filter(Boolean);
  return n.length ? (Ny(n) ?? Py(n, t) ?? Ry(n)) : null;
}
const Ay =
  /(?:^|[^A-Za-z0-9_@./-])((?:https:\/\/)?(?:mobile\.|www\.)?(?:x\.com|twitter\.com)\/[^\s<>"']+)/gi;
function Ly(e) {
  if (typeof e != "string") return null;
  for (const t of e.matchAll(Ay)) {
    const n = t[1].replace(/[\]),.!?;:，。！？；：】）]+$/, "");
    if (ps(n) !== null) return n;
  }
  return null;
}
function xe(e) {
  if (typeof e != "string" || e.trim() === "") return null;
  let t;
  const n = rr(e);
  try {
    t = new URL(n);
  } catch {
    return null;
  }
  const r = t.hostname.toLowerCase();
  return r === "webcast.amemv.com"
    ? Ri(n) === null
      ? null
      : "douyin"
    : /(?:^|\.)(?:douyin\.com|iesdouyin\.com)$/.test(r)
      ? "douyin"
      : /(?:^|\.)tiktok\.com$/.test(r)
        ? "tiktok"
        : /(?:^|\.)(?:youtube\.com|youtu\.be)$/.test(r)
          ? "youtube"
          : r === "t.me" || r === "telegram.me"
            ? _d(e) === null
              ? null
              : "telegram"
            : Zr(e)
              ? "instagram"
              : ps(e) !== null
                ? "x"
                : null;
}
function ea(e) {
  var n;
  const t = xe(e);
  if (t === "douyin") return { platform: t, kind: Jn(rr(e)) };
  if (t === "tiktok") return { platform: t, kind: Sy(e) };
  if (t === "youtube") {
    const r = Ht(e);
    return {
      platform: t,
      kind: r === "video" || r === "short" ? "single" : r ? "batch" : "unknown",
    };
  }
  return t === "telegram"
    ? { platform: t, kind: _d(e) === "message" ? "single" : "batch" }
    : t === "instagram"
      ? {
          platform: t,
          kind:
            ((n = Zr(e)) == null ? void 0 : n.kind) === "post"
              ? "single"
              : "batch",
        }
      : t === "x"
        ? { platform: t, kind: ps(e) === "x_post" ? "single" : "batch" }
        : { platform: null, kind: "unknown" };
}
function Ht(e) {
  var n;
  const t = xe(e);
  return t === "douyin"
    ? Ri(rr(e))
    : t === "tiktok"
      ? wd(e)
      : t === "youtube"
        ? Oy(e)
        : t === "instagram"
          ? ((n = Zr(e)) == null ? void 0 : n.kind) === "post"
            ? "gallery"
            : "user"
          : t === "x"
            ? ps(e)
            : null;
}
const Iy = new Set(["music", "live"]),
  Dy = new Set(["unsupported_music"]),
  My = new Set(["lvdetail"]);
function Lo(e, t) {
  return t === null
    ? !1
    : e === "tiktok"
      ? Iy.has(t)
      : e === "youtube"
        ? Dy.has(t)
        : e === "douyin"
          ? My.has(t)
          : !1;
}
const we = {
    douyin: "抖音",
    tiktok: "TikTok",
    youtube: "YouTube",
    telegram: "Telegram",
    x: "X",
    instagram: "Instagram",
  },
  kr = /^[A-Za-z0-9_-]{6,}$/;
function Oy(e) {
  let t;
  try {
    t = new URL(rr(e));
  } catch {
    return null;
  }
  const n = t.hostname.toLowerCase(),
    r = t.pathname,
    o = (i) => r.split("/").filter(Boolean)[i] ?? "";
  if (n.startsWith("music.youtube.com")) return "unsupported_music";
  if (n === "youtu.be") return kr.test(o(0)) ? "video" : null;
  if (r.startsWith("/shorts/")) return kr.test(o(1)) ? "short" : null;
  if (r === "/watch") {
    const i = t.searchParams.get("v") ?? "";
    return kr.test(i) ? "video" : null;
  }
  if (r.startsWith("/live/") || r.startsWith("/embed/"))
    return kr.test(o(1)) ? "video" : null;
  if (r.startsWith("/playlist") && t.searchParams.get("list"))
    return "playlist";
  const a = o(0);
  return a.startsWith("@") || ["channel", "c", "user"].includes(a)
    ? "channel"
    : null;
}
const $y = /^[A-Za-z][A-Za-z0-9_]{4,31}$/,
  Uy = 2048,
  ta = "9007199254740991",
  Sd = /^[1-9][0-9]{0,18}$/,
  Fy = /^(?:https?:\/\/)?(?:t\.me|telegram\.me)(?=$|[/?#])/i,
  zy =
    /(?:^|[^A-Za-z0-9_@./-])((?:https?:\/\/)?(?:t\.me|telegram\.me)\/[^\s<>"']+)/gi,
  By = /^[\u0009-\u000D\u0020\uFEFF]+|[\u0009-\u000D\u0020\uFEFF]+$/g,
  Wy = new Set([
    "a",
    "addemoji",
    "addlist",
    "addstickers",
    "addstyle",
    "addtheme",
    "auction",
    "auth",
    "bg",
    "boost",
    "call",
    "confirmphone",
    "contact",
    "giftcode",
    "invoice",
    "iv",
    "joinchat",
    "k",
    "login",
    "m",
    "msg",
    "nft",
    "oauth",
    "proxy",
    "setlanguage",
    "share",
    "socks",
    "user",
    "web",
    "z",
  ]);
function Hy(e) {
  if (typeof e != "string" || e === "") return null;
  for (const t of e.matchAll(zy)) {
    const n = t[1].replace(/[\]),.!?;:，。！？；：】）]+$/, "");
    if (xe(n) === "telegram") return n;
  }
  return null;
}
function _d(e) {
  const t = qy(e);
  if (t.length === 0 || t.length > Uy || t.includes("\\")) return null;
  const n = Fy.exec(t);
  if (n === null) return null;
  const r = Vy(t.slice(n[0].length));
  if (r === null) return null;
  if (r[0] === "c")
    return r.length === 3 && Yy(r[1]) && Ya(r[2]) ? "message" : null;
  if (r.length < 1 || r.length > 2) return null;
  const o = r[0];
  return !$y.test(o) || Wy.has(o.toLowerCase())
    ? null
    : r.length === 1
      ? "source"
      : Ya(r[1])
        ? "message"
        : null;
}
function Ya(e) {
  return Sd.test(e)
    ? e.length < ta.length || (e.length === ta.length && e <= ta)
    : !1;
}
function Yy(e) {
  return Sd.test(e) && Ya(`100${e}`);
}
function Vy(e) {
  const t = e.split(/[?#]/, 1)[0];
  if (t === "") return [];
  if (!t.startsWith("/")) return null;
  const n = t.endsWith("/") ? t.slice(1, -1) : t.slice(1);
  if (n === "") return [];
  const r = n.split("/");
  return r.some((o) => o === "") ? null : r;
}
function qy(e) {
  return e.replace(By, "");
}
function Xy(e) {
  const t = e ?? {};
  let n = "";
  const r = t.avatar_thumb;
  if (r && typeof r == "object") {
    const o = r.url_list;
    Array.isArray(o) && typeof o[0] == "string" && (n = o[0]);
  }
  return (
    !n && typeof t.avatar_url == "string" && (n = t.avatar_url),
    {
      sec_uid: yo(t.sec_uid),
      uid: yo(t.uid || t.short_id),
      nickname: yo(t.nickname),
      avatar_url: n,
      unique_id: yo(t.unique_id),
    }
  );
}
function yo(e) {
  return e ? String(e) : "";
}
const Td = [
  { value: "original", label: "原画（尝试获取源版本）" },
  { value: "highest", label: "最高播放画质（默认）" },
  { value: "1440p", label: "1440p（2K）" },
  { value: "1080p", label: "1080p" },
  { value: "720p", label: "720p" },
  { value: "540p", label: "540p" },
  { value: "480p", label: "480p" },
  { value: "360p", label: "360p" },
  { value: "lowest", label: "最低画质（省流量）" },
];
function Cd(e) {
  if (!e || typeof e != "object") return {};
  const t = e,
    n = {},
    r = Td.find((o) => o.value === t.video_quality);
  r && (n.video_quality = r.value);
  for (const o of ["cover", "video", "music"])
    typeof t[o] == "boolean" && (n[o] = t[o]);
  return n;
}
const jd = "Telegram task routes are not available";
function Gy(e) {
  if (!ze(e) && e !== "x" && e !== "instagram") throw new Error(jd);
}
async function Jy(e) {
  e === "x"
    ? await window.api.x.assertAccess()
    : ze(e) && (await window.api.plugins.assertPlatformAccess(e));
}
function Ky(e) {
  if (!ze(e)) throw new Error(jd);
}
async function Va() {
  const e = await window.api.getSidecarInfo();
  return { baseUrl: `http://127.0.0.1:${e.port}`, bearer: e.bearer };
}
class Ke extends Error {
  constructor(n, r, o, a) {
    super(`${n} ${r} → ${o}: ${a}`);
    K(this, "status");
    K(this, "body");
    ((this.name = "SidecarHttpError"), (this.status = o), (this.body = a));
  }
}
async function N(e, t = {}) {
  const { baseUrl: n, bearer: r } = await Va(),
    { timeoutMs: o, headers: a, signal: i, ...l } = t;
  let c = null,
    u = null,
    f = !1,
    h = i ?? void 0;
  typeof o == "number" &&
    o > 0 &&
    ((c = new AbortController()),
    (u = setTimeout(() => {
      ((f = !0), c == null || c.abort());
    }, o)),
    i &&
      (i.aborted
        ? c.abort()
        : i.addEventListener("abort", () => (c == null ? void 0 : c.abort()), {
            once: !0,
          })),
    (h = c.signal));
  try {
    const m = await fetch(`${n}${e}`, {
      ...l,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${r}`,
        ...(a ?? {}),
      },
      signal: h,
    });
    if (!m.ok) {
      const g = await m.text();
      throw new Ke(l.method ?? "GET", e, m.status, g);
    }
    return await m.json();
  } catch (m) {
    throw f ? new Error("timeout") : m;
  } finally {
    u && clearTimeout(u);
  }
}
function oA(e, t = {}) {
  return N(e, t);
}
async function Qy() {
  var o;
  const e = (o = window.api) == null ? void 0 : o.fetchSelfProfile;
  if (typeof e != "function") return null;
  let t;
  try {
    t = await e();
  } catch (a) {
    throw new Error(
      `Douyin self lookup via browser session failed: ${a instanceof Error ? a.message : String(a)}`,
    );
  }
  if (!t)
    throw new Error("Douyin self lookup via browser session returned nothing");
  if ("error" in t)
    throw new Error(
      `Douyin self lookup via browser session failed: ${t.error}`,
    );
  const n = t.data;
  if (!n || n.status_code !== 0) return null;
  const r = Xy(n.user);
  return r.sec_uid ? r : null;
}
class Io extends Error {
  constructor(n, r, o) {
    super(n);
    K(this, "status");
    K(this, "code");
    ((this.name = "FollowingApiError"), (this.status = r), (this.code = o));
  }
}
function Ed(e) {
  if (e instanceof Io) return e;
  if (e instanceof Ke) {
    const { code: n, message: r } = Zy(e.body);
    return new Io(r ?? e.message, e.status, n);
  }
  const t = e instanceof Error ? e.message : String(e);
  return new Io(t, 0, null);
}
function Zy(e) {
  if (!e) return { code: null, message: null };
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return { code: null, message: e };
  }
  if (!t || typeof t != "object")
    return { code: null, message: typeof t == "string" ? t : null };
  const n = t,
    r = n.detail && typeof n.detail == "object" ? n.detail : n,
    o = typeof r.code == "string" ? r.code : null,
    a = typeof r.message == "string" ? r.message : null,
    i = typeof n.detail == "string" ? n.detail : null;
  return { code: o, message: a ?? i };
}
async function un(e, t = {}) {
  try {
    return await N(e, t);
  } catch (n) {
    throw Ed(n);
  }
}
const eb = 6e4,
  A = {
    health: async () => {
      const e = await window.api.getSidecarInfo(),
        t = await fetch(`http://127.0.0.1:${e.port}/api/v1/health`, {
          signal: AbortSignal.timeout(5e3),
        });
      if (!t.ok)
        throw new Ke("GET", "/api/v1/health", t.status, await t.text());
      return await t.json();
    },
    cookiesStatus: () => N("/api/v1/cookies/status"),
    self: async () => {
      const e = await Qy();
      return e || N("/api/v1/self");
    },
    submitDownload: async (e) => {
      const t = xe(e.url);
      return (
        t && Gy(t),
        t && (await Jy(t)),
        N("/api/v1/download", { method: "POST", body: JSON.stringify(e) })
      );
    },
    retryJob: async (e, t, n) => (
      Ky(n),
      await window.api.plugins.assertPlatformAccess(n),
      N(`/api/v1/jobs/${e}/retry`, {
        method: "POST",
        body: JSON.stringify({ aweme_ids: t }),
      })
    ),
    resolveUrl: (e) =>
      N("/api/v1/resolve", {
        method: "POST",
        body: JSON.stringify({ url: e }),
      }),
    youtubeScan: (e) =>
      N("/api/v1/youtube/scan", {
        method: "POST",
        body: JSON.stringify(e),
        timeoutMs: e.scan_all ? 3e5 : 6e4,
      }),
    instagramAuth: (e) =>
      N("/api/v1/instagram/auth", {
        method: "POST",
        body: JSON.stringify(e),
        timeoutMs: 9e4,
      }),
    instagramScan: (e, t) =>
      N("/api/v1/instagram/" + e, {
        method: "POST",
        body: JSON.stringify(t),
        timeoutMs: 9e4,
      }),
    instagramStatus: (e) =>
      N("/api/v1/instagram/status", {
        method: "POST",
        body: JSON.stringify(e),
        timeoutMs: 9e4,
      }),
    xValidateAuth: (e) =>
      N("/api/v1/x/auth/validate", {
        method: "POST",
        body: JSON.stringify(e),
        timeoutMs: 6e4,
      }),
    xScan: (e) =>
      N("/api/v1/x/scan", {
        method: "POST",
        body: JSON.stringify(e),
        timeoutMs: e.scan_all ? 3e5 : 6e4,
      }),
    scanDouyinUserMixes: (e) =>
      N("/api/v1/douyin/user-mixes/scan", {
        method: "POST",
        body: JSON.stringify(e),
        timeoutMs: 6e4,
      }),
    youtubeAuthStatus: () => N("/api/v1/youtube/auth/status"),
    youtubeAuthDiscover: () =>
      N("/api/v1/youtube/auth/discover", {
        method: "POST",
        body: JSON.stringify({}),
        timeoutMs: 6e4,
      }),
    youtubeAuthVerify: () =>
      N("/api/v1/youtube/auth/verify", {
        method: "POST",
        body: JSON.stringify({}),
        timeoutMs: 6e4,
      }),
    youtubeAuthClear: () => N("/api/v1/youtube/auth", { method: "DELETE" }),
    previewUrl: (e, t = {}) =>
      N(`/api/v1/preview?url=${encodeURIComponent(e)}`, {
        signal: t.signal,
        timeoutMs: 1e4,
      }),
    rerunJob: async (e, t, n = {}) => {
      ze(t)
        ? await window.api.plugins.assertPlatformAccess(t)
        : t === "x" && (await window.api.x.assertAccess());
      const r = n.replace ? "?replace=true" : "";
      return N(`/api/v1/jobs/${encodeURIComponent(e)}/rerun${r}`, {
        method: "POST",
        timeoutMs: 15e3,
      });
    },
    getJob: (e, t) => N(`/api/v1/jobs/${e}`, t),
    jobs: () => N("/api/v1/jobs"),
    stopJob: (e) => N(`/api/v1/jobs/${e}/stop`, { method: "POST" }),
    cancelJob: (e) =>
      N(`/api/v1/jobs/${e}/cancel`, { method: "POST", timeoutMs: 1e4 }),
    getSettings: () => N("/api/v1/settings"),
    patchSettings: (e) =>
      N("/api/v1/settings", { method: "POST", body: JSON.stringify(e) }),
    testTranscriptConnectivity: (e = {}) =>
      N("/api/v1/transcript/test-connectivity", {
        method: "POST",
        body: JSON.stringify({}),
        signal: e.signal,
        timeoutMs: e.timeoutMs ?? 35e3,
      }),
    getTranscriptDiagnostic: () => N("/api/v1/transcript/diagnostic"),
    history: (e) => {
      const t = new URLSearchParams();
      for (const [r, o] of Object.entries(e))
        o !== void 0 && o !== "" && t.set(r, String(o));
      const n = t.toString();
      return N(`/api/v1/history${n ? `?${n}` : ""}`);
    },
    historyRecent: (e) => {
      const t = new URLSearchParams();
      (e.platform && t.set("platform", e.platform),
        e.limit !== void 0 && t.set("limit", String(e.limit)));
      const n = t.toString();
      return N(`/api/v1/history/recent${n ? `?${n}` : ""}`);
    },
    historyDelete: (e) =>
      N("/api/v1/history/delete", {
        method: "POST",
        body: JSON.stringify({ aweme_ids: e }),
      }),
    historyReset: () => N("/api/v1/history/reset", { method: "POST" }),
    settingsReset: () => N("/api/v1/settings/reset", { method: "POST" }),
    getTopAuthors: (e, t, n) =>
      N(
        `/api/v1/history/top-authors?days=${e}&limit=${t}` +
          (n ? `&platform=${n}` : ""),
        { method: "GET", timeoutMs: 1e4 },
      ),
    testNotification: (e, t) =>
      N("/api/v1/notifications/test", {
        method: "POST",
        body: JSON.stringify({ type: e, config: t }),
        timeoutMs: 15e3,
      }),
    testProxy: (e) =>
      N("/api/v1/network/test-proxy", {
        method: "POST",
        body: JSON.stringify({ proxy: e }),
        timeoutMs: 15e3,
      }),
    jobsQuery: async (e, t) => {
      const n = new URLSearchParams();
      (e.page && n.set("page", String(e.page)),
        e.size && n.set("size", String(e.size)),
        e.status && e.status !== "all" && n.set("status", e.status),
        e.q && n.set("q", e.q),
        e.platform && n.set("platform", e.platform));
      const r = n.toString(),
        o = `/api/v1/jobs${r ? `?${r}` : ""}`,
        a = await N(o, {
          method: "GET",
          timeoutMs: 15e3,
          signal: t == null ? void 0 : t.signal,
        });
      if (Array.isArray(a))
        return { total: a.length, page: 1, size: a.length, items: a };
      const i = a ?? {};
      if (Array.isArray(i.items))
        return {
          total: typeof i.total == "number" ? i.total : i.items.length,
          page: typeof i.page == "number" ? i.page : 1,
          size: typeof i.size == "number" ? i.size : i.items.length,
          items: i.items,
        };
      const l = Array.isArray(i.jobs) ? i.jobs : [];
      return { total: l.length, page: 1, size: l.length, items: l };
    },
    jobsActivity: (e) => N("/api/v1/jobs/activity", { ...e, timeoutMs: 1e4 }),
    jobsSummary: (e, t) => {
      const n = new URLSearchParams();
      return (
        e.platform && n.set("platform", e.platform),
        n.set("today_start", String(e.todayStart)),
        N(`/api/v1/jobs/summary?${n.toString()}`, {
          method: "GET",
          timeoutMs: 1e4,
          signal: t == null ? void 0 : t.signal,
        })
      );
    },
    deleteJob: (e, t = !1) =>
      N(
        `/api/v1/jobs/${encodeURIComponent(e)}` +
          (t ? "?discard_resumable=true" : ""),
        { method: "DELETE", timeoutMs: 15e3 },
      ),
    deleteJobsBatch: (e, t = !1) =>
      N("/api/v1/jobs/delete-batch", {
        method: "POST",
        body: JSON.stringify({
          job_ids: e,
          ...(t ? { discard_resumable: !0 } : {}),
        }),
        timeoutMs: 3e4,
      }),
    jobsReset: () =>
      N("/api/v1/jobs/reset", { method: "POST", timeoutMs: 3e4 }),
    capabilities: (e) =>
      N("/api/v1/capabilities", {
        method: "GET",
        timeoutMs: 1e4,
        signal: e == null ? void 0 : e.signal,
      }),
    jobFailureCounts: (e, t) => {
      const n = encodeURIComponent(e.join(","));
      return N(`/api/v1/jobs/failure-counts?job_ids=${n}`, {
        method: "GET",
        timeoutMs: 1e4,
        signal: t == null ? void 0 : t.signal,
      });
    },
    following: {
      list: (e) => {
        const t = new URLSearchParams();
        e != null &&
          e.include_unfollowed &&
          t.set("include_unfollowed", "true");
        const n = t.toString(),
          r = `/api/v1/following${n ? `?${n}` : ""}`;
        return un(r, {
          method: "GET",
          timeoutMs: 15e3,
          signal: e == null ? void 0 : e.signal,
        });
      },
      sync: (e) =>
        un("/api/v1/following/sync", {
          method: "POST",
          timeoutMs: 15e3,
          signal: e == null ? void 0 : e.signal,
        }),
      syncStatus: (e) =>
        un("/api/v1/following/sync/status", {
          method: "GET",
          timeoutMs: 1e4,
          signal: e == null ? void 0 : e.signal,
        }),
      updateNote: (e, t) =>
        un(`/api/v1/following/${encodeURIComponent(e)}/note`, {
          method: "PATCH",
          body: JSON.stringify({ note: t }),
          timeoutMs: 15e3,
        }),
      deleteEntry: (e) =>
        un(`/api/v1/following/${encodeURIComponent(e)}`, {
          method: "DELETE",
          timeoutMs: 15e3,
        }),
      clearCache: (e) =>
        un("/api/v1/following/clear-cache", {
          method: "POST",
          body: JSON.stringify({ keep_notes: e.keep_notes ?? !1 }),
          timeoutMs: 15e3,
        }),
      exportNotes: () =>
        un("/api/v1/following/export-notes", {
          method: "GET",
          timeoutMs: 15e3,
        }),
    },
    subscriptions: {
      recentSaved: () => N("/api/v1/subscriptions/recent-saved"),
      profile: (e, t) =>
        N(`/api/v1/subscriptions/${encodeURIComponent(e)}/profile`, {
          method: "GET",
          timeoutMs: 3e4,
          signal: t,
        }),
      list: (e) =>
        N("/api/v1/subscriptions", {
          method: "GET",
          timeoutMs: 15e3,
          signal: e == null ? void 0 : e.signal,
        }),
      scheduler: (e) =>
        N("/api/v1/subscriptions/scheduler", {
          method: "GET",
          timeoutMs: 1e4,
          signal: e == null ? void 0 : e.signal,
        }),
      add: (e, t) =>
        N("/api/v1/subscriptions", {
          method: "POST",
          body: JSON.stringify({ url: e, mode: t }),
          timeoutMs: 15e3,
        }),
      update: (e, t) =>
        N(`/api/v1/subscriptions/${encodeURIComponent(e)}`, {
          method: "PATCH",
          body: JSON.stringify(t),
          timeoutMs: 15e3,
        }),
      remove: (e) =>
        N(`/api/v1/subscriptions/${encodeURIComponent(e)}`, {
          method: "DELETE",
          timeoutMs: 15e3,
        }),
      check: (e) =>
        N("/api/v1/subscriptions/check", {
          method: "POST",
          body: JSON.stringify({
            force: (e == null ? void 0 : e.force) ?? !1,
            ...(e != null && e.sec_uid ? { sec_uid: e.sec_uid } : {}),
          }),
          timeoutMs: 15e3,
          signal: e == null ? void 0 : e.signal,
        }),
      confirmBacklog: (e, t) =>
        N(`/api/v1/subscriptions/${encodeURIComponent(e)}/confirm-backlog`, {
          method: "POST",
          body: JSON.stringify({ choice: t }),
          timeoutMs: 15e3,
        }),
    },
    myContent: {
      listCollects: (e, t) => {
        const n = e ? `?folder_id=${encodeURIComponent(e)}` : "";
        return N(`/api/v1/my-content/collects${n}`, {
          method: "GET",
          timeoutMs: 15e3,
          signal: t == null ? void 0 : t.signal,
        });
      },
      syncCollects: (e, t) => {
        const n = e ? `?folder_id=${encodeURIComponent(e)}` : "";
        return N(`/api/v1/my-content/collects/sync${n}`, {
          method: "POST",
          timeoutMs: 15e3,
          signal: t == null ? void 0 : t.signal,
        });
      },
      collectsSyncStatus: (e) =>
        N("/api/v1/my-content/collects/sync/status", {
          method: "GET",
          timeoutMs: 1e4,
          signal: e == null ? void 0 : e.signal,
        }),
      clearCollectsCache: () =>
        N("/api/v1/my-content/collects/clear-cache", {
          method: "POST",
          timeoutMs: 15e3,
        }),
      listCollectmixes: (e) =>
        N("/api/v1/my-content/collectmixes", {
          method: "GET",
          timeoutMs: 15e3,
          signal: e == null ? void 0 : e.signal,
        }),
      listCollectmixAwemes: (e, t) =>
        N(`/api/v1/my-content/collectmixes/${encodeURIComponent(e)}`, {
          method: "GET",
          timeoutMs: eb,
          signal: t == null ? void 0 : t.signal,
        }),
      syncCollectmixes: (e) =>
        N("/api/v1/my-content/collectmixes/sync", {
          method: "POST",
          timeoutMs: 15e3,
          signal: e == null ? void 0 : e.signal,
        }),
      collectmixesSyncStatus: (e) =>
        N("/api/v1/my-content/collectmixes/sync/status", {
          method: "GET",
          timeoutMs: 1e4,
          signal: e == null ? void 0 : e.signal,
        }),
      clearCollectmixesCache: () =>
        N("/api/v1/my-content/collectmixes/clear-cache", {
          method: "POST",
          timeoutMs: 15e3,
        }),
      listLikes: (e) =>
        N("/api/v1/my-content/likes", {
          method: "GET",
          timeoutMs: 15e3,
          signal: e == null ? void 0 : e.signal,
        }),
      syncLikes: (e) =>
        N("/api/v1/my-content/likes/sync", {
          method: "POST",
          timeoutMs: 15e3,
          signal: e == null ? void 0 : e.signal,
        }),
      likesSyncStatus: (e) =>
        N("/api/v1/my-content/likes/sync/status", {
          method: "GET",
          timeoutMs: 1e4,
          signal: e == null ? void 0 : e.signal,
        }),
      clearLikesCache: () =>
        N("/api/v1/my-content/likes/clear-cache", {
          method: "POST",
          timeoutMs: 15e3,
        }),
    },
  };
function tb(e) {
  return e === "free" || e === "pro" ? e : null;
}
function or(e) {
  return true;
}
function Nd(e) {
  var t;
  return (
    ((t = e.status) == null ? void 0 : t.kind) === "active" &&
    e.accessLevel === "free"
  );
}
const rc = {
  "zh-CN": {
    label: "内测服务未运行",
    body: "授权有效，但内测服务没有运行，当前按标准版工作。",
  },
  "en-US": {
    label: "Beta service not running",
    body: "Your license is valid, but the beta service is not running; 视频下载工具 is working as Standard.",
  },
};
let oc = 0,
  qa = 0;
async function nb() {
  try {
    return tb((await A.capabilities()).access_level);
  } catch {
    return;
  }
}
function Rr(e, t, n, r = {}) {
  var a;
  const o =
    n.kind === "active" &&
    ((a = t().status) == null ? void 0 : a.kind) !== "active";
  e(
    o
      ? { ...r, status: n, accessLevel: null, activationModalOpen: !1 }
      : { ...r, status: n },
  );
}
function rb(e, t) {
  var r, o, a, i, l;
  const n = [
    window.api.license.onStatus((c) => {
      (Rr(e, t, c), t().syncAccessLevel());
    }),
    (o = (r = window.api.license).onServerNotice) == null
      ? void 0
      : o.call(r, (c) => {
          ((qa += 1), e({ serverNotice: c }));
        }),
    (i = (a = window.api).onSidecarChanged) == null
      ? void 0
      : i.call(a, () => void t().syncAccessLevel()),
    (l = window.api.runtime) == null
      ? void 0
      : l.onProUnavailable(() => void t().syncAccessLevel()),
  ];
  return () => n.forEach((c) => (c == null ? void 0 : c()));
}
function ob(e, t) {
  return {
    async activate(n) {
      e({ loading: !0, error: null });
      const r = await window.api.license.activate(n);
      return (
        r.ok
          ? Rr(e, t, r.state, { loading: !1, activationModalOpen: !1 })
          : e({ loading: !1, error: r.message }),
        r
      );
    },
    async deactivate(n) {
      (e({ loading: !0 }),
        await window.api.license.deactivate(n),
        Rr(e, t, { kind: "unactivated" }, { loading: !1 }));
    },
    listDevices: (n) => window.api.license.listDevices(n),
    async refresh(n) {
      e({ loading: !0, error: null });
      try {
        const r = await (n === "background"
          ? window.api.license.refresh(n)
          : window.api.license.refresh());
        return (Rr(e, t, r, { loading: !1, error: null }), r);
      } catch (r) {
        throw (
          e({ loading: !1, error: r instanceof Error ? r.message : String(r) }),
          r
        );
      }
    },
    async retryStorage() {
      const n = await window.api.license.retryStorage();
      return (Rr(e, t, n), n);
    },
  };
}
const ne = Me((e, t) => ({
    status: null,
    accessLevel: null,
    serverNotice: null,
    loading: !0,
    error: null,
    activationModalOpen: !1,
    openActivation: () => e({ activationModalOpen: !0 }),
    closeActivation: () => e({ activationModalOpen: !1 }),
    init() {
      return (
        window.api.license
          .getStatus()
          .then((n) => e({ status: n, loading: !1 }))
          .catch(() => e({ loading: !1 })),
        t().syncAccessLevel(),
        t().syncServerNotice(),
        rb(e, t)
      );
    },
    async syncAccessLevel() {
      const n = ++oc,
        r = await nb();
      n === oc && r !== void 0 && e({ accessLevel: r });
    },
    async syncServerNotice() {
      if (!window.api.license.getServerNotice) return;
      const n = ++qa;
      try {
        const r = await window.api.license.getServerNotice();
        n === qa && e({ serverNotice: r });
      } catch {}
    },
    ...ob(e, t),
  })),
  sb = {};
function sr(e, t) {
  let n;
  try {
    n = e();
  } catch {
    return;
  }
  return {
    getItem: (o) => {
      var a;
      const i = (c) => (c === null ? null : JSON.parse(c, void 0)),
        l = (a = n.getItem(o)) != null ? a : null;
      return l instanceof Promise ? l.then(i) : i(l);
    },
    setItem: (o, a) => n.setItem(o, JSON.stringify(a, void 0)),
    removeItem: (o) => n.removeItem(o),
  };
}
const Vr = (e) => (t) => {
    try {
      const n = e(t);
      return n instanceof Promise
        ? n
        : {
            then(r) {
              return Vr(r)(n);
            },
            catch(r) {
              return this;
            },
          };
    } catch (n) {
      return {
        then(r) {
          return this;
        },
        catch(r) {
          return Vr(r)(n);
        },
      };
    }
  },
  ab = (e, t) => (n, r, o) => {
    let a = {
        getStorage: () => localStorage,
        serialize: JSON.stringify,
        deserialize: JSON.parse,
        partialize: (y) => y,
        version: 0,
        merge: (y, x) => ({ ...x, ...y }),
        ...t,
      },
      i = !1;
    const l = new Set(),
      c = new Set();
    let u;
    try {
      u = a.getStorage();
    } catch {}
    if (!u)
      return e(
        (...y) => {
          (console.warn(
            `[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`,
          ),
            n(...y));
        },
        r,
        o,
      );
    const f = Vr(a.serialize),
      h = () => {
        const y = a.partialize({ ...r() });
        let x;
        const w = f({ state: y, version: a.version })
          .then((k) => u.setItem(a.name, k))
          .catch((k) => {
            x = k;
          });
        if (x) throw x;
        return w;
      },
      m = o.setState;
    o.setState = (y, x) => {
      (m(y, x), h());
    };
    const g = e(
      (...y) => {
        (n(...y), h());
      },
      r,
      o,
    );
    let b;
    const p = () => {
      var y;
      if (!u) return;
      ((i = !1), l.forEach((w) => w(r())));
      const x =
        ((y = a.onRehydrateStorage) == null ? void 0 : y.call(a, r())) ||
        void 0;
      return Vr(u.getItem.bind(u))(a.name)
        .then((w) => {
          if (w) return a.deserialize(w);
        })
        .then((w) => {
          if (w)
            if (typeof w.version == "number" && w.version !== a.version) {
              if (a.migrate) return a.migrate(w.state, w.version);
              console.error(
                "State loaded from storage couldn't be migrated since no migrate function was provided",
              );
            } else return w.state;
        })
        .then((w) => {
          var k;
          return ((b = a.merge(w, (k = r()) != null ? k : g)), n(b, !0), h());
        })
        .then(() => {
          (x == null || x(b, void 0), (i = !0), c.forEach((w) => w(b)));
        })
        .catch((w) => {
          x == null || x(void 0, w);
        });
    };
    return (
      (o.persist = {
        setOptions: (y) => {
          ((a = { ...a, ...y }), y.getStorage && (u = y.getStorage()));
        },
        clearStorage: () => {
          u == null || u.removeItem(a.name);
        },
        getOptions: () => a,
        rehydrate: () => p(),
        hasHydrated: () => i,
        onHydrate: (y) => (
          l.add(y),
          () => {
            l.delete(y);
          }
        ),
        onFinishHydration: (y) => (
          c.add(y),
          () => {
            c.delete(y);
          }
        ),
      }),
      p(),
      b || g
    );
  },
  ib = (e, t) => (n, r, o) => {
    let a = {
        storage: sr(() => localStorage),
        partialize: (p) => p,
        version: 0,
        merge: (p, y) => ({ ...y, ...p }),
        ...t,
      },
      i = !1;
    const l = new Set(),
      c = new Set();
    let u = a.storage;
    if (!u)
      return e(
        (...p) => {
          (console.warn(
            `[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`,
          ),
            n(...p));
        },
        r,
        o,
      );
    const f = () => {
        const p = a.partialize({ ...r() });
        return u.setItem(a.name, { state: p, version: a.version });
      },
      h = o.setState;
    o.setState = (p, y) => {
      (h(p, y), f());
    };
    const m = e(
      (...p) => {
        (n(...p), f());
      },
      r,
      o,
    );
    o.getInitialState = () => m;
    let g;
    const b = () => {
      var p, y;
      if (!u) return;
      ((i = !1),
        l.forEach((w) => {
          var k;
          return w((k = r()) != null ? k : m);
        }));
      const x =
        ((y = a.onRehydrateStorage) == null
          ? void 0
          : y.call(a, (p = r()) != null ? p : m)) || void 0;
      return Vr(u.getItem.bind(u))(a.name)
        .then((w) => {
          if (w)
            if (typeof w.version == "number" && w.version !== a.version) {
              if (a.migrate) return [!0, a.migrate(w.state, w.version)];
              console.error(
                "State loaded from storage couldn't be migrated since no migrate function was provided",
              );
            } else return [!1, w.state];
          return [!1, void 0];
        })
        .then((w) => {
          var k;
          const [v, T] = w;
          if (((g = a.merge(T, (k = r()) != null ? k : m)), n(g, !0), v))
            return f();
        })
        .then(() => {
          (x == null || x(g, void 0),
            (g = r()),
            (i = !0),
            c.forEach((w) => w(g)));
        })
        .catch((w) => {
          x == null || x(void 0, w);
        });
    };
    return (
      (o.persist = {
        setOptions: (p) => {
          ((a = { ...a, ...p }), p.storage && (u = p.storage));
        },
        clearStorage: () => {
          u == null || u.removeItem(a.name);
        },
        getOptions: () => a,
        rehydrate: () => b(),
        hasHydrated: () => i,
        onHydrate: (p) => (
          l.add(p),
          () => {
            l.delete(p);
          }
        ),
        onFinishHydration: (p) => (
          c.add(p),
          () => {
            c.delete(p);
          }
        ),
      }),
      a.skipHydration || b(),
      g || m
    );
  },
  lb = (e, t) =>
    "getStorage" in t || "serialize" in t || "deserialize" in t
      ? ((sb ? "production" : void 0) !== "production" &&
          console.warn(
            "[DEPRECATED] `getStorage`, `serialize` and `deserialize` options are deprecated. Use `storage` option instead.",
          ),
        ab(e, t))
      : ib(e, t),
  eo = lb,
  sc = {
    post: {
      label: "Posts",
      desc: "Videos and photo posts published by the creator",
    },
    like: {
      label: "Likes",
      desc: "If the creator made their Likes list public",
    },
    mix: {
      label: "Collections",
      desc: "Collections the creator made (expanded into all posts)",
    },
    music: { label: "Sounds", desc: "Original sounds the creator has used" },
  };
function na(e, t) {
  return {
    label: t(e.label, sc[e.key].label),
    desc: t(e.desc, sc[e.key].desc),
  };
}
const qr = [
    { key: "post", label: "作品", desc: "用户发布的视频/图文", accent: "cyan" },
    {
      key: "like",
      label: "喜欢",
      desc: "如对方公开了“喜欢”列表",
      accent: "magenta",
    },
    {
      key: "mix",
      label: "合集",
      desc: "用户创建的合集(会展开成全部作品)",
      accent: "amber",
    },
    { key: "music", label: "音乐", desc: "用户使用过的原声", accent: "violet" },
  ],
  cb = { post: "", like: "", mix: "", music: "" };
function ub(e, t) {
  const n = t === !0;
  return e === null
    ? ["post", "mix", "music"]
    : e === "video" || e === "gallery" || e === "live_replay"
      ? []
      : e === "user"
        ? n
          ? ["post", "mix", "music"]
          : ["post", "like", "mix", "music"]
        : e === "collection" || e === "music" || e === "live"
          ? []
          : [];
}
const db = 0,
  fb = 50,
  Do = 5;
function Xa(e) {
  let t;
  if (typeof e == "number") t = e;
  else if (typeof e == "string" && e.trim() !== "") t = Number(e);
  else return Do;
  return !Number.isInteger(t) || t < db || t > fb ? Do : t;
}
const hb = new Set([
    "douyin",
    "tiktok",
    "youtube",
    "telegram",
    "x",
    "instagram",
  ]),
  mb = new Set(["zh-CN", "en-US"]),
  Pd = "douyin.ui.loggedIn.v1";
function pb() {
  try {
    return localStorage.getItem(Pd) === "1";
  } catch {
    return !1;
  }
}
function gb(e) {
  try {
    localStorage.setItem(Pd, e ? "1" : "0");
  } catch {}
}
const yb = { author: "", title: "", awemeType: "", dateFrom: "", dateTo: "" },
  bb = { running: !0, recent: !1, historic: !1 },
  xb = {
    comments: !1,
    live: !1,
    transcript: !1,
    notifications: !1,
    namingHelp: !1,
  },
  vb = {
    currentPlatform: "douyin",
    uiLanguage: "zh-CN",
    activeJobId: null,
    activeJobSummary: null,
    downloadConsentAccepted: !1,
    selfSecUid: null,
    selfProfile: null,
    douyinAuthStatus: "checking",
    homeUrl: "",
    homeJobId: null,
    homeOriginalBody: null,
    homeSelectedModes: ["post"],
    homeMediaTypes: ["video", "gallery"],
    homeLimits: { ...cb },
    homeStartTime: "",
    homeEndTime: "",
    homeIncrement: !0,
    homeResolvedKind: null,
    homeResolvedUrlType: null,
    tasksBucketExpanded: { ...bb },
    historyPage: 1,
    historyFilters: { ...yb },
    historySelectedIds: [],
    cachedSettings: null,
    settingsDirty: !1,
    settingsConcurrencyMode: null,
    settingsCustomThread: "",
    batchAutoPauseThreshold: Do,
    settingsExpanded: { ...xb },
    homeJobEvents: [],
  },
  Ga = "douyin.ui.pendingMyContentToast",
  ac = "douyin.ui.myContentMigrationToastShown.v1",
  wb = new Set(["post", "like", "mix", "music"]);
function ic(e) {
  if (!e || typeof e != "object") return;
  let t = !1;
  const n = e.homeSelectedModes;
  if (Array.isArray(n)) {
    const i = [],
      l = new Set();
    for (const h of n)
      typeof h == "string" && wb.has(h) && !l.has(h) && (i.push(h), l.add(h));
    const c = i.length > 0 ? i : ["post"],
      u = n.length !== c.length,
      f = i.length === 0 && n.length > 0;
    ((u || f) && (t = !0), (e.homeSelectedModes = c));
  }
  const r = e.homeLimits;
  if (r && typeof r == "object") {
    const i = r;
    ("collect" in i && (delete i.collect, (t = !0)),
      "collectmix" in i && (delete i.collectmix, (t = !0)));
  }
  const o = e.currentPlatform;
  o !== void 0 && !hb.has(o) && (e.currentPlatform = "douyin");
  const a = e.uiLanguage;
  if ((a !== void 0 && !mb.has(a) && (e.uiLanguage = "zh-CN"), t))
    try {
      localStorage.setItem(Ga, "1");
    } catch {}
}
const _ = Me()(
    eo(
      (e) => ({
        loggedIn: pb(),
        setLoggedIn: (t) => {
          (gb(t),
            e(
              t
                ? { loggedIn: !0, douyinAuthStatus: "logged-in" }
                : { loggedIn: !1, douyinAuthStatus: "logged-out" },
            ));
        },
        setDouyinAuthStatus: (t) => e({ douyinAuthStatus: t }),
        uiTheme: Ap(),
        setUiTheme: (t) => {
          (Rp(t), e({ uiTheme: t }));
        },
        ...vb,
        setCurrentPlatform: (t) => e({ currentPlatform: t }),
        setUiLanguage: (t) => e({ uiLanguage: t }),
        setActiveJobId: (t) => e({ activeJobId: t }),
        setActiveJobSummary: (t) => e({ activeJobSummary: t }),
        setDownloadConsentAccepted: (t) => e({ downloadConsentAccepted: t }),
        setSelfSecUid: (t) => e({ selfSecUid: t }),
        setSelfProfile: (t) => e({ selfProfile: t }),
        setHomeUrl: (t) => e({ homeUrl: t }),
        clearHomeInput: () =>
          e({ homeUrl: "", homeResolvedKind: null, homeResolvedUrlType: null }),
        setHomeJobId: (t) => e({ homeJobId: t }),
        setHomeOriginalBody: (t) => e({ homeOriginalBody: t }),
        setHomeSelectedModes: (t) => e({ homeSelectedModes: t }),
        setHomeMediaTypes: (t) => e({ homeMediaTypes: t }),
        setHomeLimits: (t) => e({ homeLimits: t }),
        setHomeStartTime: (t) => e({ homeStartTime: t }),
        setHomeEndTime: (t) => e({ homeEndTime: t }),
        setHomeIncrement: (t) => e({ homeIncrement: t }),
        setHomeResolvedKind: (t) => e({ homeResolvedKind: t }),
        setHomeResolvedUrlType: (t) => e({ homeResolvedUrlType: t }),
        setTasksBucketExpanded: (t) => e({ tasksBucketExpanded: t }),
        setHistoryPage: (t) => e({ historyPage: t }),
        setHistoryFilters: (t) =>
          e((n) => ({ historyFilters: { ...n.historyFilters, ...t } })),
        setHistorySelectedIds: (t) => e({ historySelectedIds: t }),
        clearHistorySelectedIds: () => e({ historySelectedIds: [] }),
        setCachedSettings: (t) => e({ cachedSettings: t }),
        setSettingsDirty: (t) => e({ settingsDirty: t }),
        setSettingsConcurrencyMode: (t) => e({ settingsConcurrencyMode: t }),
        setSettingsCustomThread: (t) => e({ settingsCustomThread: t }),
        setBatchAutoPauseThreshold: (t) =>
          e({ batchAutoPauseThreshold: Xa(t) }),
        setSettingsExpandedKey: (t, n) =>
          e((r) => ({ settingsExpanded: { ...r.settingsExpanded, [t]: n } })),
        appendHomeJobEvent: (t) =>
          e((n) => ({ homeJobEvents: [...n.homeJobEvents.slice(-249), t] })),
        setHomeJobEvents: (t) => e({ homeJobEvents: t }),
        clearHomeJobEvents: () => e({ homeJobEvents: [] }),
      }),
      {
        name: "douyin.ui.appStore.v1",
        storage: sr(() => localStorage),
        version: 2,
        partialize: (e) => ({
          currentPlatform: e.currentPlatform,
          uiLanguage: e.uiLanguage,
          homeUrl: e.homeUrl,
          homeSelectedModes: e.homeSelectedModes,
          homeMediaTypes: e.homeMediaTypes,
          homeLimits: e.homeLimits,
          homeStartTime: e.homeStartTime,
          homeEndTime: e.homeEndTime,
          homeIncrement: e.homeIncrement,
          homeResolvedKind: e.homeResolvedKind,
          homeResolvedUrlType: e.homeResolvedUrlType,
          tasksBucketExpanded: e.tasksBucketExpanded,
          historyFilters: e.historyFilters,
          historyPage: e.historyPage,
          settingsExpanded: e.settingsExpanded,
          settingsConcurrencyMode: e.settingsConcurrencyMode,
          settingsCustomThread: e.settingsCustomThread,
          batchAutoPauseThreshold: e.batchAutoPauseThreshold,
        }),
        migrate: (e) => {
          const t = e ?? {};
          return (ic(t), t);
        },
        onRehydrateStorage: () => (e) => {
          e &&
            (ic(e),
            (e.batchAutoPauseThreshold = Xa(e.batchAutoPauseThreshold)));
        },
      },
    ),
  ),
  kb = 3e3,
  Rd = new Set(),
  Ar = new Set();
let Or = Rd,
  lc,
  yt;
function cc() {
  var n;
  if (document.hidden || yt) return;
  const e = new AbortController(),
    t = (n = A.jobsActivity) == null ? void 0 : n.call(A, { signal: e.signal });
  t &&
    ((yt = e),
    t
      .then(({ platforms: r }) => {
        if (yt !== e) return;
        const o = new Set(r);
        (o.size === Or.size && r.every((a) => Or.has(a))) ||
          ((Or = o), Ar.forEach((a) => a()));
      })
      .catch(() => {})
      .finally(() => {
        yt === e && (yt = void 0);
      }));
}
function Sb(e) {
  return (
    Ar.add(e),
    Ar.size === 1 && (cc(), (lc = setInterval(cc, kb))),
    () => {
      (Ar.delete(e),
        !Ar.size &&
          (clearInterval(lc),
          yt == null || yt.abort(),
          (yt = void 0),
          (Or = Rd)));
    }
  );
}
function Ad() {
  return d.useSyncExternalStore(Sb, () => Or);
}
function Ld() {
  const e = ne(or),
    t = Ad(),
    n = _((r) => {
      var o;
      return r.activeJobId
        ? (o = r.activeJobSummary) == null
          ? void 0
          : o.platform
        : null;
    });
  return e ? null : (t.values().next().value ?? n ?? null);
}
const _b = {
    全部: "All",
    已结束: "Ended",
    处理中: "In progress",
    取消中: "Cancelling",
    同步上限: " sync limit",
    "请输入 0 到": "Enter an integer from 0 to ",
    的整数: "",
    清除: "Clear ",
    缓存: " cache",
    分钟: "minutes",
    条: "items",
    天: "days",
    部分完成: "Partially complete",
    已完成: "Complete",
    无文件: "No files",
    已中断: "Interrupted",
    失败: "Failed",
    排队中: "Queued",
    等待恢复: "Waiting to resume",
    已取消: "Cancelled",
    在文件夹中显示: "Reveal in folder",
    文件: "File",
    抖音: "Douyin",
    今天: "Today",
    已保存作品: "Works saved",
    进行中: "In progress",
    需处理: "Needs attention",
    任务: "Tasks",
    任务中心: "Tasks",
    最近保存: "Recently saved",
    作品档案: "Saved works",
    打开保存目录: "Open save folder",
    "保存位置加载中…": "Loading save folder…",
    "提交链接后，任务会出现在这里。":
      "Tasks appear here after you submit a link.",
    "保存完成的作品会出现在这里。": "Saved works appear here.",
    "⌘ / Ctrl + Shift + V 带入剪贴板链接":
      "⌘ / Ctrl + Shift + V to paste a clipboard link",
    账号内容: "Account content",
    平台入口: "Platform shortcuts",
    关注: "Following",
    订阅: "Subscriptions",
    收藏与喜欢: "Saved & Liked",
    已保存来源: "Saved sources",
    账号设置: "Account settings",
    我的书签: "My bookmarks",
    任务默认值: "Task defaults",
    平台与插件: "Platforms & plugins",
    本次选项: "Task options",
    仅用于本次任务: "For this task only",
    画质: "Quality",
    本次画质: "Task quality",
    跟随全局: "Use defaults",
    最高画质: "Best quality",
    保存: "Save",
    不保存: "Do not save",
    视频: "Video",
    音乐: "Audio",
    封面: "Cover",
    "已运行的任务不受影响。": "Running tasks are unaffected.",
    完成: "Done",
    选择: "Select",
    勾选: "Select",
    "(无标题)": "(Untitled)",
    无标题: "Untitled",
    匿名作者: "Unknown creator",
    未知作者: "Unknown creator",
    文件已移动: "File moved",
    打开文件夹: "Open folder",
    重新提交任务: "Submit again",
    回到该任务: "Go to task",
    在浏览器中打开: "Open in browser",
    提交任务: "Submit task",
    抖音内容与缓存: "Douyin content & cache",
    收藏: "Saved",
    收藏的合集: "Saved collections",
    喜欢: "Likes",
    "只影响之后的同步。0 表示同步全部，收藏按每个收藏夹计算。":
      "Applies to future syncs. 0 means all; the saved limit applies per saved folder.",
    缓存保留: "Keep cache",
    永久: "Forever",
    "清除本地内容缓存？": "Clear local content cache?",
    "会清除该类内容的本地列表和选择。不会影响抖音侧的收藏、喜欢，也不删除已保存的文件。":
      "Clear this local list and its selection. Saved items and likes on Douyin, and files already saved, remain.",
    清除缓存: "Clear cache",
    取消: "Cancel",
    自动检查: "Automatic checks",
    启用自动检查: "Enable automatic checks",
    检查间隔: "Check interval",
    每位上限: "Per-creator limit",
    立即检查: "Check now",
    重试: "Retry",
    "自动检查需要内测版。订阅列表可以照常添加和整理。":
      "Automatic checks require Beta. You can still organize subscriptions.",
    "抖音登录已失效，自动检查已暂停。":
      "Douyin sign-in expired. Automatic checks are paused.",
    "保存失败，输入已保留。请重试。":
      "Save failed. Your edits are kept; retry to save.",
    最近自动保存: "Recently auto-saved",
    "读取失败，下次检查后会重试。":
      "Could not load. The next check will retry.",
    "自动检查保存的作品会出现在这里。":
      "Works saved by automatic checks appear here.",
    平台和插件管理: "Platform & plugin management",
    重新启用: "Enable again",
    打开插件目录: "Open plugin folder",
    停用插件: "Disable plugin",
    删除本地插件: "Remove local plugin",
    确认: "Confirm",
    "处理中…": "Working…",
    正常: "Normal",
    已暂停: "Paused",
    有积压: "Backlog",
    需登录: "Sign-in required",
    出错: "Error",
    登录抖音: "Sign in to Douyin",
    查看任务: "View tasks",
    "选择要追更的博主，开启自动检查后保存新增作品。":
      "Follow creators and save new works with automatic checks.",
    添加订阅: "Add subscription",
    "粘贴博主主页链接、短链接或分享文案":
      "Paste a creator profile link, short link, or shared text",
    "正在识别链接…": "Recognizing link…",
    "支持 v.douyin.com 短链，自动识别博主主页。仅追踪订阅后的新作品。":
      "Douyin short links are supported. Only works published after subscribing are tracked.",
    已添加订阅: "Subscription added",
    该博主已在订阅列表中: "Already subscribed to this creator",
    "请粘贴抖音博主主页链接或主页分享短链，作品链接不能订阅":
      "Paste a Douyin creator profile link. Individual works cannot be subscribed to.",
    "短链接解析失败，请检查网络后重试":
      "Could not resolve the short link. Check your connection and retry.",
    已取消订阅: "Unsubscribed",
    检查任务正在进行中: "A check is already running",
    "仍要立即检查吗？": "Check now anyway?",
    "当前处于限流退避中，强制检查可能延长封禁。仍要检查？":
      "Checks are backing off after a rate limit. Forcing a check may extend it. Continue?",
    仍要检查: "Check anyway",
    "暂无订阅，添加博主主页链接开始追更自动下载":
      "No subscriptions yet. Add a creator profile to start following new works.",
    "加载中…": "Loading…",
    全部订阅: "All subscriptions",
    检查需要内测版和有效的抖音登录:
      "Checking requires Beta and a valid Douyin sign-in",
    最近检查: "Last checked",
    尚未检查: "Never checked",
    订阅于: "Subscribed on",
    "正在获取博主资料…": "Loading creator profile…",
    暂未获取博主昵称: "Creator name unavailable",
    "已开始追踪，首次检查后这里会显示状态；历史作品请用主页下载":
      "Tracking has started. Status appears after the first check. Use the profile workbench for older works.",
    去处理: "Resolve",
    删除: "Delete",
    "如何处理积压作品？": "How should the backlog be handled?",
    "从现在开始（推荐）": "Start now (recommended)",
    全部补下: "Save the backlog",
    "从现在开始：跳过当前积压的作品，仅追更之后新发布的内容。":
      "Start now: skip the current backlog and follow only newly published works.",
    "全部补下：保留积压，按发布时间从旧到新逐步补齐后再追更最新内容，补齐期间可能耗时较长。":
      "Save the backlog: work from oldest to newest before following new works. This may take longer.",
    "取消订阅这位博主？": "Unsubscribe from this creator?",
    "删除后重新添加将从添加时刻重新开始,期间发布的作品不会自动补下;如只是暂时停用,请用暂停开关。已下载的文件不会被删除。":
      "Adding this creator again starts tracking from that time; works published in between are not saved automatically. Use the pause switch for a temporary break. Saved files remain.",
    确认删除: "Delete",
    博主主页: "Creator profile",
    账号标识: "Account ID",
    粉丝: "Followers",
    作品: "Works",
    去设置: "Settings",
    去登录: "Sign in",
    "升级/续费": "Upgrade or renew",
    "自动检查未开启，仅手动检查生效":
      "Automatic checks are off. Manual checks are available.",
    "Pro 已到期，自动下载已暂停": "Beta expired. Automatic saving is paused.",
    "登录已失效，自动下载已暂停":
      "Sign-in expired. Automatic saving is paused.",
    "磁盘空间不足，自动下载已暂停":
      "Disk space is low. Automatic saving is paused.",
  },
  Tb = {
    " · 仅显示前 200 个": " · Showing first 200",
    "Telegram 媒体": "Telegram media",
    "Telegram 限流等待": "Telegram rate-limited, waiting",
    "TikTok 增量处理": "TikTok incremental mode",
    "TikTok 数量上限": "TikTok item limit",
    "X 批量": "X batch",
    "YT 批量": "YT batch",
    "YT 视频": "YT video",
    "YouTube 批量": "YouTube batch",
    "https://t.me/channel 或 https://t.me/channel/123":
      "https://t.me/channel or https://t.me/channel/123",
    "https://www.douyin.com/video/... 或 https://v.douyin.com/...":
      "https://www.douyin.com/video/... or https://v.douyin.com/...",
    "https://www.tiktok.com/@user/video/... 或 @user/photo/...":
      "https://www.tiktok.com/@user/video/... or @user/photo/...",
    "https://www.youtube.com/@channel 或 /playlist?list=...":
      "https://www.youtube.com/@channel or /playlist?list=...",
    "https://x.com/user/status/... 或 https://x.com/user/media":
      "https://x.com/user/status/... or https://x.com/user/media",
    一次粘贴多个链接: "Paste many links at once",
    不支持的链接类型: "Unsupported link type",
    主页作品: "Creator posts",
    "事件流已由之前的页面消费；如需更多详情请重新运行任务。":
      "The event stream was already consumed by an earlier page. Run the task again for more detail.",
    "仅删除任务记录，不会删除已保存的视频文件":
      "Only the task record is deleted. Saved video files are kept.",
    仅处理图文: "Photo posts only",
    仅处理视频: "Videos only",
    仅导出失败链接: "Export failed links only",
    "仅影响作品、喜欢、合集中的作品；音乐模式不受此筛选影响。":
      "Applies to posts in Posts, Likes, and Collections. Sounds mode is not affected.",
    今年: "This year",
    今日保存作品: "Works saved today",
    今日失败: "Failed today",
    今日成功: "Succeeded today",
    "任务中断（后台服务重启），请重新提交":
      "Task interrupted (the background service restarted). Submit it again.",
    任务分页: "Task pages",
    任务失败: "Task failed",
    任务已结束: "The task has ended",
    "任务状态：": "Task status: ",
    任务进行中: "Task in progress",
    "任务进行中，请等待任务结束后再粘贴新链接":
      "Task in progress. Wait for it to finish before pasting a new link.",
    任务都在这里: "All your tasks are here",
    作品类型: "Post type",
    作者合集: "Creator collections",
    保存为文件: "Save as file",
    保存失败: "Save failed",
    "保存目录未设置，无法打开文件":
      "No save folder is set, so the file cannot be opened.",
    停止并保存: "Stop and save",
    全选: "Select all",
    全选当前列表: "Select all in list",
    全部取消: "Cancel all",
    "全部取消（无可取消的任务）": "Cancel all (no tasks to cancel)",
    全部完成: "All done",
    全部成功: "All succeeded",
    "公开的单个作品可直接提交，账号内容需先登录抖音。":
      "Public single posts can be submitted directly. Sign in to Douyin for account content.",
    "关闭后将重新下载并覆盖当前范围内的全部作品。":
      "When off, all works in this range are downloaded again and overwritten.",
    关闭摘要: "Close summary",
    "内测服务未运行，队列已暂停派发；在顶部横幅点「重试」恢复后再点「继续」。":
      "The Beta service is not running, so the queue is paused. Click Retry in the banner at the top, then Resume.",
    "内测权益已失效，队列已暂停派发。恢复权益后点下方「继续」。":
      "Beta access has expired, so the queue is paused. Restore access, then click Resume below.",
    再跑一次: "Run again",
    "准备中...": "Preparing...",
    切换平台: "Switch platform",
    删除已选: "Delete selected",
    删除此任务记录: "Delete this task record",
    "删除此任务记录（不影响已保存文件）":
      "Delete this task record (saved files are not affected)",
    刷新列表: "Refresh list",
    "前往「收藏与喜欢」": 'Go to "Saved & Liked"',
    前往登录: "Go to sign in",
    "勾选「合集」后按合集名称分文件夹；同时勾选「作品」时，作品目录只保存非合集作品，同一任务不重复下载。":
      'With "Collections" selected, posts are saved into folders named after each collection. If "Posts" is also selected, the posts folder keeps only non-collection posts, so nothing is downloaded twice in one task.',
    "包含可恢复批次；确认后将放弃恢复数据。":
      "Includes resumable batches. Confirming discards their resume data.",
    单个作品: "Single post",
    "单个文件下载失败会先按「失败重试次数」自动重试（默认 3 次），用尽才计为失败。":
      'A file that fails to download is retried automatically first, per "Retry count" (3 by default). It counts as failed only after retries run out.',
    单作品: "Single post",
    单视频: "Single video",
    "博主主页/合集包含多条作品。选择类型和数量后，任务将按该博主维度批量执行。":
      "Creator profiles and collections hold many posts. Choose the types and counts, and the task runs in bulk for that creator.",
    "原因未知——展开查看事件流":
      "Reason unknown. Expand to see the event stream.",
    "原来这条记录会被新任务替换，不再重复占一行；已保存的文件不受影响。":
      "The new task replaces this record, so it does not take a second row. Saved files are not affected.",
    原画: "Original quality",
    "去 Telegram 媒体库创建任务 →": "Create a task in the Telegram library →",
    "去 X 工作台创建任务 →": "Create a task in the X Workbench →",
    "去 YouTube 工作台创建任务 →": "Create a task in the YouTube Workbench →",
    "去 设置 · 网络 修改失败重试次数 →":
      "Change the retry count in Settings · Network →",
    "去 设置 · 网络 调整自动暂停次数 →":
      "Adjust the auto-pause count in Settings · Network →",
    "去首页粘贴一条 TikTok 链接试试 →": "Paste a TikTok link on Home →",
    "去首页粘贴一条抖音链接试试 →": "Paste a Douyin link on Home →",
    "取消中…": "Cancelling…",
    取消失败: "Cancel failed",
    "取消当前任务，已保存的文件将保留。":
      "Cancelling keeps files already saved.",
    "取消当前任务？": "Cancel the current task?",
    "取消所选的排队中 / 处理中任务；已保存的文件会保留":
      "Cancel the selected queued or running tasks. Saved files are kept.",
    取消此条: "Cancel this item",
    取消进行中: "Cancel running",
    取消选中: "Deselect",
    各模式数量上限: "Limit per mode",
    合集: "Collection",
    合集任务: "Collection task",
    同时处理视频和图文: "Process both videos and photo posts",
    "后台服务重启导致任务中断，任务记录已丢失，请重新提交":
      "The background service restarted and the task was interrupted. Its record was lost. Submit it again.",
    "后端响应较慢，仍在等待首条事件…":
      "The service is slow to respond. Still waiting for the first event…",
    启动中: "Starting",
    回放: "Replay",
    在文件管理器中显示: "Reveal in file manager",
    "增量下载（推荐）": "Incremental download (recommended)",
    "复制 JSON 到剪贴板": "Copy JSON to clipboard",
    复制失败: "Copy failed",
    复制链接: "Copy link",
    多链接队列: "Multi-link Queue",
    失败项重试结束: "Retry of failed items finished",
    字幕: "Subtitles",
    导出事件流: "Export event stream",
    导出成功: "Export complete",
    导出日志: "Export log",
    "导出结果 CSV": "Export results as CSV",
    "导出结果 JSON": "Export results as JSON",
    "将从任务中心移除这些记录，但不会删除已保存到本地的文件。":
      "These records will be removed from Tasks. Files saved locally are not deleted.",
    "将处理该合集的全部作品。":
      "All posts in this collection will be processed.",
    尚未产生任何事件: "No events yet",
    尚未收到事件: "No events yet",
    "尚未收到事件 · 后端正在排队 / 解析链接，首条事件通常在数秒内到达":
      "No events yet. The service is queuing or parsing the link; the first event usually arrives within seconds.",
    尝试: "Attempts",
    展开: "Expand",
    展开重试历史: "Show retry history",
    "已保存的作品可以在作品档案中查看。":
      "You can find saved works in the Archive.",
    已停止: "Stopped",
    "已存在的文件自动跳过；文件被删除后，下次会重新下载。":
      "Existing files are skipped. Files you delete will be downloaded again next time.",
    已录: "Recorded",
    已提交任务: "Task submitted",
    "已提交任务…": "Task submitted…",
    "已有任务在进行中，请先等待或取消":
      "A task is already running. Wait for it or cancel it first.",
    已自动填入剪贴板链接: "Clipboard link filled in automatically",
    "已识别：TikTok 短链 · 点击「检测链接」查看目标":
      "Detected: TikTok short link · Click Check link to see the target",
    "已识别：YouTube Music · 暂不支持处理":
      "Detected: YouTube Music · Not supported yet",
    "已识别：YouTube 单个视频 · 切换后提交任务":
      "Detected: YouTube video · Switch platform to submit",
    "已识别：YouTube 频道 / 播放列表 · 切换后扫描":
      "Detected: YouTube channel / playlist · Switch platform to scan",
    "已识别：抖音放映厅影视 · 版权内容不支持下载":
      "Detected: Douyin Cinema title · Copyrighted content is not supported",
    "已识别：抖音短链 · 点击「检测链接」查看目标":
      "Detected: Douyin short link · Click Check link to see the target",
    "已识别：直播 · 点击「录制直播」": "Detected: Live · Click Record live",
    已请求取消任务: "Cancel requested",
    已跳过: "Skipped",
    已选: "Selected",
    "平台面板状态已变化，队列已暂停。完成确认后点下方「继续」。":
      "The platform panel changed, so the queue is paused. Confirm, then click Resume below.",
    "开始处理。": "to get started.",
    开始日期: "Start date",
    强制重新处理: "Process again",
    当前任务: "Current task",
    "当前有任务在进行中，新任务会自动排队执行。":
      "A task is running. The new task will run in the queue.",
    当前没有可清理的已结束任务: "No ended tasks to clean up",
    当前没有失败或部分成功的链接: "No failed or partially successful links",
    录制中: "Recording",
    录制中断: "Recording interrupted",
    录制直播: "Record live",
    待处理: "Pending",
    "恢复记录核对失败，队列不会自动派发。":
      "Could not verify restored records. The queue will not dispatch on its own.",
    "打开 设置 · 诊断日志 →": "Open Settings · Diagnostic logs →",
    打开失败: "Could not open",
    打开目录: "Open folder",
    打开目录失败: "Could not open folder",
    打开输出文件夹: "Open output folder",
    打开输出目录: "Open output folder",
    "扫描 YouTube 频道，": "Scan a YouTube channel, ",
    "扫描中…": "Scanning…",
    扫描合集: "Scan collections",
    扫码登录: "Sign in with QR code",
    批量: "Batch",
    批量任务完成: "Batch task complete",
    "批量任务链接输入框，支持多行粘贴":
      "Batch task link input; multi-line paste supported",
    批量清理已结束的任务记录: "Clean up ended task records",
    批量结果导出: "Export batch results",
    批量链接: "Batch links",
    "抖音 URL": "Douyin URL",
    折叠: "Collapse",
    "按作品发布时间筛选（可选）": "Filter by publish date (optional)",
    "按原参数重新提交；支持增量的平台会跳过已有作品":
      "Submit again with the original settings. On platforms that support incremental mode, existing works are skipped.",
    "排队等待中，可能有任务在前面…":
      "Waiting in the queue. Other tasks may be ahead…",
    "排队等待空闲 worker": "Waiting for a free worker",
    "提交中…": "Submitting…",
    "提交任务失败，请稍后重试": "Could not submit the task. Try again later.",
    提交合集任务: "Submit collection task",
    提交批量任务: "Submit batch task",
    "提交批量任务（没有待处理项）": "Submit batch task (nothing pending)",
    "提交批量任务（请先解析链接）": "Submit batch task (parse links first)",
    "提交批量任务（请至少选择一个模式）":
      "Submit batch task (select at least one mode)",
    "提交批量任务（需要启用内测）": "Submit batch task (Beta required)",
    "提交结果未确认，请先查看任务中心，确认后再手动重试":
      "The submission result is unconfirmed. Check Tasks first, then retry manually.",
    搜索链接或作者: "Link or creator",
    收藏夹: "Saved folder",
    收起: "Hide",
    收起事件流: "Hide event stream",
    收起详情: "Hide details",
    "放弃可恢复数据后，该 Telegram 批次将不可继续；已保存的本地文件不会删除。":
      "After resume data is discarded, this Telegram batch cannot continue. Saved local files are not deleted.",
    放弃可恢复数据并删除记录: "Discard resume data and delete record",
    放弃恢复数据并删除: "Discard resume data and delete",
    数量上限: "Item limit",
    "数量上限请输入 0 到 10000 的整数，0 表示全部。":
      "Enter an integer from 0 to 10000; 0 means all.",
    "数量上限（可选）": "Item limit (optional)",
    文件路径无效: "Invalid file path",
    断流重连中: "Reconnecting",
    新任务: "New task",
    无匹配结果: "No matching results",
    无法构建任务链接: "Could not build a task link",
    "无法识别这个链接，请检查链接格式":
      "Could not recognize this link. Check its format.",
    "日期 / 类型筛选只作用于当前这一页，其他页可能还有匹配。":
      "Date and type filters apply to this page only. Other pages may have matches.",
    时间: "Time",
    暂停: "Pause",
    更多筛选: "More filters",
    最后更新: "Last updated",
    "最近 200 条": "Latest 200",
    "最近 50 条": "Latest 50",
    "最近重试：": "Last retried: ",
    未发现该作者的公开合集: "No public collections found for this creator",
    未找到可重试的失败项链接: "No retryable failed links found",
    "未登录抖音，请先登录后再下载":
      "Not signed in to Douyin. Sign in before downloading.",
    未知: "Unknown",
    未识别: "Unrecognized",
    "未识别到链接（请粘贴 douyin.com 或 tiktok.com 开头的作品或主页链接）":
      "No link found. Paste a post or profile link starting with douyin.com or tiktok.com.",
    本次任务没有失败条目: "This task has no failed items",
    "权益已恢复，点下方「继续」恢复派发。":
      "Beta access is restored. Click Resume below to continue dispatching.",
    查看诊断: "View diagnostics",
    "查看进度，处理未完成的任务": "Check progress and handle unfinished tasks",
    标清: "SD",
    "检测中…": "Checking…",
    检测链接: "Check link",
    "模式与各模式数量上限只对 /user/ 链接生效；合集 / 音乐 / 直播链接会忽略本节配置":
      "Modes and per-mode limits apply only to /user/ links. Collection, sound, and live links ignore this section.",
    正在保存分段: "Saving segments",
    正在停止并保存: "Stopping and saving",
    "正在核对恢复的任务记录…": "Checking restored task records…",
    "正在解析链接 / 获取作者信息": "Parsing the link and fetching creator info",
    "正在解析链接 / 获取作者信息…":
      "Parsing the link and fetching creator info…",
    "正在读取任务…": "Loading tasks…",
    正在重试失败项: "Retrying failed items",
    "每个提交链接一行，包含当前状态、成功／失败数量和失败原因；失败链接 TXT 包含部分成功的任务入口，可重新导入。":
      "One row per submitted link, with status, success/failure counts, and failure reason. The failed-links TXT includes partially successful tasks and can be imported again.",
    "每行粘贴一个抖音链接，支持单作品 / 图文 / 博主主页 / 合集 / 短链混合":
      "Paste one Douyin link per line. Single posts, photo posts, creator profiles, collections, and short links can be mixed.",
    没有可清理的记录: "No records to clear",
    "浏览媒体。": "browse media.",
    "混合单作品 / 博主主页 / 合集一次性处理":
      "Mix single posts, creator profiles, and collections in one run",
    清理: "Clean up",
    清理任务: "Clean up tasks",
    清理全部已结束: "Clear all ended",
    清理失败: "Clear failed",
    清理已取消: "Clear cancelled",
    清理已完成: "Clear completed",
    清理已结束的任务: "Clean up ended tasks",
    清空: "Clear",
    清空列表: "Clear list",
    "清空列表（请先停止当前任务）": "Clear list (stop the current task first)",
    "清空列表（需要启用内测）": "Clear list (Beta required)",
    "清空当前批量列表，已完成项的输出结果保留（可在任务中心/历史页查看）。":
      "Clears the current batch list. Output from finished items is kept and can be viewed in Tasks or Archive.",
  },
  Cb = {
    清空批量列表: "Clear batch list",
    "点击「提交任务」即可": "Click Submit task",
    点赞: "Likes",
    状态筛选: "Filter status",
    "状态：": "Status: ",
    用户: "Creator",
    用户主页: "Creator profile",
    用默认应用打开: "Open with default app",
    "留空 = 全部": "Leave blank for all",
    直播: "Live",
    直播回放: "Live replay",
    直播已结束: "Live ended",
    直播录制: "Live recording",
    直播录制状态: "Live recording status",
    直播录制状态更新: "Live recording status updated",
    短链: "Short link",
    "短链解析失败，请检查链接是否有效":
      "Could not resolve the short link. Check that the link is valid.",
    确认再跑: "Run again",
    移除: "Remove",
    "等待时间较长，可如有需要可点击「取消」":
      "This is taking a while. Click Cancel if you need to.",
    等待首条进度事件: "Waiting for the first progress event",
    类型不支持重试: "Type does not support retry",
    类型筛选: "Filter type",
    "粘贴 Telegram 链接，": "Paste a Telegram link, ",
    "粘贴 TikTok 链接，": "Paste a TikTok link, ",
    "粘贴抖音链接，": "Paste a Douyin link, ",
    结束日期: "End date",
    "结束日期含当日 23:59:59": "End date includes 23:59:59 of that day",
    "统计中…": "Counting…",
    "网络错误，请检查网络后重试":
      "Network error. Check your connection and retry.",
    自动: "Auto",
    "自动串行处理、失败可重试": "Processed one by one, with retry for failures",
    自定义: "Custom",
    致命错误: "Fatal error",
    "若其中有仍在进行的任务，会被自动跳过。":
      "Tasks that are still running are skipped automatically.",
    获取内测激活码: "Get a Beta code",
    蓝光: "Blu-ray",
    解析链接: "Parse links",
    "解析链接（请粘贴链接后再解析）": "Parse links (paste links first)",
    "解析链接（队列运行中）": "Parse links (queue running)",
    "解析链接（需要启用内测）": "Parse links (Beta required)",
    "试试示例：": "Try an example:",
    "该 Telegram 批次已完成或恢复数据已放弃":
      "This Telegram batch is complete or its resume data was discarded.",
    "该任务正在进行中，无法删除": "This task is running and cannot be deleted",
    "该任务正在进行中，结束后才能再跑":
      "This task is running. You can run it again after it ends.",
    该批次将以原参数再跑一次:
      "This batch will run again with its original settings",
    "该路径不在当前输出目录下，已拒绝打开":
      "This path is outside the save folder, so it was not opened.",
    该项未提供文件路径: "No file path available for this item",
    请先停止当前任务再清空: "Stop the current task before clearing",
    请在下方选择要处理的内容: "Choose what to process below",
    请求失败: "Request failed",
    "请至少保留一种保存内容。": "Keep at least one content type enabled.",
    "请选择处理内容（至少一项）": "Choose what to process (at least one)",
    "调整参数 →": "Adjust settings →",
    起始日期: "Start date",
    "起始日期含当日 00:00:00": "Start date includes 00:00:00 of that day",
    超清: "Ultra HD",
    跳过: "Skipped",
    跳过图文作品: "Skip photo posts",
    跳过视频作品: "Skip video posts",
    "转到多链接队列 →": "Go to Multi-link Queue →",
    输出目录: "Output folder",
    输出目录未产生: "No output folder was created",
    输出目录未知: "Output folder unknown",
    "输出目录未知，无法打开": "Output folder unknown, cannot open",
    运行中: "Running",
    "近 30 天": "Last 30 days",
    "近 7 天": "Last 7 days",
    还没有任务: "No tasks yet",
    这个链接属于其他平台: "This link belongs to another platform",
    "这是你自己的主页 · 收藏 / 喜欢 已迁至「收藏与喜欢」":
      'This is your own profile · Saved and Likes have moved to "Saved & Liked"',
    这次没有取全: "Not everything was fetched",
    "连续同类失败已达设置的次数，队列已自动暂停。请先确认网络和登录状态，再点下方「继续」。":
      "The queue paused automatically after repeated similar failures. Check your network and sign-in, then click Resume below.",
    退出多选: "Exit multi-select",
    选中: "Select",
    "部分任务信息读取失败，已保留可用内容。":
      "Some task information could not be loaded. Available content is kept.",
    部分失败: "Partly failed",
    部分成功: "Partial",
    重新尝试: "Try again",
    重新扫描: "Scan again",
    重新核对: "Check again",
    重试后仍失败: "Still failed after retry",
    重试失败项: "Retry failed items",
    重试完成: "Retry complete",
    重试请求失败: "Retry request failed",
    重跑失败项: "Run failed items again",
    链接任务: "Link Task",
    链接格式无法识别: "Link format not recognized",
    "队列已暂停，不再派发新的条目。点下方「继续」恢复；已经在下载的那一条会自己跑完。":
      "The queue is paused and will not start new items. Click Resume below to continue. The item already downloading will finish on its own.",
    "队列记录已恢复。确认任务状态后，点击「继续」才会派发剩余条目。":
      "Queue records were restored. Check the task status, then click Resume to dispatch the remaining items.",
    "队列运行中，暂不可修改参数":
      "The queue is running. Settings cannot be changed now.",
    "队列运行中，暂不可修改输入":
      "The queue is running. Input cannot be changed now.",
    需要启用内测: "Beta required",
    需要启用内测版: "Beta required",
    需要启用内测版才能提交此类型任务:
      "Beta is required to submit this type of task",
    音乐原声: "Sound",
    频道: "Channel",
    高清: "HD",
  },
  jb = {
    下载目录里已有该作品: "Already in the download folder",
    "目标路径已有同名媒体，已保留原文件":
      "Kept the existing media file at the target path",
    "下载历史里已有该作品（已关闭文件缺失时重新下载）":
      "Already in download history (re-download when the file is missing is off)",
    "已下载过，评论也已保存": "Already downloaded; comments also saved",
    "已下载过，补抓评论失败": "Already downloaded; fetching comments failed",
    主播当前未在直播: "The streamer is not live right now",
    "录制已停止，尚未录到内容":
      "Recording stopped before anything was captured",
    "作品 ID 为空": "Post ID is empty",
    "已跳过（未记录具体原因）": "Skipped (no reason recorded)",
    "抖音未返回作品详情（可能触发了风控验证，或作品已删除 / 不可见），请确认作品能在抖音打开后重试，或重新登录":
      "Douyin returned no post details (a risk check may have been triggered, or the post was deleted or is hidden). Confirm the post opens in Douyin, then retry or sign in again",
    "抖音日常作品没有取到详情（可能已过期 / 仅好友可见 / 已删除），请确认能在抖音打开后重试":
      "Douyin returned no details for this story post (it may have expired, be friends-only, or have been deleted). Confirm it opens in Douyin, then retry",
    "抖音拒绝了本程序的请求签名，重试或重新登录都无效，需要更新程序":
      "Douyin rejected this program's request signature. Retrying or signing in again will not help; the program needs an update",
    "作品数据缺少 ID": "Post data is missing its ID",
    不支持的作品类型: "Unsupported post type",
    作品未返回可下载的视频地址: "The post returned no downloadable video URL",
    付费作品未返回可下载的视频地址:
      "The paid post returned no downloadable video URL",
    "视频所有下载线路均失败，请稍后重试":
      "All video download routes failed. Try again later",
    "视频下载超过单条时限仍未完成，已放弃":
      "Video download exceeded the per-item time limit and was abandoned",
    "加密视频（付费 / 会员内容），本地无法播放，已删除":
      "Encrypted video (paid or members-only content) cannot be played locally and was deleted",
    图集未返回可下载的图片地址:
      "The photo post returned no downloadable image URLs",
    图集中有图片在所有线路上均下载失败:
      "Some images in the photo post failed on every route",
    图集里的实况视频下载失败:
      "Live-photo video in the photo post failed to download",
    "未勾选视频或任何附件，没有可下载的内容":
      "Neither video nor any attachment is selected, so there is nothing to download",
    "所选附件（封面 / 音乐等）全部下载失败":
      "All selected attachments (cover, music, etc.) failed to download",
    "作品没有所选附件（封面 / 音乐等）的下载地址":
      "The post has no download URL for the selected attachments (cover, music, etc.)",
    "音乐音频下载失败，已重试仍未成功":
      "Music audio failed to download after retries",
    "音乐没有可用音源（接口未返回或受限）":
      "No audio source available for this music (not returned or restricted)",
    "直播间信息获取失败，请确认链接或重新登录":
      "Could not get live room info. Check the link or sign in again",
    直播间未返回可用的直播流: "The live room returned no usable stream",
    直播流请求被拒绝: "The live stream request was rejected",
    "直播流没有数据（可能已下播）":
      "The live stream has no data (it may have ended)",
    直播录制文件保存失败: "Could not save the live recording file",
    "链接缺少回放 ID": "The link is missing a replay ID",
    回放不存在或已删除: "The replay does not exist or was deleted",
    回放缺少直播间信息: "The replay is missing live room info",
    "未取到回放播放信息（可能未开放回放）":
      "Could not get replay playback info (replay may be unavailable)",
    回放没有可下载的视频轨: "The replay has no downloadable video track",
    "回放视频下载失败，已重试仍未成功":
      "Replay video failed to download after retries",
    "文件写入失败（磁盘空间不足或没有写入权限）":
      "Could not write the file (disk full or no write permission)",
    "处理出错（详见后台日志）": "Something went wrong (see the background log)",
    "下载失败（未记录具体原因，详见后台日志）":
      "Download failed (no reason recorded; see the background log)",
    "TLS 连接中断": "TLS connection interrupted",
    无可用格式: "No available format",
    "原因未知——展开查看事件流":
      "Reason unknown. Expand to see the event stream.",
  },
  Eb = { ...Tb, ...Cb, ...jb },
  Nb = {
    未提交过: "Never submitted",
    认证: "Verified",
    抖音号: "Douyin ID",
    互关: "Mutual",
    "备注:": "Note:",
    已取消关注: "Unfollowed",
    提交任务: "Submit task",
    更多: "More",
    更多操作: "More actions",
    编辑备注: "Edit note",
    复制主页链接: "Copy profile link",
    在浏览器打开主页: "Open profile in browser",
    查看此作者任务历史记录: "View this creator's task history",
    加入自动下载: "Add to automatic saving",
    从本地列表中移除: "Remove from local list",
    "仍在关注中，请先在抖音取关后再刷新":
      "Still followed. Unfollow on Douyin, then refresh.",
    "同步中…": "Syncing…",
    从未同步: "Never synced",
    "上次同步：": "Last sync:",
    部分同步: "Partial sync",
    刷新: "Refresh",
    刷新关注列表: "Refresh following list",
    有新作品: "New works",
    仅互关: "Mutual only",
    有本地备注: "Has note",
    从未提交过: "Never submitted",
    提交过任务: "Submitted before",
    筛选关注列表: "Filter following list",
    重试连接: "Retry connection",
    去登录: "Sign in",
    发生错误: "Error",
    出了点问题: "Something went wrong",
    无法连接到服务: "Cannot connect to the service",
    "登录已失效，请重新登录": "Sign-in expired. Please sign in again.",
    "加载关注列表时出错，请稍后重试":
      "Could not load the following list. Try again later.",
    "备注仅保存在本地，不会回写到抖音。":
      "Notes stay on this device and are not written back to Douyin.",
    备注内容: "Note",
    "为这位作者添加一行备注（≤ 50 字符）":
      "Add a short note for this creator (up to 50 characters)",
    取消: "Cancel",
    "保存中…": "Saving…",
    保存: "Save",
    "搜索昵称 / 抖音号 / 备注": "Search name / Douyin ID / note",
    搜索关注列表: "Search following list",
    清除搜索: "Clear search",
    视图切换: "Switch view",
    卡片视图: "Card view",
    列表视图: "List view",
    需要登录: "Sign-in required",
    需要先登录抖音账号: "Sign in to Douyin first",
    "「关注」需要读取当前抖音账号的关注列表。请先登录，登录后即可浏览并提交已关注作者的作品任务。":
      "Following reads the follow list of your Douyin account. Sign in to browse it and submit tasks for creators you follow.",
    批量操作: "Batch actions",
    "全选（当前筛选结果）": "Select all (filtered)",
    取消全选: "Clear selection",
    批量任务: "Batch task",
    退出批量: "Exit batch",
    加载中: "Loading",
    同步失败: "Sync failed",
    已加入任务队列: "Added to the task queue",
    已复制主页链接: "Profile link copied",
    备注已更新: "Note updated",
    备注已清除: "Note cleared",
    已从本地列表中移除: "Removed from local list",
    已加入自动下载: "Added to automatic saving",
    "已加入,但自动下载总开关未开启":
      "Added, but automatic saving is turned off",
    已在自动下载列表: "Already in the automatic saving list",
    最近关注: "Recently followed",
    最近新增: "Recently added",
    "昵称 A-Z": "Name A-Z",
    "作品数 ↓": "Works ↓",
    "作品数 ↑": "Works ↑",
    "粉丝数 ↓": "Followers ↓",
    "粉丝数 ↑": "Followers ↑",
    "上次任务（最近优先）": "Last task (newest first)",
    排序: "Sort",
    多选: "Select multiple",
    "首次加载中，正在同步关注列表…":
      "Loading for the first time. Syncing your following list…",
    关注: "Following",
    作者批量任务需要内测版: "Creator batch tasks require Beta",
    平台面板需要重新确认: "The platform panel needs to be confirmed again",
    查看订阅: "View subscriptions",
    去开启: "Turn on",
    "同步失败，请重试": "Sync failed. Please retry.",
    该作者: "this creator",
    关闭: "Close",
    处理范围: "Scope",
    快速预设: "Quick presets",
    "最近 20 条作品": "Latest 20 posts",
    "最近 50 条作品": "Latest 50 posts",
    全部作品: "All posts",
    "自定义…": "Custom…",
    全部作品可能耗时较长: "All posts may take a long time",
    数量: "Count",
    自定义数量: "Custom count",
    "请输入 1 到 5000 之间的整数": "Enter an integer from 1 to 5000",
    "数量较大，可能耗时较长并占用较多存储。":
      "A large count may take a long time and use more storage.",
    处理模式: "Modes",
    "发布作品 (post)": "Posts",
    抖音侧暂未公开喜欢列表接口: "Douyin does not expose the likes list yet",
    "喜欢的作品 (like)": "Liked posts",
    暂不可用: "Unavailable",
    "合集 (mix)": "Collections",
    请至少选择一种处理模式: "Select at least one mode",
    增量处理: "Incremental",
    跳过历史库中已存在的作品: "Skip works already in history",
    处理内容类型: "Content types",
    视频: "Video",
    图集: "Photos",
    封面: "Cover",
    请至少选择视频或图集: "Select at least Video or Photos",
    成功: "Succeeded",
    失败: "Failed",
    收起失败原因: "Hide failure reasons",
    查看失败原因: "Show failure reasons",
    "处理中…": "Working…",
    确认批量任务: "Confirm batch task",
    继续: "Continue",
    已清空隐藏列表: "Hidden list cleared",
    常看博主: "Frequent creators",
    "最近 30 天提交任务最多的 8 位博主":
      "Top 8 creators by tasks in the last 30 days",
    显示已隐藏的博主: "Show hidden creators",
  },
  Pb = {
    清空已隐藏列表: "Clear hidden list",
    暂时无法加载常看博主: "Could not load frequent creators",
    "最近 30 天未提交过任何作者任务，提交后这里会记住你常看的博主":
      "No creator tasks in the last 30 days. Creators you submit often will appear here.",
    "恢复 pin": "Restore pin",
    "取消 pin": "Unpin",
    "恢复 pin 后再提交": "Restore the pin before submitting",
    提交最新作品任务: "Submit latest works task",
    "清空隐藏列表？": "Clear the hidden list?",
    "清空隐藏列表后，所有被取消 pin 的博主都将在常看博主区重新出现。":
      "After clearing, all unpinned creators will appear again in Frequent creators.",
    已启用: "Enabled",
    处理积压: "Resolve backlog",
    已保存: "Saved",
    登录后查看你的收藏与喜欢: "Sign in to see your saved and liked content",
    "登录抖音后，可同步、筛选并提交当前账号收藏或喜欢的内容。":
      "After you sign in to Douyin, you can sync, filter and submit what this account saved or liked.",
    "我的收藏（视频）": "My saved (videos)",
    我收藏的合集: "Saved collections",
    我的喜欢: "My likes",
    缓存与同步: "Cache & sync",
    还没有收藏夹数据: "No saved folder data yet",
    点击同步开始抓取你的收藏: "Click Sync to fetch your saved items",
    还没有收藏的合集: "No saved collections yet",
    点击同步开始抓取你收藏的合集: "Click Sync to fetch your saved collections",
    你还没有喜欢过任何视频: "You have not liked any videos yet",
    点击同步开始抓取你的喜欢列表: "Click Sync to fetch your likes",
    立即同步: "Sync now",
    这次没有同步到内容: "Nothing was synced this time",
    "同步提前结束，请重试": "The sync ended early. Please retry.",
    服务未就绪: "Service not ready",
    "暂时连不上本地服务，稍后重试即可。":
      "Cannot reach the local service for now. Retry in a moment.",
    "这次没有读到内容，请重试。":
      "The content could not be loaded this time. Please retry.",
    "这次同步没有完成，请重试。": "This sync did not finish. Please retry.",
    "重试中…": "Retrying…",
    已同步: "Synced",
    已部分同步: "Partially synced",
    未同步: "Not synced",
    "正在同步…": "Syncing…",
    全选当前视图: "Select all in view",
    清空选择: "Clear selection",
    处理本收藏夹: "Process this saved folder",
    处理全部收藏: "Process all saved",
    处理整个合集: "Process whole collection",
    同步当前收藏夹: "Sync this saved folder",
    同步全部收藏夹: "Sync all saved folders",
    同步: "Sync",
    "搜索作品标题 / 作者": "Search title / creator",
    "搜索合集标题 / 创建者": "Search collection title / owner",
    最近喜欢: "Recently liked",
    最早喜欢: "Oldest liked",
    最新发布: "Newest published",
    最早发布: "Oldest published",
    按作者: "By creator",
    最近收藏: "Recently saved",
    最早收藏: "Oldest saved",
    在浏览器中打开: "Open in browser",
    "未取全：这次只加载到部分作品（接口限流或合集过大），可稍后重试":
      "Incomplete: only some works loaded (rate-limited or collection too large). Retry later.",
    没有匹配结果: "No matches",
    "换个关键词试试，或清除搜索": "Try another keyword, or clear the search",
    当前视图没有作品: "No works in this view",
    "同步完成后，作品会出现在这里": "Works appear here after the sync finishes",
    无法打开链接: "Could not open the link",
    "创建者：": "Owner: ",
    匿名: "Anonymous",
    还没有收藏夹: "No saved folders yet",
    收藏夹列表: "Saved folder list",
    我的内容子页: "My content sections",
    加载失败: "Load failed",
    这类批量任务需要内测版: "This kind of batch task requires Beta",
    "保存最近 200 条": "Save latest 200",
    "整夹和整源批量任务需要内测版，单个作品可照常提交":
      "Whole-folder and whole-source batch tasks require Beta. Single works can still be submitted.",
    "已有任务在执行，请稍后再试": "A task is already running. Try again later.",
    "同步状态轮询失败，请刷新后重试":
      "Could not poll the sync status. Refresh and retry.",
    "清空缓存失败，请稍后重试": "Could not clear the cache. Try again later.",
    "保存失败，请稍后重试": "Save failed. Try again later.",
    我的收藏: "My saved",
    "每次同步从抖音拉取的最大条数，0 表示同步全部。数值越大同步越慢。":
      "Maximum items fetched from Douyin per sync. 0 syncs everything. Higher values sync more slowly.",
    "「我的收藏」按每个收藏夹单独计算，不会因为「全部收藏」条数多而漏掉其他收藏夹。":
      '"My saved" is counted per saved folder, so a large "All saved" list will not crowd out other folders.',
    保留时长: "Retention",
    超过时限的缓存条目将自动清理:
      "Cached items older than this are cleaned up automatically",
    "7天": "7 days",
    "30天": "30 days",
    "90天": "90 days",
    永久: "Forever",
    "仅清除本地缓存，不会影响抖音侧的收藏/喜欢列表。":
      "Only clears the local cache. Your Douyin saved and liked lists are not affected.",
    清空缓存: "Clear cache",
    "此操作仅清除本地缓存条目，不会影响抖音侧。下一次同步会重新拉取。":
      "Only local cache entries are cleared. Douyin is not affected. The next sync fetches them again.",
    清空缓存会同时清空当前选择:
      "Clearing the cache also clears the current selection",
    确认清空: "Confirm clear",
    确认: "Confirm",
    "按 Telegram 消息时间筛选，而不是任务创建时间。":
      "Filters by Telegram message time, not task creation time.",
    "按 YouTube 内容发布时间筛选，而不是任务创建时间。":
      "Filters by YouTube publish time, not task creation time.",
    "按 X Post 发布时间筛选，而不是任务创建时间。":
      "Filters by X post time, not task creation time.",
    "按作品在平台上的发布时间筛选，而不是任务创建时间。":
      "Filters by the time the work was published, not task creation time.",
    "已有任务在运行，请先等待或取消":
      "A task is already running. Wait for it or cancel it first.",
    筛选自任务: "Filtered by task",
    清除筛选: "Clear filter",
    "（仅 2026-07 之后创建的任务支持此筛选）":
      "(Only tasks created after 2026-07 support this filter)",
    "筛选：指定作者": "Filter: specific creator",
    筛选: "Filters",
    "作者（支持部分匹配）": "Creator (partial match)",
    标题关键词: "Title keywords",
    全部类型: "All types",
    按任务时间: "By task time",
    按发布时间: "By publish time",
    按作品发布时间筛选: "Filter by publish date",
    "起始日期（按作品发布时间筛选）": "Start date (by publish date)",
    "截止日期（按作品发布时间筛选）": "End date (by publish date)",
    清除选择: "Clear selection",
    "导出为 CSV": "Export as CSV",
    "导出为 JSON": "Export as JSON",
    删除记录: "Delete records",
    还没有任务历史: "No task history yet",
    "去 Telegram 媒体库选择已登录账号可访问的内容。":
      "Go to the Telegram media library and pick content your signed-in account can access.",
    "去 YouTube 工作台扫描一个频道试试。":
      "Go to the YouTube Workbench and scan a channel.",
    "去 X 工作台粘贴一条 Post 链接试试。":
      "Go to the X Workbench and paste a post link.",
    "回到首页，粘贴一条抖音链接试试。":
      "Go back to the home page and paste a Douyin link.",
    "该记录缺少 aweme_id": "This record has no aweme_id",
    "请回到 Telegram 媒体库重新选择":
      "Go back to the Telegram media library and select again",
    该类型暂不支持重新提交任务: "This type cannot be submitted again yet",
    "点击跳转到该作者主页（按博主批量处理）":
      "Open this creator profile (creator batch)",
    该记录缺少作者主页信息: "This record has no creator profile info",
  },
  Rb = {
    作者信息缺失: "Creator info missing",
    "（无标题）": "(Untitled)",
    "文件已移动 · ": "File moved · ",
    "回到该任务 →": "Back to task →",
    任务于: "Task submitted",
    文件管理器: "File manager",
    重新提交任务: "Submit again",
    没有匹配的记录: "No matching records",
    上一页: "Previous",
    下一页: "Next",
    未知类型: "Unknown type",
    "仅从数据库删除记录，不删除磁盘上的媒体文件":
      "Only database records are deleted. Media files on disk are kept.",
    "删除中…": "Deleting…",
    "缺少作者信息，无法重建 TikTok 链接":
      "Missing creator info. Cannot rebuild the TikTok link.",
    "请先配置 X Cookie": "Set up the X cookie first",
    无法重建作品链接: "Cannot rebuild the work link",
    图文: "Photo post",
    图片: "Photo",
    "动画 / GIF": "Animation / GIF",
    音频: "Audio",
    语音: "Voice",
    视频消息: "Video message",
    文档: "Document",
    "YouTube 视频": "YouTube video",
    "YouTube 字幕": "YouTube subtitles",
    未找到匹配的关注项: "No matching creators found",
    "你还没关注任何人，去抖音关注感兴趣的作者吧～":
      "You are not following anyone yet. Follow creators you like on Douyin.",
  },
  Ab = { ...Nb, ...Pb, ...Rb },
  Lb = {
    尚未下载插件: "Plugin not downloaded",
    插件已启用: "Plugin enabled",
    插件校验失败: "Plugin verification failed",
    插件已停用: "Plugin disabled",
    连接来源: "Connect to source",
    保存插件: "Save plugin",
    校验插件: "Verify plugin",
    写入插件清单: "Write plugin manifest",
    插件下载进度: "Plugin download progress",
    下载插件并启用: "Download and enable plugin",
    手动导入插件: "Import plugin manually",
    查看项目主页: "View project page",
    "yt-dlp 第三方插件": "yt-dlp third-party plugin",
    "下载或导入 视频下载工具 当前支持的官方固定版本 ZIP，在本地校验文件结构与 SHA-256 后写入插件清单。Renderer 本体不包含下载逻辑；平台下载能力由你开启的第三方插件提供。":
      "Download or import the official pinned ZIP that 视频下载工具 supports. After its structure and SHA-256 are verified locally, it is added to the plugin manifest. The Renderer itself contains no download logic; platform downloads come from the third-party plugin you enable.",
    "我知道 yt-dlp 是由第三方独立维护的开源项目；本次操作会下载或导入第三方插件并用于提供平台下载能力，视频下载工具 不代表 yt-dlp 或任何内容平台。":
      "I understand yt-dlp is an open-source project maintained independently by third parties. This action downloads or imports a third-party plugin that provides platform download capability. 视频下载工具 does not represent yt-dlp or any content platform.",
    面板已打开: "Panel open",
    面板未打开: "Panel not open",
    需要重新确认: "Needs reconfirmation",
    "X 面板": "X panel",
    "进入 X 面板": "Enter X panel",
    "打开 X 面板": "Open X panel",
    "关闭 X 面板": "Close X panel",
    打开平台面板: "Open platform panel",
    确认打开: "Confirm and open",
    "确认打开 X": "Confirm and open X",
    关闭面板: "Close panel",
    前往打开: "Go to open",
    前往插件中心: "Go to Plugin Center",
    五个平台概览: "Overview of five platforms",
    第三方插件与平台面板: "Third-party Plugin & Platform Panels",
    账号与运行时在设置中管理: "Account and runtime are managed in Settings",
    "前往 Telegram 设置": "Go to Telegram settings",
    "浏览器登录与 handle 在设置中管理":
      "Browser sign-in and handle are managed in Settings",
    "前往 X 设置": "Go to X settings",
    重新下载或导入插件: "Download or import plugin again",
    打开插件目录: "Open plugin folder",
    停用插件: "Disable plugin",
    "Renderer 本体不包含下载逻辑。插件未就绪，请前往插件中心阅读第三方关系说明并完成下载或导入。":
      "The Renderer itself contains no download logic. The plugin is not ready. Go to Plugin Center, read the third-party notice, then download or import it.",
    "需要先打开 X 面板": "Open the X panel first",
    需要先准备第三方插件: "Set up the third-party plugin first",
    "X 为应用内置能力；确认浏览器登录和使用规则后即可打开。":
      "X is built into the app. Confirm browser sign-in and the usage rules to open it.",
    "请先下载或导入第三方插件，并按需打开需要使用的功能面板。完成后会回到刚才的任务入口。":
      "Download or import the third-party plugin first, then open the panels you need. You will return to the task you came from.",
    "如需使用该入口，请确认插件来源与许可后打开对应面板。":
      "To use this entry, confirm the plugin source and license, then open the matching panel.",
    "抖音、TikTok 与 YouTube 先准备第三方插件；X 确认账号来源和使用规则后直接按需打开面板。":
      "Douyin, TikTok and YouTube need the third-party plugin first. For X, confirm the account source and usage rules, then open the panel as needed.",
    "我只会处理本人创作、已获授权、平台明确允许或适用规则允许保存的内容，并遵守该平台当前规则；我理解下载功能由已启用第三方插件提供，打开面板不代表 视频下载工具 获得该平台授权。":
      "I will only handle content that I created, that I am authorized to use, or that the platform or applicable rules explicitly allow me to save, and I will follow the platform's current rules. I understand downloads are provided by the enabled third-party plugin, and opening a panel does not mean 视频下载工具 is authorized by the platform.",
    "我只会处理本人创作、已获授权、平台明确允许或适用规则允许保存的内容，并遵守 X 当前规则；我理解该功能需要使用本人有权访问的浏览器 Cookie。":
      "I will only handle content that I created, that I am authorized to use, or that the platform or applicable rules explicitly allow me to save, and I will follow X's current rules. I understand this feature uses browser cookies that I am authorized to access.",
    "手动安装 yt-dlp": "Install yt-dlp manually",
    关闭手动安装指引: "Close manual install guide",
    "点击“下载指定版本 ZIP”，在系统浏览器下载固定版本。":
      'Click "Download pinned ZIP" to download the pinned version in your system browser.',
    "等待浏览器完成下载，不需要解压。下载的文件扩展名是 .whl，它就是官方的 ZIP 包，不用改名。":
      "Wait for the browser to finish downloading. No need to unzip it. The file ends in .whl: it is the official ZIP package, so keep the name as is.",
    "返回 视频下载工具，点击“选择 ZIP 包”并选择刚下载的文件。":
      'Return to Video Download Tool, click "Choose ZIP file" and pick the file you just downloaded.',
    "下载指定版本 ZIP": "Download pinned ZIP",
    "选择 ZIP 包": "Choose ZIP file",
    "Telegram API 凭据与账号": "Telegram API credentials & account",
    "X 账号设置": "X account settings",
    "关闭后不再接受新的平台任务。正在进行的任务继续执行，文件、记录和登录状态保留。":
      "No new platform tasks will be accepted. Running tasks continue; files, records and sign-in state are kept.",
    "关闭后不再接受新的 X 任务，文件、记录和登录来源保留。":
      "No new X tasks will be accepted. Files, records and the auth source are kept.",
    "当前应用不支持重新启用，请重启后重试":
      "This app version cannot re-enable the plugin. Restart and try again.",
    "停用后，抖音、TikTok 和 YouTube 面板将关闭。已保存文件与记录保留，重新启用后需要逐个平台确认打开。":
      "Douyin, TikTok and YouTube panels will close. Saved files and records are kept; after re-enabling, confirm each platform again to open it.",
    "仅删除本地插件包并关闭相关平台面板，不删除媒体文件、账号和任务记录。":
      "Only the local plugin package is deleted and the related platform panels close. Media files, accounts and task records are kept.",
    "正在确认平台面板状态…": "Checking platform panel status…",
    [`下载插件超时。请检查网络后重试，或使用“手动导入插件”。${kn["zh-CN"]}`]: `Plugin download timed out. Check your network and retry, or use "Import plugin manually". ${kn["en-US"]}`,
    "ZIP 不是 视频下载工具 当前支持的 yt-dlp 2026.10.26 版本。请使用上方“下载指定版本 ZIP”重新下载。":
      'This ZIP is not the yt-dlp 2026.10.26 version Video Download Tool supports. Download it again with "Download pinned ZIP" above.',
    "选择的文件不是结构合法的 ZIP。请重新下载后再选择。":
      "The selected file is not a valid ZIP. Download it again and choose it once more.",
  },
  Ib = {
    "Telegram 尚未登录，请先在本页完成登录":
      "Not signed in to Telegram. Sign in on this page first.",
    "Telegram 会话已失效，请重新登录 Telegram":
      "Your Telegram session expired. Sign in to Telegram again.",
    "无法访问该频道 / 群组，请确认当前账号已加入且链接有效":
      "Cannot access this channel / group. Make sure your account has joined it and the link is valid.",
    "该来源开启了内容保护，Telegram 不允许下载其中的媒体":
      "This source has content protection on, so Telegram does not allow downloading its media.",
    "该媒体需先用 Stars 解锁，解锁后重新解析即可下载":
      "Unlock this media with Stars first, then resolve again to download it.",
    "该消息已被删除，刷新来源后目录会同步移除":
      "This message was deleted. Refresh the source to remove it from the catalog.",
    "该来源正在同步，请等待本次同步结束后再试":
      "This source is already syncing. Wait for the sync to finish and try again.",
    "该来源还有可继续的下载批次，请先在任务中心丢弃后再删除":
      "This source still has resumable download batches. Discard them in Tasks first, then remove the source.",
    "目录已更新，请重新选择后再提交":
      "The catalog has been updated. Select again and resubmit.",
    "目录已更新，请重新加载本页":
      "The catalog has been updated. Reload this page.",
    "一次选择的条目过多，请分批下载":
      "Too many items selected at once. Download in smaller batches.",
    "该批次属于另一个 Telegram 账号":
      "This batch belongs to a different Telegram account.",
    "该批次已无法继续，请重新发起下载":
      "This batch can no longer be resumed. Start the download again.",
    "Telegram 组件暂时不可用，请稍后再试":
      "The Telegram component is temporarily unavailable. Try again later.",
    "媒体地址已过期，请刷新来源后重试":
      "The media link has expired. Refresh the source and try again.",
    "磁盘空间不足，请清理后重试":
      "Not enough disk space. Free up space and try again.",
    "同步任务已中断，请重新点击「刷新」重试":
      "The sync task was interrupted. Click Refresh to try again.",
    "保存路径不安全，已拒绝写入该文件":
      "The save path is unsafe, so writing this file was refused.",
    "下载该媒体时出错，可在 设置 · 诊断 查看日志":
      "Could not download this media. See the log in Settings · Diagnostics.",
    "Telegram 拒绝了该媒体的下载请求，请刷新来源后重试":
      "Telegram rejected the download request for this media. Refresh the source and try again.",
    "该功能需要先启用 视频下载工具": "This feature requires 视频下载工具 to be enabled first",
    "Telegram 媒体下载失败（详见后台日志）":
      "Telegram media download failed (see the background log).",
  },
  Db = {
    "单个 Post": "Single post",
    主页媒体: "Profile media",
    书签: "Bookmarks",
    搜索: "Search",
    我的书签: "My bookmarks",
    我的喜欢: "My likes",
    保存并继续: "Save and continue",
    "X 来源": "X source",
    输入搜索关键词: "Enter search keywords",
    "需要 X 账号": "X account required",
    "下载前需要可用的 X Cookie。":
      "A working X cookie is required before downloading.",
    "设置 X 账号": "Set up X account",
    扫描内容: "Scan content",
    "扫描全部（最多 5000 条）": "Scan all (up to 5000)",
    来源与范围: "Source & Scope",
    "按 Post 选择": "Select by Post",
    "没有找到符合条件的媒体 Post。": "No media posts match.",
    "创建任务中…": "Creating task…",
    "下载所选 Post": "Download selected posts",
    "检查 X 账号": "Check X account",
    打开网络诊断: "Open network check",
    "粘贴 X 链接，": "Paste an X link, ",
    "马上开始。": "start right away.",
    "单个 Post 一键下载；主页媒体、喜欢、书签、List 与搜索先扫描，再按 Post 选择。":
      "Download a single post in one click. Profile media, likes, bookmarks, lists and search are scanned first, then you select by post.",
    "无文字 Post": "Post without text",
    "扫描全部可能耗时较长，并可能触发 X 的请求频率限制。最多扫描 5000 条 Post，是否继续？":
      "Scanning everything can take a long time and may hit X rate limits. Up to 5000 posts will be scanned. Continue?",
    "X 操作失败，请稍后重试": "X operation failed. Try again later.",
    "请至少选择一条 Post": "Select at least one post.",
    请先修正或重试浏览器来源设置:
      "Fix or retry the browser source settings first.",
  },
  Mb = {
    ...Ib,
    ...Db,
    ...Lb,
    "批量扫描频道 / 播放列表": "Scan channels / playlists in batch",
    "勾选需要的视频 / Shorts": "Select the videos / Shorts you need",
    "批量处理视频 / MP3 / 字幕": "Process videos / MP3 / subtitles in batch",
  },
  Ob = {
    关闭: "Close",
    前往: "Go",
    查看详情: "View details",
    "没有可重试的操作，请重新触发原操作":
      "Nothing to retry. Trigger the action again.",
    前往激活: "Activate",
    登录抖音: "Sign in to Douyin",
    需要重新登录抖音: "Sign in to Douyin again",
    "批量任务需要先启用 视频下载工具": "Batch tasks require 视频下载工具 to be enabled first",
    "同步功能需要先启用 视频下载工具": "Sync requires 视频下载工具 to be enabled first",
    "该功能需要先启用 视频下载工具": "This feature requires 视频下载工具 to be enabled first",
    "标准版同时只能进行一个下载任务，激活内测版可同时进行多个任务":
      "Standard runs one download task at a time. Activate Beta to run several at once.",
    "内测服务未运行，暂按标准版处理：同时只能进行一个任务":
      "Beta service is not running; treated as Standard for now: one task at a time.",
    "Telegram 会话失效或无访问权限，请在 Telegram 页重新登录":
      "Telegram session expired or access denied. Sign in again on the Telegram page.",
    "请求过于频繁，请稍后再试": "Too many requests. Try again later.",
    "网络连接异常，请检查网络后重试":
      "Network error. Check your connection and retry.",
    该链接暂不支持: "This link is not supported",
    "后端处理失败，请稍后再试":
      "The service failed to process this. Try again later.",
    操作失败: "Operation failed",
    尚未登录抖音: "Not signed in to Douyin",
    登录: "Sign in",
    知道了: "Got it",
    首次使用提示: "First-run tips",
    关闭首次使用提示: "Close first-run tips",
    无法保存引导完成状态: "Could not save the intro as completed",
    "我已知晓，不再提示": "Got it, do not show again",
    关闭提示并不再显示: "Close and do not show again",
    已复制: "Copied",
  },
  $b = { base: _b, download: Eb, library: Ab, platforms: Mb, system: Ob },
  uc = Object.assign({}, ...Object.values($b));
function Qt(e) {
  return (t, n) =>
    e === "en-US" ? (n ?? (Object.hasOwn(uc, t) ? uc[t] : t)) : t;
}
function F() {
  const e = _((t) => t.uiLanguage);
  return d.useMemo(() => Qt(e), [e]);
}
function Tt(e, t, n = `${t}s`) {
  return Number(e) === 1 ? t : n;
}
function Ub(e, t) {
  if (!e.every((r) => r === e[0])) return "custom";
  const n = e[0] || (t ? "default" : "all");
  return n === "0"
    ? "all"
    : ["all", "default", "50", "200"].includes(n)
      ? n
      : "custom";
}
function Id({ values: e, onChange: t, disabled: n = !1, inherit: r = !1 }) {
  const o = F(),
    [a, i] = d.useState(!1),
    l = a ? "custom" : Ub(e, r);
  return s.jsxs("label", {
    className: "mb-3 flex flex-wrap items-center gap-3 text-xs text-muted",
    children: [
      o("处理范围", "Range"),
      s.jsxs("select", {
        className: "ui-input ui-input-sm",
        "aria-label": o("处理范围", "Range"),
        value: l,
        disabled: n,
        onChange: (c) => {
          if (n) return;
          const u = c.target.value;
          (i(u === "custom"),
            u !== "custom" &&
              t(u === "all" ? (r ? "0" : "") : u === "default" ? "" : u));
        },
        children: [
          r && s.jsx("option", { value: "default", children: o("跟随全局") }),
          s.jsx("option", { value: "all", children: o("全部", "All") }),
          s.jsx("option", {
            value: "50",
            children: o("最近 50 条", "Latest 50"),
          }),
          s.jsx("option", {
            value: "200",
            children: o("最近 200 条", "Latest 200"),
          }),
          s.jsx("option", { value: "custom", children: o("自定义", "Custom") }),
        ],
      }),
    ],
  });
}
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Dd = (...e) =>
  e
    .filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n)
    .join(" ")
    .trim();
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fb = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const zb = (e) =>
  e.replace(/^([A-Z])|[\s-_]+(\w)/g, (t, n, r) =>
    r ? r.toUpperCase() : n.toLowerCase(),
  );
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const dc = (e) => {
  const t = zb(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var ra = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bb = (e) => {
    for (const t in e)
      if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
    return !1;
  },
  Wb = d.createContext({}),
  Hb = () => d.useContext(Wb),
  Yb = d.forwardRef(
    (
      {
        color: e,
        size: t,
        strokeWidth: n,
        absoluteStrokeWidth: r,
        className: o = "",
        children: a,
        iconNode: i,
        ...l
      },
      c,
    ) => {
      const {
          size: u = 24,
          strokeWidth: f = 2,
          absoluteStrokeWidth: h = !1,
          color: m = "currentColor",
          className: g = "",
        } = Hb() ?? {},
        b = (r ?? h) ? (Number(n ?? f) * 24) / Number(t ?? u) : (n ?? f);
      return d.createElement(
        "svg",
        {
          ref: c,
          ...ra,
          width: t ?? u ?? ra.width,
          height: t ?? u ?? ra.height,
          stroke: e ?? m,
          strokeWidth: b,
          className: Dd("lucide", g, o),
          ...(!a && !Bb(l) && { "aria-hidden": "true" }),
          ...l,
        },
        [
          ...i.map(([p, y]) => d.createElement(p, y)),
          ...(Array.isArray(a) ? a : [a]),
        ],
      );
    },
  );
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const E = (e, t) => {
  const n = d.forwardRef(({ className: r, ...o }, a) =>
    d.createElement(Yb, {
      ref: a,
      iconNode: t,
      className: Dd(`lucide-${Fb(dc(e))}`, `lucide-${e}`, r),
      ...o,
    }),
  );
  return ((n.displayName = dc(e)), n);
};
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Vb = [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse",
      },
    ],
  ],
  qb = E("activity", Vb);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xb = [
    [
      "rect",
      { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" },
    ],
    ["path", { d: "M10 4v4", key: "pp8u80" }],
    ["path", { d: "M2 8h20", key: "d11cs7" }],
    ["path", { d: "M6 4v4", key: "1svtjw" }],
  ],
  Gb = E("app-window", Xb);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Jb = [
    [
      "rect",
      { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" },
    ],
    ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
    ["path", { d: "M10 12h4", key: "a56b0p" }],
  ],
  Md = E("archive", Jb);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Kb = [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }],
  ],
  Qb = E("arrow-left", Kb);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zb = [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }],
  ],
  Ai = E("arrow-up-right", Zb);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ex = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }],
  ],
  tx = E("ban", ex);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nx = [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    ["path", { d: "M22 8c0-2.3-.8-4.3-2-6", key: "5bb3ad" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi",
      },
    ],
    ["path", { d: "M4 2C2.8 3.7 2 5.7 2 8", key: "tap9e0" }],
  ],
  rx = E("bell-ring", nx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ox = [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi",
      },
    ],
  ],
  sx = E("bell", ox);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ax = [
    [
      "path",
      {
        d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
        key: "oz39mx",
      },
    ],
  ],
  Ja = E("bookmark", ax);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ix = [
    [
      "rect",
      {
        width: "18",
        height: "14",
        x: "3",
        y: "5",
        rx: "2",
        ry: "2",
        key: "12ruh7",
      },
    ],
    ["path", { d: "M7 15h4M15 15h2M7 11h2M13 11h4", key: "1ueiar" }],
  ],
  Od = E("captions", ix);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const lx = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  bt = E("check", lx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cx = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]],
  ux = E("chevron-down", cx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const dx = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
  Li = E("chevron-right", dx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fx = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]],
  hx = E("chevron-up", fx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const mx = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
  ],
  Sn = E("circle-alert", mx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const px = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "10", x2: "10", y1: "15", y2: "9", key: "c1nkhi" }],
    ["line", { x1: "14", x2: "14", y1: "15", y2: "9", key: "h65svq" }],
  ],
  gx = E("circle-pause", px);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const yx = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }],
  ],
  bx = E("circle-slash", yx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const xx = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }],
  ],
  vx = E("circle-x", xx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const wx = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
  ],
  ar = E("clock", wx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const kx = [
    [
      "rect",
      {
        width: "14",
        height: "14",
        x: "8",
        y: "8",
        rx: "2",
        ry: "2",
        key: "17jyea",
      },
    ],
    [
      "path",
      {
        d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
        key: "zix9uf",
      },
    ],
  ],
  to = E("copy", kx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Sx = [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }],
  ],
  ir = E("download", Sx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _x = [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }],
  ],
  Tx = E("ellipsis", _x);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Cx = [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    [
      "path",
      {
        d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        key: "a6xqqp",
      },
    ],
  ],
  $d = E("external-link", Cx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const jx = [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M12 18v-6", key: "17g6i2" }],
    ["path", { d: "m9 15 3 3 3-3", key: "1npd3o" }],
  ],
  Ex = E("file-down", jx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nx = [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }],
  ],
  fc = E("file-text", Nx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Px = [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ],
  Rx = E("file", Px);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ax = [
    [
      "rect",
      { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
    ],
    ["path", { d: "M7 3v18", key: "bbkbws" }],
    ["path", { d: "M3 7.5h4", key: "zfgn84" }],
    ["path", { d: "M3 12h18", key: "1i2n21" }],
    ["path", { d: "M3 16.5h4", key: "1230mu" }],
    ["path", { d: "M17 3v18", key: "in4fa5" }],
    ["path", { d: "M17 7.5h4", key: "myr1c1" }],
    ["path", { d: "M17 16.5h4", key: "go4c1d" }],
  ],
  at = E("film", Ax);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lx = [
    [
      "path",
      {
        d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
        key: "usdka0",
      },
    ],
  ],
  Ix = E("folder-open", Lx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Dx = [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360",
      },
    ],
  ],
  Ud = E("folder", Dx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Mx = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
    ],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ],
  Ox = E("globe", Mx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $x = [
    [
      "path",
      { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
    ],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }],
  ],
  Ux = E("history", $x);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fx = [
    ["path", { d: "M5 22h14", key: "ehvnwv" }],
    ["path", { d: "M5 2h14", key: "pdyrp9" }],
    [
      "path",
      {
        d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22",
        key: "1d314k",
      },
    ],
    [
      "path",
      {
        d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2",
        key: "1vvvr6",
      },
    ],
  ],
  zx = E("hourglass", Fx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bx = [
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
    ["path", { d: "M10.41 10.41a2 2 0 1 1-2.83-2.83", key: "1bzlo9" }],
    ["line", { x1: "13.5", x2: "6", y1: "13.5", y2: "21", key: "1q0aeu" }],
    ["line", { x1: "18", x2: "21", y1: "12", y2: "15", key: "5mozeu" }],
    [
      "path",
      {
        d: "M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59",
        key: "mmje98",
      },
    ],
    ["path", { d: "M21 15V5a2 2 0 0 0-2-2H9", key: "43el77" }],
  ],
  Wx = E("image-off", Bx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Hx = [
    [
      "path",
      { d: "m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16", key: "9kzy35" },
    ],
    [
      "path",
      {
        d: "M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2",
        key: "1t0f0t",
      },
    ],
    [
      "circle",
      { cx: "13", cy: "7", r: "1", fill: "currentColor", key: "1obus6" },
    ],
    [
      "rect",
      { x: "8", y: "2", width: "14", height: "14", rx: "2", key: "1gvhby" },
    ],
  ],
  Xo = E("images", Hx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Yx = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }],
  ],
  Ii = E("info", Yx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Vx = [
    [
      "path",
      {
        d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
        key: "1s6t7t",
      },
    ],
    [
      "circle",
      { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" },
    ],
  ],
  Di = E("key-round", Vx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qx = [
    ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
    ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
    ["path", { d: "M2 5h12", key: "or177f" }],
    ["path", { d: "M7 2h1", key: "1t2jsx" }],
    ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
    ["path", { d: "M14 18h6", key: "1m8k6r" }],
  ],
  Xx = E("languages", qx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Gx = [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo",
      },
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc",
      },
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6",
      },
    ],
  ],
  Sr = E("layers", Gx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Jx = [
    [
      "path",
      {
        d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
        key: "1cjeqo",
      },
    ],
    [
      "path",
      {
        d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
        key: "19qd67",
      },
    ],
  ],
  Kx = E("link", Jx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Qx = [
    ["path", { d: "M16 5H3", key: "m91uny" }],
    ["path", { d: "M11 12H3", key: "51ecnj" }],
    ["path", { d: "M16 19H3", key: "zzsher" }],
    ["path", { d: "M18 9v6", key: "1twb98" }],
    ["path", { d: "M21 12h-6", key: "bt1uis" }],
  ],
  Zx = E("list-plus", Qx);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ev = [
    ["path", { d: "M3 5h.01", key: "18ugdj" }],
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M3 19h.01", key: "noohij" }],
    ["path", { d: "M8 5h13", key: "1pao27" }],
    ["path", { d: "M8 12h13", key: "1za7za" }],
    ["path", { d: "M8 19h13", key: "m83p4d" }],
  ],
  no = E("list", ev);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const tv = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  Kn = E("loader-circle", tv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nv = [
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m16.2 7.8 2.9-2.9", key: "r700ao" }],
    ["path", { d: "M18 12h4", key: "wj9ykh" }],
    ["path", { d: "m16.2 16.2 2.9 2.9", key: "1bxg5t" }],
    ["path", { d: "M12 18v4", key: "jadmvz" }],
    ["path", { d: "m4.9 19.1 2.9-2.9", key: "bwix9q" }],
    ["path", { d: "M2 12h4", key: "j09sii" }],
    ["path", { d: "m4.9 4.9 2.9 2.9", key: "giyufr" }],
  ],
  rv = E("loader", nv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ov = [
    ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
    [
      "rect",
      { x: "3", y: "10", width: "18", height: "12", rx: "2", key: "6s8ecr" },
    ],
    ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }],
  ],
  sv = E("lock-keyhole", ov);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const av = [
    [
      "rect",
      {
        width: "18",
        height: "11",
        x: "3",
        y: "11",
        rx: "2",
        ry: "2",
        key: "1w4ew1",
      },
    ],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
  ],
  Fd = E("lock", av);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const iv = [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p",
      },
    ],
  ],
  lv = E("message-square", iv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cv = [
    ["path", { d: "M18 5h4", key: "1lhgn2" }],
    ["path", { d: "M20 3v4", key: "1olli1" }],
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
        key: "kfwtm",
      },
    ],
  ],
  uv = E("moon-star", cv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const dv = [
    ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
    ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
  ],
  Bn = E("music", dv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fv = [
    [
      "rect",
      { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" },
    ],
    [
      "rect",
      { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" },
    ],
  ],
  hv = E("pause", fv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const mv = [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1",
      },
    ],
  ],
  zd = E("play", mv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pv = [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }],
  ],
  gv = E("power", pv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const yv = [
    [
      "path",
      {
        d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
        key: "w46dr5",
      },
    ],
  ],
  bv = E("puzzle", yv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const xv = [
    ["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478", key: "1fwjs5" }],
    ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134", key: "ehdyv1" }],
    ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134", key: "1q22gi" }],
    ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478", key: "r2q7qm" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ],
  Bd = E("radio", xv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const vv = [
    [
      "path",
      {
        d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
        key: "v9h5vc",
      },
    ],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    [
      "path",
      {
        d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
        key: "3uifl3",
      },
    ],
    ["path", { d: "M8 16H3v5", key: "1cv678" }],
  ],
  wv = E("refresh-cw", vv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const kv = [
    ["path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5", key: "qeys4" }],
    [
      "path",
      {
        d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",
        key: "u4xsad",
      },
    ],
    [
      "path",
      {
        d: "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",
        key: "676m9",
      },
    ],
    [
      "path",
      { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05", key: "92ym6u" },
    ],
  ],
  Wd = E("rocket", kv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Sv = [
    [
      "path",
      { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
    ],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ],
  _v = E("rotate-ccw", Sv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Tv = [
    [
      "path",
      { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" },
    ],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ],
  gs = E("rotate-cw", Tv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Cv = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ],
  jv = E("search", Cv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ev = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  Hd = E("send", Ev);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nv = [
    [
      "path",
      {
        d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
        key: "1i5ecw",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ],
  Pv = E("settings", Nv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Rv = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y",
      },
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
  ],
  Av = E("shield-check", Rv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lv = [
    ["path", { d: "M10 5H3", key: "1qgfaw" }],
    ["path", { d: "M12 19H3", key: "yhmn1j" }],
    ["path", { d: "M14 3v4", key: "1sua03" }],
    ["path", { d: "M16 17v4", key: "1q0r14" }],
    ["path", { d: "M21 12h-9", key: "1o4lsq" }],
    ["path", { d: "M21 19h-5", key: "1rlt1p" }],
    ["path", { d: "M21 5h-7", key: "1oszz2" }],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M8 12H3", key: "a7s4jb" }],
  ],
  Yd = E("sliders-horizontal", Lv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Iv = [
    [
      "rect",
      { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" },
    ],
    [
      "path",
      {
        d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",
        key: "kmsa83",
      },
    ],
  ],
  Vd = E("square-play", Iv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Dv = [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
  ],
  Mv = E("sun", Dv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ov = [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }],
  ],
  qd = E("trash-2", Ov);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $v = [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq",
      },
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }],
  ],
  ys = E("triangle-alert", $v);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Uv = [
    ["path", { d: "M10 15H6a4 4 0 0 0-4 4v2", key: "1nfge6" }],
    ["path", { d: "m14.305 16.53.923-.382", key: "1itpsq" }],
    ["path", { d: "m15.228 13.852-.923-.383", key: "eplpkm" }],
    ["path", { d: "m16.852 12.228-.383-.923", key: "13v3q0" }],
    ["path", { d: "m16.852 17.772-.383.924", key: "1i8mnm" }],
    ["path", { d: "m19.148 12.228.383-.923", key: "1q8j1v" }],
    ["path", { d: "m19.53 18.696-.382-.924", key: "vk1qj3" }],
    ["path", { d: "m20.772 13.852.924-.383", key: "n880s0" }],
    ["path", { d: "m20.772 16.148.924.383", key: "1g6xey" }],
    ["circle", { cx: "18", cy: "15", r: "3", key: "gjjjvw" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ],
  hc = E("user-cog", Uv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fv = [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }],
  ],
  Ka = E("user-round", Fv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const zv = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ],
  Xd = E("users", zv);
/**
 * @license lucide-react v1.11.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bv = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  Ct = E("x", Bv);
function Xr({ children: e, actions: t, error: n = !1 }) {
  return s.jsxs("div", {
    className: `gate-bar ${n ? "gate-bar-error" : ""}`,
    role: n ? "alert" : "status",
    children: [
      s.jsx(Ii, { size: 16, className: "shrink-0" }),
      s.jsx("div", { className: "min-w-0 flex-1", children: e }),
      t && s.jsx("div", { className: "gate-bar-actions", children: t }),
    ],
  });
}
const Wv = {
  original: "Original (try platform source)",
  highest: "Highest playback quality (default)",
  "1440p": "1440p (2K)",
  "1080p": "1080p",
  "720p": "720p",
  "540p": "540p",
  "480p": "480p",
  "360p": "360p",
  lowest: "Lowest quality (smaller files)",
};
function Hv(e, t) {
  var n;
  return t
    ? (Wv[e] ?? e)
    : (((n = Td.find((r) => r.value === e)) == null ? void 0 : n.label) ?? e);
}
function sA(e, t) {
  switch (e) {
    case "original":
      return t(
        "额外查找抖音提供的源版本。平台可能已处理过视频。能比较大小时优先保存较大文件，源版本不可用时保存播放版本。",
        "Checks for a Douyin source version, which the platform may have processed. Prefers the larger file when sizes are known and saves the playback version if the source is unavailable.",
      );
    case "highest":
      return t(
        "从平台提供的播放版本中选择最高画质。",
        "Selects the highest quality among the available playback versions.",
      );
    case "lowest":
      return t(
        "优先选择较低画质，节省下载流量。",
        "Prefers lower quality to reduce data usage.",
      );
    default:
      return t(
        "抖音没有所选分辨率时，使用最接近的一档。",
        "If the selected resolution is unavailable on Douyin, the closest one is used.",
      );
  }
}
var Le =
    globalThis != null && globalThis.document ? d.useLayoutEffect : () => {},
  Yv = Object.defineProperty,
  lr = (e, t) => Yv(e, "name", { value: t, configurable: !0 }),
  Gd = !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  );
function Ie(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return lr(function (o) {
    if ((e == null || e(o), n === !1 || !o || !o.defaultPrevented))
      return t == null ? void 0 : t(o);
  }, "handleEvent");
}
lr(Ie, "composeEventHandlers");
function Vv(e) {
  var t;
  if (!Gd) throw new Error("Cannot access window outside of the DOM");
  return (
    ((t = e == null ? void 0 : e.ownerDocument) == null
      ? void 0
      : t.defaultView) ?? window
  );
}
lr(Vv, "getOwnerWindow");
function Qa(e) {
  if (!Gd) throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
lr(Qa, "getOwnerDocument");
function Jd(e, t = !1) {
  const { activeElement: n } = Qa(e);
  if (!(n != null && n.nodeName)) return null;
  if (Kd(n) && n.contentDocument) return Jd(n.contentDocument.body, t);
  if (t) {
    const r = n.getAttribute("aria-activedescendant");
    if (r) {
      const o = Qa(n).getElementById(r);
      if (o) return o;
    }
  }
  return n;
}
lr(Jd, "getActiveElement");
function Kd(e) {
  return e.tagName === "IFRAME";
}
lr(Kd, "isFrame");
var qv = Object.defineProperty,
  Mi = (e, t) => qv(e, "name", { value: t, configurable: !0 });
function Za(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
Mi(Za, "setRef");
function Qd(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((o) => {
      const a = Za(o, t);
      return (!n && typeof a == "function" && (n = !0), a);
    });
    if (n)
      return () => {
        for (let o = 0; o < r.length; o++) {
          const a = r[o];
          typeof a == "function" ? a() : Za(e[o], null);
        }
      };
  };
}
Mi(Qd, "composeRefs");
function Qe(...e) {
  return d.useCallback(Qd(...e), e);
}
Mi(Qe, "useComposedRefs");
var Xv = Object.defineProperty,
  Fe = (e, t) => Xv(e, "name", { value: t, configurable: !0 });
function Gv(e, t) {
  const n = d.createContext(t);
  n.displayName = e + "Context";
  const r = Fe((a) => {
    const { children: i, ...l } = a,
      c = d.useMemo(() => l, Object.values(l));
    return s.jsx(n.Provider, { value: c, children: i });
  }, "Provider");
  r.displayName = e + "Provider";
  function o(a, i = {}) {
    const { optional: l = !1 } = i,
      c = d.useContext(n);
    if (c) return c;
    if (t !== void 0) return t;
    if (!l) throw new Error(`\`${a}\` must be used within \`${e}\``);
  }
  return (Fe(o, "useContext"), [r, o]);
}
Fe(Gv, "createContext");
function bs(e, t = []) {
  let n = [];
  function r(a, i) {
    const l = d.createContext(i);
    l.displayName = a + "Context";
    const c = n.length;
    n = [...n, i];
    const u = Fe((h) => {
      var x;
      const { scope: m, children: g, ...b } = h,
        p = ((x = m == null ? void 0 : m[e]) == null ? void 0 : x[c]) || l,
        y = d.useMemo(() => b, Object.values(b));
      return s.jsx(p.Provider, { value: y, children: g });
    }, "Provider");
    u.displayName = a + "Provider";
    function f(h, m, g = {}) {
      var x;
      const { optional: b = !1 } = g,
        p = ((x = m == null ? void 0 : m[e]) == null ? void 0 : x[c]) || l,
        y = d.useContext(p);
      if (y) return y;
      if (i !== void 0) return i;
      if (!b) throw new Error(`\`${h}\` must be used within \`${a}\``);
    }
    return (Fe(f, "useContext"), [u, f]);
  }
  Fe(r, "createContext");
  const o = Fe(() => {
    const a = n.map((i) => d.createContext(i));
    return Fe(function (l) {
      const c = (l == null ? void 0 : l[e]) || a;
      return d.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: c } }), [l, c]);
    }, "useScope");
  }, "createScope");
  return ((o.scopeName = e), [r, Zd(o, ...t)]);
}
Fe(bs, "createContextScope");
function Zd(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = Fe(() => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return Fe(function (a) {
      const i = r.reduce((l, { useScope: c, scopeName: u }) => {
        const h = c(a)[`__scope${u}`];
        return { ...l, ...h };
      }, {});
      return d.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    }, "useComposedScopes");
  }, "createScope");
  return ((n.scopeName = t.scopeName), n);
}
Fe(Zd, "composeContextScopes");
var Jv = Object.defineProperty,
  Oe = (e, t) => Jv(e, "name", { value: t, configurable: !0 });
function xs(e) {
  const t = d.forwardRef((n, r) => {
    let { children: o, ...a } = n,
      i = null,
      l = !1;
    const c = [];
    ((o = sf(o)),
      d.Children.forEach(o, (m) => {
        var g;
        if (rf(m)) {
          l = !0;
          const b = m;
          let p = "child" in b.props ? b.props.child : b.props.children;
          for (; Oi(p) && typeof Go == "function";) p = Go(p._payload);
          ((i = Qv(b, p)),
            c.push(
              (g = i == null ? void 0 : i.props) == null ? void 0 : g.children,
            ));
        } else c.push(m);
      }),
      i
        ? (i = d.cloneElement(i, void 0, c))
        : !l && d.Children.count(o) === 1 && d.isValidElement(o) && (i = o));
    const u = i ? nf(i) : void 0,
      f = Qe(r, u);
    if (!i) {
      if (o || o === 0) throw new Error(l ? tw(e) : ew(e));
      return o;
    }
    const h = tf(a, i.props ?? {});
    return (i.type !== d.Fragment && (h.ref = r ? f : u), d.cloneElement(i, h));
  });
  return ((t.displayName = `${e}.Slot`), t);
}
Oe(xs, "createSlot");
var ef = Symbol.for("radix.slottable");
function Kv(e) {
  const t = Oe(
    (n) => ("child" in n ? n.children(n.child) : n.children),
    "Slottable",
  );
  return ((t.displayName = `${e}.Slottable`), (t.__radixId = ef), t);
}
Oe(Kv, "createSlottable");
var Qv = Oe(
  (e, t) =>
    "child" in e.props
      ? d.isValidElement(t)
        ? d.cloneElement(t, void 0, e.props.children(t.props.children))
        : null
      : d.isValidElement(t)
        ? t
        : null,
  "getSlottableElementFromSlottable",
);
function tf(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r],
      a = t[r];
    /^on[A-Z]/.test(r)
      ? o && a
        ? (n[r] = (...l) => {
            const c = a(...l);
            return (o(...l), c);
          })
        : o && (n[r] = o)
      : r === "style"
        ? (n[r] = { ...o, ...a })
        : r === "className"
          ? (n[r] = [o, a].filter(Boolean).join(" "))
          : r === "aria-describedby" && (n[r] = af(a, o));
  }
  return { ...e, ...n };
}
Oe(tf, "mergeProps");
function nf(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
Oe(nf, "getElementRef");
function rf(e) {
  return (
    d.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === ef
  );
}
Oe(rf, "isSlottable");
var Zv = Symbol.for("react.lazy");
function Oi(e) {
  return (
    e != null &&
    typeof e == "object" &&
    "$$typeof" in e &&
    e.$$typeof === Zv &&
    "_payload" in e &&
    of(e._payload)
  );
}
Oe(Oi, "isLazyComponent");
function of(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
Oe(of, "isPromiseLike");
function sf(e) {
  let t = e;
  for (; Oi(t) && typeof Go == "function";) t = Go(t._payload);
  return t;
}
Oe(sf, "useUnwrappedLazy");
function af(...e) {
  const t = new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/)) r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Oe(af, "concatAriaDescribedby");
var ew = Oe(
    (e) =>
      `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    "createSlotError",
  ),
  tw = Oe(
    (e) =>
      `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    "createSlottableError",
  ),
  Go = En[" use ".trim().toString()],
  nw = Object.defineProperty,
  rw = (e, t) => nw(e, "name", { value: t, configurable: !0 }),
  ow = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  Ze = ow.reduce((e, t) => {
    const n = xs(`Primitive.${t}`),
      r = d.forwardRef((o, a) => {
        const { asChild: i, ...l } = o,
          c = i ? n : t;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          s.jsx(c, { ...l, ref: a })
        );
      });
    return ((r.displayName = `Primitive.${t}`), { ...e, [t]: r });
  }, {});
function lf(e, t) {
  e && cs.flushSync(() => e.dispatchEvent(t));
}
rw(lf, "dispatchDiscreteCustomEvent");
var sw = Object.defineProperty,
  aw = (e, t) => sw(e, "name", { value: t, configurable: !0 }),
  mc = En[" useInsertionEffect ".trim().toString()];
function _n(e) {
  const t = d.useRef(e);
  return (
    typeof mc == "function"
      ? mc(() => {
          t.current = e;
        })
      : Le(() => {
          t.current = e;
        }),
    d.useMemo(
      () =>
        (...n) => {
          var r;
          return (r = t.current) == null ? void 0 : r.call(t, ...n);
        },
      [],
    )
  );
}
aw(_n, "useCallbackRef");
var iw = Object.defineProperty,
  he = (e, t) => iw(e, "name", { value: t, configurable: !0 }),
  ei = "dismissableLayer.update",
  lw = "dismissableLayer.pointerDownOutside",
  cw = "dismissableLayer.focusOutside",
  pc,
  cf = d.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
    dismissableSurfaces: new Set(),
  }),
  uf = d.forwardRef(
    he(function (t, n) {
      const {
          disableOutsidePointerEvents: r = !1,
          deferPointerDownOutside: o = !1,
          onEscapeKeyDown: a,
          onPointerDownOutside: i,
          onFocusOutside: l,
          onInteractOutside: c,
          onDismiss: u,
          ...f
        } = t,
        h = d.useContext(cf),
        [m, g] = d.useState(null),
        b =
          (m == null ? void 0 : m.ownerDocument) ??
          (globalThis == null ? void 0 : globalThis.document),
        [, p] = d.useState({}),
        y = Qe(n, g),
        x = Array.from(h.layers),
        [w] = [...h.layersWithOutsidePointerEventsDisabled].slice(-1),
        k = w ? x.indexOf(w) : -1,
        v = m ? x.indexOf(m) : -1,
        T = h.layersWithOutsidePointerEventsDisabled.size > 0,
        C = v >= k,
        j = d.useRef(!1),
        M = ff(
          (P) => {
            (i == null || i(P),
              c == null || c(P),
              P.defaultPrevented || u == null || u());
          },
          {
            ownerDocument: b,
            deferPointerDownOutside: o,
            isDeferredPointerDownOutsideRef: j,
            dismissableSurfaces: h.dismissableSurfaces,
            shouldHandlePointerDownOutside: d.useCallback(
              (P) => {
                if (!(P instanceof Node)) return !1;
                const z = [...h.branches].some((J) => J.contains(P));
                return C && !z;
              },
              [h.branches, C],
            ),
          },
        ),
        Y = hf((P) => {
          if (o && j.current) return;
          const z = P.target;
          [...h.branches].some((te) => te.contains(z)) ||
            (l == null || l(P),
            c == null || c(P),
            P.defaultPrevented || u == null || u());
        }, b),
        $ = m ? v === x.length - 1 : !1,
        V = _n((P) => {
          P.key === "Escape" &&
            (a == null || a(P),
            !P.defaultPrevented && u && (P.preventDefault(), u()));
        });
      return (
        d.useEffect(() => {
          if ($)
            return (
              b.addEventListener("keydown", V, { capture: !0 }),
              () => b.removeEventListener("keydown", V, { capture: !0 })
            );
        }, [b, $, V]),
        d.useEffect(() => {
          if (m)
            return (
              r &&
                (h.layersWithOutsidePointerEventsDisabled.size === 0 &&
                  ((pc = b.body.style.pointerEvents),
                  (b.body.style.pointerEvents = "none")),
                h.layersWithOutsidePointerEventsDisabled.add(m)),
              h.layers.add(m),
              ti(),
              () => {
                r &&
                  (h.layersWithOutsidePointerEventsDisabled.delete(m),
                  h.layersWithOutsidePointerEventsDisabled.size === 0 &&
                    (b.body.style.pointerEvents = pc));
              }
            );
        }, [m, b, r, h]),
        d.useEffect(
          () => () => {
            m &&
              (h.layers.delete(m),
              h.layersWithOutsidePointerEventsDisabled.delete(m),
              ti());
          },
          [m, h],
        ),
        d.useEffect(() => {
          const P = he(() => p({}), "handleUpdate");
          return (
            document.addEventListener(ei, P),
            () => document.removeEventListener(ei, P)
          );
        }, []),
        s.jsx(Ze.div, {
          ...f,
          ref: y,
          style: {
            pointerEvents: T ? (C ? "auto" : "none") : void 0,
            ...t.style,
          },
          onFocusCapture: Ie(t.onFocusCapture, Y.onFocusCapture),
          onBlurCapture: Ie(t.onBlurCapture, Y.onBlurCapture),
          onPointerDownCapture: Ie(
            t.onPointerDownCapture,
            M.onPointerDownCapture,
          ),
        })
      );
    }, "DismissableLayer"),
  );
function df() {
  const e = d.useContext(cf),
    [t, n] = d.useState(null);
  return (
    d.useEffect(() => {
      if (t)
        return (
          e.dismissableSurfaces.add(t),
          () => {
            e.dismissableSurfaces.delete(t);
          }
        );
    }, [t, e.dismissableSurfaces]),
    n
  );
}
he(df, "useDismissableLayerSurface");
var uw = he(() => !0, "IS_TRUE");
function ff(e, t) {
  const {
      ownerDocument: n = globalThis == null ? void 0 : globalThis.document,
      deferPointerDownOutside: r = !1,
      isDeferredPointerDownOutsideRef: o,
      dismissableSurfaces: a,
      shouldHandlePointerDownOutside: i = uw,
    } = t,
    l = _n(e),
    c = d.useRef(!1),
    u = d.useRef(!1),
    f = d.useRef(new Map()),
    h = d.useRef(() => {});
  return (
    d.useEffect(() => {
      function m() {
        ((u.current = !1), (o.current = !1), f.current.clear());
      }
      he(m, "resetOutsideInteraction");
      function g() {
        return Array.from(f.current.values()).some(Boolean);
      }
      he(g, "isOutsideInteractionIntercepted");
      function b(k) {
        if (!u.current) return;
        const v = k.target;
        ((v instanceof Node && [...a].some((C) => C.contains(v))) ||
          f.current.set(k.type, !0),
          k.type === "click" &&
            window.setTimeout(() => {
              u.current && h.current();
            }, 0));
      }
      he(b, "handleInteractionCapture");
      function p(k) {
        u.current && f.current.set(k.type, !1);
      }
      he(p, "handleInteractionBubble");
      const y = he((k) => {
          if (k.target && !c.current) {
            let v = function () {
              n.removeEventListener("click", h.current);
              const C = g();
              (m(), C || $i(lw, l, T, { discrete: !0 }));
            };
            if (
              (he(v, "handleAndDispatchPointerDownOutsideEvent"), !i(k.target))
            ) {
              (n.removeEventListener("click", h.current),
                m(),
                (c.current = !1));
              return;
            }
            const T = { originalEvent: k };
            ((u.current = !0),
              (o.current = r && k.button === 0),
              f.current.clear(),
              !r || k.button !== 0
                ? v()
                : (n.removeEventListener("click", h.current),
                  (h.current = v),
                  n.addEventListener("click", h.current, { once: !0 })));
          } else (n.removeEventListener("click", h.current), m());
          c.current = !1;
        }, "handlePointerDown"),
        x = [
          "pointerup",
          "mousedown",
          "mouseup",
          "touchstart",
          "touchend",
          "click",
        ];
      for (const k of x)
        (n.addEventListener(k, b, !0), n.addEventListener(k, p));
      const w = window.setTimeout(() => {
        n.addEventListener("pointerdown", y);
      }, 0);
      return () => {
        (window.clearTimeout(w),
          n.removeEventListener("pointerdown", y),
          n.removeEventListener("click", h.current));
        for (const k of x)
          (n.removeEventListener(k, b, !0), n.removeEventListener(k, p));
      };
    }, [n, l, r, o, a, i]),
    { onPointerDownCapture: he(() => (c.current = !0), "onPointerDownCapture") }
  );
}
he(ff, "usePointerDownOutside");
function hf(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = _n(e),
    r = d.useRef(!1);
  return (
    d.useEffect(() => {
      const o = he((a) => {
        a.target &&
          !r.current &&
          $i(cw, n, { originalEvent: a }, { discrete: !1 });
      }, "handleFocus");
      return (
        t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
      );
    }, [t, n]),
    {
      onFocusCapture: he(() => (r.current = !0), "onFocusCapture"),
      onBlurCapture: he(() => (r.current = !1), "onBlurCapture"),
    }
  );
}
he(hf, "useFocusOutside");
function ti() {
  const e = new CustomEvent(ei);
  document.dispatchEvent(e);
}
he(ti, "dispatchUpdate");
function $i(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target,
    a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  (t && o.addEventListener(e, t, { once: !0 }),
    r ? lf(o, a) : o.dispatchEvent(a));
}
he($i, "handleAndDispatchCustomEvent");
var dw = Object.defineProperty,
  Ui = (e, t) => dw(e, "name", { value: t, configurable: !0 }),
  bo = 0,
  rt = null;
function fw(e) {
  return (vs(), e.children);
}
Ui(fw, "FocusGuards");
function vs() {
  d.useEffect(() => {
    rt || (rt = { start: ni(), end: ni() });
    const { start: e, end: t } = rt;
    return (
      document.body.firstElementChild !== e &&
        document.body.insertAdjacentElement("afterbegin", e),
      document.body.lastElementChild !== t &&
        document.body.insertAdjacentElement("beforeend", t),
      bo++,
      () => {
        (bo === 1 &&
          (rt == null || rt.start.remove(),
          rt == null || rt.end.remove(),
          (rt = null)),
          (bo = Math.max(0, bo - 1)));
      }
    );
  }, []);
}
Ui(vs, "useFocusGuards");
function ni() {
  const e = document.createElement("span");
  return (
    e.setAttribute("data-radix-focus-guard", ""),
    (e.tabIndex = 0),
    (e.style.outline = "none"),
    (e.style.opacity = "0"),
    (e.style.position = "fixed"),
    (e.style.pointerEvents = "none"),
    e
  );
}
Ui(ni, "createFocusGuard");
var hw = Object.defineProperty,
  ce = (e, t) => hw(e, "name", { value: t, configurable: !0 }),
  oa = "focusScope.autoFocusOnMount",
  sa = "focusScope.autoFocusOnUnmount",
  gc = { bubbles: !1, cancelable: !0 },
  mf = d.forwardRef(
    ce(function (t, n) {
      const {
          loop: r = !1,
          trapped: o = !1,
          branches: a,
          onMountAutoFocus: i,
          onUnmountAutoFocus: l,
          ...c
        } = t,
        [u, f] = d.useState(null),
        h = _n(i),
        m = _n(l),
        g = d.useRef(null),
        b = Qe(n, f),
        p = d.useRef(a);
      d.useEffect(() => {
        p.current = a;
      });
      const y = d.useCallback(
          (k) => {
            var v;
            return k
              ? u != null && u.contains(k)
                ? !0
                : !!((v = p.current) != null && v.some((T) => T.contains(k)))
              : !1;
          },
          [u],
        ),
        x = d.useRef({
          paused: !1,
          pause() {
            this.paused = !0;
          },
          resume() {
            this.paused = !1;
          },
        }).current;
      (d.useEffect(() => {
        if (o) {
          let k = function (j) {
              if (x.paused || !u) return;
              const M = j.target;
              y(M) ? (g.current = M) : gt(g.current, { select: !0 });
            },
            v = function (j) {
              if (x.paused || !u) return;
              const M = j.relatedTarget;
              M !== null && (y(M) || gt(g.current, { select: !0 }));
            },
            T = function (j) {
              if (document.activeElement === document.body)
                for (const Y of j) Y.removedNodes.length > 0 && gt(u);
            };
          (ce(k, "handleFocusIn"),
            ce(v, "handleFocusOut"),
            ce(T, "handleMutations"),
            document.addEventListener("focusin", k),
            document.addEventListener("focusout", v));
          const C = new MutationObserver(T);
          return (
            u && C.observe(u, { childList: !0, subtree: !0 }),
            () => {
              (document.removeEventListener("focusin", k),
                document.removeEventListener("focusout", v),
                C.disconnect());
            }
          );
        }
      }, [o, u, x.paused, y]),
        d.useEffect(() => {
          if (u) {
            yc.add(x);
            const k = document.activeElement;
            if (!u.contains(k)) {
              const T = new CustomEvent(oa, gc);
              (u.addEventListener(oa, h),
                u.dispatchEvent(T),
                T.defaultPrevented ||
                  (yf(kf(Bi(u)), { select: !0 }),
                  document.activeElement === k && gt(u)));
            }
            return () => {
              u.removeEventListener(oa, h);
              const T = u.ownerDocument,
                C = CustomEvent;
              setTimeout(() => {
                const j = new C(sa, gc);
                (u.addEventListener(sa, m),
                  u.dispatchEvent(j),
                  j.defaultPrevented || gt(k ?? T.body, { select: !0 }),
                  u.removeEventListener(sa, m),
                  yc.remove(x));
              }, 0);
            };
          }
        }, [u, h, m, x]));
      const w = d.useCallback(
        (k) => {
          if ((!r && !o) || x.paused) return;
          const v = k.key === "Tab" && !k.altKey && !k.ctrlKey && !k.metaKey,
            T = document.activeElement;
          if (v && T) {
            const C = k.currentTarget,
              [j, M] = bf(C);
            j && M
              ? !k.shiftKey && T === M
                ? (k.preventDefault(), r && gt(j, { select: !0 }))
                : k.shiftKey &&
                  T === j &&
                  (k.preventDefault(), r && gt(M, { select: !0 }))
              : T === C && k.preventDefault();
          }
        },
        [r, o, x.paused],
      );
      return s.jsx(Ze.div, { tabIndex: -1, ...c, ref: b, onKeyDown: w });
    }, "FocusScope"),
  ),
  pf = d.createContext(null);
function Fi({ registry: e, children: t }) {
  return e ? s.jsx(pf.Provider, { value: e, children: t }) : t;
}
ce(Fi, "FocusScopeBranchProvider");
function zi() {
  const [e, t] = d.useState([]),
    n = d.useMemo(
      () => ({
        add: ce((r) => t((o) => (o.includes(r) ? o : [...o, r])), "add"),
        remove: ce((r) => t((o) => o.filter((a) => a !== r)), "remove"),
      }),
      [],
    );
  return { nodes: e, registry: n };
}
ce(zi, "useFocusScopeBranchRegistry");
function gf(e) {
  const t = d.useContext(pf);
  d.useEffect(() => {
    if (!(!e || !t)) return (t.add(e), () => t.remove(e));
  }, [e, t]);
}
ce(gf, "useFocusScopeBranch");
function yf(e, { select: t = !1 } = {}) {
  const n = document.activeElement;
  for (const r of e)
    if ((gt(r, { select: t }), document.activeElement !== n)) return;
}
ce(yf, "focusFirst");
function bf(e) {
  const t = Bi(e),
    n = ri(t, e),
    r = ri(t.reverse(), e);
  return [n, r];
}
ce(bf, "getTabbableEdges");
function Bi(e) {
  const t = [],
    r = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: ce((o) => {
        const a = o.tagName === "INPUT" && o.type === "hidden";
        return o.disabled || o.hidden || a
          ? NodeFilter.FILTER_SKIP
          : o.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      }, "acceptNode"),
    });
  for (; r.nextNode();) t.push(r.currentNode);
  return t;
}
ce(Bi, "getTabbableCandidates");
function ri(e, t) {
  const n =
    typeof t.checkVisibility == "function" &&
    t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of e)
    if (
      !(n ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : xf(r, { upTo: t }))
    )
      return r;
}
ce(ri, "findVisible");
function xf(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e;) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
ce(xf, "isHidden");
function vf(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
ce(vf, "isSelectableInput");
function gt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const r = (e.ownerDocument ?? document).activeElement;
    (e.focus({ preventScroll: !0 }), e !== r && vf(e) && t && e.select());
  }
}
ce(gt, "focus");
var yc = wf();
function wf() {
  let e = [];
  return {
    add(t) {
      const n = e[0];
      (t !== n && (n == null || n.pause()), (e = oi(e, t)), e.unshift(t));
    },
    remove(t) {
      var n;
      ((e = oi(e, t)), (n = e[0]) == null || n.resume());
    },
  };
}
ce(wf, "createFocusScopesStack");
function oi(e, t) {
  const n = [...e],
    r = n.indexOf(t);
  return (r !== -1 && n.splice(r, 1), n);
}
ce(oi, "arrayRemove");
function kf(e) {
  return e.filter((t) => t.tagName !== "A");
}
ce(kf, "removeLinks");
var mw = Object.defineProperty,
  pw = (e, t) => mw(e, "name", { value: t, configurable: !0 }),
  gw = En[" useId ".trim().toString()] || (() => {}),
  yw = 0;
function xn(e) {
  const [t, n] = d.useState(gw());
  return (
    Le(() => {
      e || n((r) => r ?? String(yw++));
    }, [e]),
    e || (t ? `radix-${t}` : "")
  );
}
pw(xn, "useId");
const bw = ["top", "right", "bottom", "left"],
  Xt = Math.min,
  xt = Math.max,
  Jo = Math.round,
  xo = Math.floor,
  vt = (e) => ({ x: e, y: e }),
  xw = { left: "right", right: "left", bottom: "top", top: "bottom" };
function Sf(e, t, n) {
  return xt(e, Xt(t, n));
}
function wt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Gt(e) {
  return e.split("-")[0];
}
function cr(e) {
  return e.split("-")[1];
}
function Wi(e) {
  return e === "x" ? "y" : "x";
}
function Hi(e) {
  return e === "y" ? "height" : "width";
}
function lt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Yi(e) {
  return Wi(lt(e));
}
function vw(e, t, n) {
  n === void 0 && (n = !1);
  const r = cr(e),
    o = Yi(e),
    a = Hi(o);
  let i =
    o === "x"
      ? r === (n ? "end" : "start")
        ? "right"
        : "left"
      : r === "start"
        ? "bottom"
        : "top";
  return (t.reference[a] > t.floating[a] && (i = Ko(i)), [i, Ko(i)]);
}
function ww(e) {
  const t = Ko(e);
  return [si(e), t, si(t)];
}
function si(e) {
  return e.includes("start")
    ? e.replace("start", "end")
    : e.replace("end", "start");
}
const bc = ["left", "right"],
  xc = ["right", "left"],
  kw = ["top", "bottom"],
  Sw = ["bottom", "top"];
function _w(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? (t ? xc : bc) : t ? bc : xc;
    case "left":
    case "right":
      return t ? kw : Sw;
    default:
      return [];
  }
}
function Tw(e, t, n, r) {
  const o = cr(e);
  let a = _w(Gt(e), n === "start", r);
  return (
    o && ((a = a.map((i) => i + "-" + o)), t && (a = a.concat(a.map(si)))),
    a
  );
}
function Ko(e) {
  const t = Gt(e);
  return xw[t] + e.slice(t.length);
}
function Cw(e) {
  var t, n, r, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (o = e.left) != null ? o : 0,
  };
}
function _f(e) {
  return typeof e != "number"
    ? Cw(e)
    : { top: e, right: e, bottom: e, left: e };
}
function Qo(e) {
  const { x: t, y: n, width: r, height: o } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n,
  };
}
function vc(e, t, n) {
  let { reference: r, floating: o } = e;
  const a = lt(t),
    i = Yi(t),
    l = Hi(i),
    c = Gt(t),
    u = a === "y",
    f = r.x + r.width / 2 - o.width / 2,
    h = r.y + r.height / 2 - o.height / 2,
    m = r[l] / 2 - o[l] / 2;
  let g;
  switch (c) {
    case "top":
      g = { x: f, y: r.y - o.height };
      break;
    case "bottom":
      g = { x: f, y: r.y + r.height };
      break;
    case "right":
      g = { x: r.x + r.width, y: h };
      break;
    case "left":
      g = { x: r.x - o.width, y: h };
      break;
    default:
      g = { x: r.x, y: r.y };
  }
  const b = cr(t);
  return (b && (g[i] += m * (b === "end" ? 1 : -1) * (n && u ? -1 : 1)), g);
}
async function jw(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: r, y: o, platform: a, rects: i, elements: l, strategy: c } = e,
    {
      boundary: u = "clippingAncestors",
      rootBoundary: f = "viewport",
      elementContext: h = "floating",
      altBoundary: m = !1,
      padding: g = 0,
    } = wt(t, e),
    b = _f(g),
    y = l[m ? (h === "floating" ? "reference" : "floating") : h],
    x = Qo(
      await a.getClippingRect({
        element:
          (n = await (a.isElement == null ? void 0 : a.isElement(y))) == null ||
          n
            ? y
            : y.contextElement ||
              (await (a.getDocumentElement == null
                ? void 0
                : a.getDocumentElement(l.floating))),
        boundary: u,
        rootBoundary: f,
        strategy: c,
      }),
    ),
    w =
      h === "floating"
        ? { x: r, y: o, width: i.floating.width, height: i.floating.height }
        : i.reference,
    k = await (a.getOffsetParent == null
      ? void 0
      : a.getOffsetParent(l.floating)),
    v = ((await (a.isElement == null ? void 0 : a.isElement(k))) &&
      (await (a.getScale == null ? void 0 : a.getScale(k)))) || { x: 1, y: 1 },
    T = Qo(
      a.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: l,
            rect: w,
            offsetParent: k,
            strategy: c,
          })
        : w,
    );
  return {
    top: (x.top - T.top + b.top) / v.y,
    bottom: (T.bottom - x.bottom + b.bottom) / v.y,
    left: (x.left - T.left + b.left) / v.x,
    right: (T.right - x.right + b.right) / v.x,
  };
}
const Ew = 50,
  Nw = async (e, t, n) => {
    const {
        placement: r = "bottom",
        strategy: o = "absolute",
        middleware: a = [],
        platform: i,
      } = n,
      l = i.detectOverflow ? i : { ...i, detectOverflow: jw },
      c = await (i.isRTL == null ? void 0 : i.isRTL(t));
    let u = await i.getElementRects({ reference: e, floating: t, strategy: o }),
      { x: f, y: h } = vc(u, r, c),
      m = r,
      g = 0;
    const b = {};
    for (let p = 0; p < a.length; p++) {
      const y = a[p];
      if (!y) continue;
      const { name: x, fn: w } = y,
        {
          x: k,
          y: v,
          data: T,
          reset: C,
        } = await w({
          x: f,
          y: h,
          initialPlacement: r,
          placement: m,
          strategy: o,
          middlewareData: b,
          rects: u,
          platform: l,
          elements: { reference: e, floating: t },
        });
      ((f = k ?? f),
        (h = v ?? h),
        (b[x] = { ...b[x], ...T }),
        C &&
          g < Ew &&
          (g++,
          typeof C == "object" &&
            (C.placement && (m = C.placement),
            C.rects &&
              (u =
                C.rects === !0
                  ? await i.getElementRects({
                      reference: e,
                      floating: t,
                      strategy: o,
                    })
                  : C.rects),
            ({ x: f, y: h } = vc(u, m, c))),
          (p = -1)));
    }
    return { x: f, y: h, placement: m, strategy: o, middlewareData: b };
  },
  Pw = (e) => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: n,
          y: r,
          placement: o,
          rects: a,
          platform: i,
          elements: l,
          middlewareData: c,
        } = t,
        { element: u, padding: f = 0 } = wt(e, t) || {};
      if (u == null) return {};
      const h = _f(f),
        m = { x: n, y: r },
        g = Yi(o),
        b = Hi(g),
        p = await i.getDimensions(u),
        y = g === "y",
        x = y ? "top" : "left",
        w = y ? "bottom" : "right",
        k = y ? "clientHeight" : "clientWidth",
        v = a.reference[b] + a.reference[g] - m[g] - a.floating[b],
        T = m[g] - a.reference[g],
        C = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
      let j = C ? C[k] : 0;
      (!j || !(await (i.isElement == null ? void 0 : i.isElement(C)))) &&
        (j = l.floating[k] || a.floating[b]);
      const M = v / 2 - T / 2,
        Y = j / 2 - p[b] / 2 - 1,
        $ = Xt(h[x], Y),
        V = Xt(h[w], Y),
        P = j - p[b] - V,
        z = j / 2 - p[b] / 2 + M,
        J = Sf($, z, P),
        te =
          !c.arrow &&
          cr(o) != null &&
          z !== J &&
          a.reference[b] / 2 - (z < $ ? $ : V) - p[b] / 2 < 0,
        I = te ? (z < $ ? z - $ : z - P) : 0;
      return {
        [g]: m[g] + I,
        data: {
          [g]: J,
          centerOffset: z - J - I,
          ...(te && { alignmentOffset: I }),
        },
        reset: te,
      };
    },
  }),
  Rw = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(t) {
          var n, r;
          const {
              placement: o,
              middlewareData: a,
              rects: i,
              initialPlacement: l,
              platform: c,
              elements: u,
            } = t,
            {
              mainAxis: f = !0,
              crossAxis: h = !0,
              fallbackPlacements: m,
              fallbackStrategy: g = "bestFit",
              fallbackAxisSideDirection: b = "none",
              flipAlignment: p = !0,
              ...y
            } = wt(e, t);
          if ((n = a.arrow) != null && n.alignmentOffset) return {};
          const x = Gt(o),
            w = lt(l),
            k = Gt(l) === l,
            v = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)),
            T = m || (k || !p ? [Ko(l)] : ww(l)),
            C = b !== "none";
          !m && C && T.push(...Tw(l, p, b, v));
          const j = [l, ...T],
            M = await c.detectOverflow(t, y),
            Y = [];
          let $ = ((r = a.flip) == null ? void 0 : r.overflows) || [];
          if ((f && Y.push(M[x]), h)) {
            const J = vw(o, i, v);
            Y.push(M[J[0]], M[J[1]]);
          }
          if (
            (($ = [...$, { placement: o, overflows: Y }]),
            !Y.every((J) => J <= 0))
          ) {
            var V, P;
            const J = (((V = a.flip) == null ? void 0 : V.index) || 0) + 1,
              te = j[J];
            if (
              te &&
              (!(h === "alignment" ? w !== lt(te) : !1) ||
                $.every((O) =>
                  lt(O.placement) === w ? O.overflows[0] > 0 : !0,
                ))
            )
              return {
                data: { index: J, overflows: $ },
                reset: { placement: te },
              };
            let I =
              (P = $.filter((oe) => oe.overflows[0] <= 0).sort(
                (oe, O) => oe.overflows[1] - O.overflows[1],
              )[0]) == null
                ? void 0
                : P.placement;
            if (!I)
              switch (g) {
                case "bestFit": {
                  var z;
                  const oe =
                    (z = $.filter((O) => {
                      if (C) {
                        const U = lt(O.placement);
                        return U === w || U === "y";
                      }
                      return !0;
                    })
                      .map((O) => [
                        O.placement,
                        O.overflows
                          .filter((U) => U > 0)
                          .reduce((U, ae) => U + ae, 0),
                      ])
                      .sort((O, U) => O[1] - U[1])[0]) == null
                      ? void 0
                      : z[0];
                  oe && (I = oe);
                  break;
                }
                case "initialPlacement":
                  I = l;
                  break;
              }
            if (o !== I) return { reset: { placement: I } };
          }
          return {};
        },
      }
    );
  };
function wc(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width,
  };
}
function kc(e) {
  return bw.some((t) => e[t] >= 0);
}
const Aw = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "hide",
        options: e,
        async fn(t) {
          const { rects: n, platform: r } = t,
            { strategy: o = "referenceHidden", ...a } = wt(e, t);
          switch (o) {
            case "referenceHidden": {
              const i = await r.detectOverflow(t, {
                  ...a,
                  elementContext: "reference",
                }),
                l = wc(i, n.reference);
              return {
                data: { referenceHiddenOffsets: l, referenceHidden: kc(l) },
              };
            }
            case "escaped": {
              const i = await r.detectOverflow(t, { ...a, altBoundary: !0 }),
                l = wc(i, n.floating);
              return { data: { escapedOffsets: l, escaped: kc(l) } };
            }
            default:
              return {};
          }
        },
      }
    );
  },
  Tf = new Set(["left", "top"]);
async function Lw(e, t) {
  const { placement: n, platform: r, elements: o } = e,
    a = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)),
    i = Gt(n),
    l = cr(n),
    c = lt(n) === "y",
    u = Tf.has(i) ? -1 : 1,
    f = a && c ? -1 : 1,
    h = wt(t, e);
  let {
    mainAxis: m,
    crossAxis: g,
    alignmentAxis: b,
  } = typeof h == "number"
    ? { mainAxis: h, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: h.mainAxis || 0,
        crossAxis: h.crossAxis || 0,
        alignmentAxis: h.alignmentAxis,
      };
  return (
    l && typeof b == "number" && (g = l === "end" ? b * -1 : b),
    c ? { x: g * f, y: m * u } : { x: m * u, y: g * f }
  );
}
const Iw = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var n, r;
          const { x: o, y: a, placement: i, middlewareData: l } = t,
            c = await Lw(t, e);
          return i === ((n = l.offset) == null ? void 0 : n.placement) &&
            (r = l.arrow) != null &&
            r.alignmentOffset
            ? {}
            : { x: o + c.x, y: a + c.y, data: { ...c, placement: i } };
        },
      }
    );
  },
  Dw = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: n, y: r, placement: o, platform: a } = t,
            {
              mainAxis: i = !0,
              crossAxis: l = !1,
              limiter: c = {
                fn: (w) => {
                  let { x: k, y: v } = w;
                  return { x: k, y: v };
                },
              },
              ...u
            } = wt(e, t),
            f = { x: n, y: r },
            h = await a.detectOverflow(t, u),
            m = lt(o),
            g = Wi(m);
          let b = f[g],
            p = f[m];
          const y = (w, k) =>
            Sf(
              k + h[w === "y" ? "top" : "left"],
              k,
              k - h[w === "y" ? "bottom" : "right"],
            );
          (i && (b = y(g, b)), l && (p = y(m, p)));
          const x = c.fn({ ...t, [g]: b, [m]: p });
          return {
            ...x,
            data: { x: x.x - n, y: x.y - r, enabled: { [g]: i, [m]: l } },
          };
        },
      }
    );
  },
  Mw = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(t) {
          var n, r;
          const { x: o, y: a, placement: i, rects: l, middlewareData: c } = t,
            { offset: u = 0, mainAxis: f = !0, crossAxis: h = !0 } = wt(e, t),
            m = { x: o, y: a },
            g = lt(i),
            b = Wi(g);
          let p = m[b],
            y = m[g];
          const x = wt(u, t),
            w =
              typeof x == "number"
                ? { mainAxis: x, crossAxis: 0 }
                : {
                    mainAxis: (n = x.mainAxis) != null ? n : 0,
                    crossAxis: (r = x.crossAxis) != null ? r : 0,
                  };
          if (f) {
            const T = b === "y" ? "height" : "width",
              C = l.reference[b] - l.floating[T] + w.mainAxis,
              j = l.reference[b] + l.reference[T] - w.mainAxis;
            p < C ? (p = C) : p > j && (p = j);
          }
          if (h) {
            var k, v;
            const T = b === "y" ? "width" : "height",
              C = Tf.has(Gt(i)),
              j =
                l.reference[g] -
                l.floating[T] +
                ((C && ((k = c.offset) == null ? void 0 : k[g])) || 0) +
                (C ? 0 : w.crossAxis),
              M =
                l.reference[g] +
                l.reference[T] +
                (C ? 0 : ((v = c.offset) == null ? void 0 : v[g]) || 0) -
                (C ? w.crossAxis : 0);
            y < j ? (y = j) : y > M && (y = M);
          }
          return { [b]: p, [g]: y };
        },
      }
    );
  },
  Ow = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(t) {
          const { placement: n, rects: r, platform: o, elements: a } = t,
            { apply: i = () => {}, ...l } = wt(e, t),
            c = await o.detectOverflow(t, l),
            u = Gt(n),
            f = cr(n),
            h = lt(n) === "y",
            { width: m, height: g } = r.floating;
          let b, p;
          u === "top" || u === "bottom"
            ? ((b = u),
              (p =
                f ===
                ((await (o.isRTL == null ? void 0 : o.isRTL(a.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((p = u), (b = f === "end" ? "top" : "bottom"));
          const y = g - c.top - c.bottom,
            x = m - c.left - c.right,
            w = Xt(g - c[b], y),
            k = Xt(m - c[p], x),
            v = t.middlewareData.shift,
            T = !v;
          let C = w,
            j = k;
          (v != null && v.enabled.x && (j = x),
            v != null && v.enabled.y && (C = y),
            T &&
              !f &&
              (h
                ? (j = m - 2 * xt(c.left, c.right))
                : (C = g - 2 * xt(c.top, c.bottom))),
            await i({ ...t, availableWidth: j, availableHeight: C }));
          const M = await o.getDimensions(a.floating);
          return m !== M.width || g !== M.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function ws() {
  return typeof window < "u";
}
function ur(e) {
  return Cf(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Pe(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function jt(e) {
  var t;
  return (t = (Cf(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function Cf(e) {
  return ws() ? e instanceof Node || e instanceof Pe(e).Node : !1;
}
function ut(e) {
  return ws() ? e instanceof Element || e instanceof Pe(e).Element : !1;
}
function Zt(e) {
  return ws() ? e instanceof HTMLElement || e instanceof Pe(e).HTMLElement : !1;
}
function Sc(e) {
  return !ws() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof Pe(e).ShadowRoot;
}
function ks(e) {
  const { overflow: t, overflowX: n, overflowY: r, display: o } = dt(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    o !== "inline" &&
    o !== "contents"
  );
}
function $w(e) {
  return /^(table|td|th)$/.test(ur(e));
}
function Ss(e) {
  try {
    if (e.matches(":popover-open")) return !0;
  } catch {}
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const Uw = /transform|translate|scale|rotate|perspective|filter/,
  Fw = /paint|layout|strict|content/,
  dn = (e) => !!e && e !== "none";
let aa;
function Vi(e) {
  const t = ut(e) ? dt(e) : e;
  return (
    dn(t.transform) ||
    dn(t.translate) ||
    dn(t.scale) ||
    dn(t.rotate) ||
    dn(t.perspective) ||
    (!qi() && (dn(t.backdropFilter) || dn(t.filter))) ||
    Uw.test(t.willChange || "") ||
    Fw.test(t.contain || "")
  );
}
function zw(e) {
  let t = Tn(e);
  for (; Zt(t) && !Gr(t);) {
    if (Vi(t)) return t;
    if (Ss(t)) return null;
    t = Tn(t);
  }
  return null;
}
function qi() {
  return (
    aa == null &&
      (aa =
        typeof CSS < "u" &&
        CSS.supports &&
        CSS.supports("-webkit-backdrop-filter", "none")),
    aa
  );
}
function Gr(e) {
  return /^(html|body|#document)$/.test(ur(e));
}
function dt(e) {
  return Pe(e).getComputedStyle(e);
}
function _s(e) {
  return ut(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function Tn(e) {
  if (ur(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (Sc(e) && e.host) || jt(e);
  return Sc(t) ? t.host : t;
}
function jf(e) {
  const t = Tn(e);
  return Gr(t) ? (e.ownerDocument || e).body : Zt(t) && ks(t) ? t : jf(t);
}
function Jr(e, t, n) {
  var r;
  (t === void 0 && (t = []), n === void 0 && (n = !0));
  const o = jf(e),
    a = o === ((r = e.ownerDocument) == null ? void 0 : r.body),
    i = Pe(o);
  if (a) {
    const l = ai(i);
    return t.concat(
      i,
      i.visualViewport || [],
      ks(o) ? o : [],
      l && n ? Jr(l) : [],
    );
  } else return t.concat(o, Jr(o, [], n));
}
function ai(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Ef(e) {
  const t = dt(e);
  let n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0;
  const o = Zt(e),
    a = o ? e.offsetWidth : n,
    i = o ? e.offsetHeight : r,
    l = Jo(n) !== a || Jo(r) !== i;
  return (l && ((n = a), (r = i)), { width: n, height: r, $: l });
}
function Xi(e) {
  return ut(e) ? e : e.contextElement;
}
function Hn(e) {
  const t = Xi(e);
  if (!Zt(t)) return vt(1);
  const n = t.getBoundingClientRect(),
    { width: r, height: o, $: a } = Ef(t);
  let i = (a ? Jo(n.width) : n.width) / r,
    l = (a ? Jo(n.height) : n.height) / o;
  return (
    (!i || !Number.isFinite(i)) && (i = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
    { x: i, y: l }
  );
}
const Bw = vt(0);
function Nf(e) {
  const t = Pe(e);
  return !qi() || !t.visualViewport
    ? Bw
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function Ww(e, t, n) {
  return (t === void 0 && (t = !1), !!n && t && n === Pe(e));
}
function Cn(e, t, n, r) {
  (t === void 0 && (t = !1), n === void 0 && (n = !1));
  const o = e.getBoundingClientRect(),
    a = Xi(e);
  let i = vt(1);
  t && (r ? ut(r) && (i = Hn(r)) : (i = Hn(e)));
  const l = Ww(a, n, r) ? Nf(a) : vt(0);
  let c = (o.left + l.x) / i.x,
    u = (o.top + l.y) / i.y,
    f = o.width / i.x,
    h = o.height / i.y;
  if (a && r) {
    const m = Pe(a),
      g = ut(r) ? Pe(r) : r;
    let b = m,
      p = ai(b);
    for (; p && g !== b;) {
      const y = Hn(p),
        x = p.getBoundingClientRect(),
        w = dt(p),
        k = x.left + (p.clientLeft + parseFloat(w.paddingLeft)) * y.x,
        v = x.top + (p.clientTop + parseFloat(w.paddingTop)) * y.y;
      ((c *= y.x),
        (u *= y.y),
        (f *= y.x),
        (h *= y.y),
        (c += k),
        (u += v),
        (b = Pe(p)),
        (p = ai(b)));
    }
  }
  return Qo({ width: f, height: h, x: c, y: u });
}
function Ts(e, t) {
  const n = _s(e).scrollLeft;
  return t ? t.left + n : Cn(jt(e)).left + n;
}
function Pf(e, t) {
  const n = e.getBoundingClientRect(),
    r = n.left + t.scrollLeft - Ts(e, n),
    o = n.top + t.scrollTop;
  return { x: r, y: o };
}
function Hw(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: o } = e;
  const a = o === "fixed",
    i = jt(r),
    l = t ? Ss(t.floating) : !1;
  if (r === i || (l && a)) return n;
  let c = { scrollLeft: 0, scrollTop: 0 },
    u = vt(1);
  const f = vt(0),
    h = Zt(r);
  if ((h || !a) && ((ur(r) !== "body" || ks(i)) && (c = _s(r)), h)) {
    const g = Cn(r);
    ((u = Hn(r)), (f.x = g.x + r.clientLeft), (f.y = g.y + r.clientTop));
  }
  const m = i && !h && !a ? Pf(i, c) : vt(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + f.x + m.x,
    y: n.y * u.y - c.scrollTop * u.y + f.y + m.y,
  };
}
function Yw(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Vw(e) {
  const t = _s(e),
    n = e.ownerDocument.body,
    r = xt(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth),
    o = xt(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let a = -t.scrollLeft + Ts(e);
  const i = -t.scrollTop;
  return (
    dt(n).direction === "rtl" && (a += xt(e.clientWidth, n.clientWidth) - r),
    { width: r, height: o, x: a, y: i }
  );
}
const qw = 25;
function Xw(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport",
    o = Pe(e),
    a = jt(e),
    i = o.visualViewport;
  let l = a.clientWidth,
    c = a.clientHeight,
    u = 0,
    f = 0;
  if (i) {
    const m = !qi() || t === "fixed";
    r
      ? m || ((u = -i.offsetLeft), (f = -i.offsetTop))
      : ((l = i.width),
        (c = i.height),
        m && ((u = i.offsetLeft), (f = i.offsetTop)));
  }
  if (Ts(a) <= 0) {
    const m = a.ownerDocument,
      g = m.body,
      b = getComputedStyle(g),
      p =
        (m.compatMode === "CSS1Compat" &&
          parseFloat(b.marginLeft) + parseFloat(b.marginRight)) ||
        0,
      y = Math.abs(a.clientWidth - g.clientWidth - p),
      x =
        getComputedStyle(a).scrollbarGutter === "stable both-edges" ? y / 2 : y;
    x <= qw && (l -= x);
  }
  return { width: l, height: c, x: u, y: f };
}
function Gw(e, t) {
  const n = Cn(e, !0, t === "fixed"),
    r = n.top + e.clientTop,
    o = n.left + e.clientLeft,
    a = Hn(e),
    i = e.clientWidth * a.x,
    l = e.clientHeight * a.y,
    c = o * a.x,
    u = r * a.y;
  return { width: i, height: l, x: c, y: u };
}
function _c(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport") r = Xw(e, n, t);
  else if (t === "document") r = Vw(jt(e));
  else if (ut(t)) r = Gw(t, n);
  else {
    const o = Nf(e);
    r = { x: t.x - o.x, y: t.y - o.y, width: t.width, height: t.height };
  }
  return Qo(r);
}
function Jw(e, t) {
  const n = t.get(e);
  if (n) return n;
  let r = Jr(e, [], !1).filter((l) => ut(l) && ur(l) !== "body"),
    o = null;
  const a = dt(e).position === "fixed";
  let i = a ? Tn(e) : e;
  for (; ut(i) && !Gr(i);) {
    const l = dt(i),
      c = Vi(i),
      u = o ? o.position : a ? "fixed" : "";
    (!c && (u === "fixed" || (u === "absolute" && l.position === "static"))
      ? (r = r.filter((h) => h !== i))
      : (o = l),
      (i = Tn(i)));
  }
  return (t.set(e, r), r);
}
function Kw(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: o } = e;
  const i = [
      ...(n === "clippingAncestors"
        ? Ss(t)
          ? []
          : Jw(t, this._c)
        : [].concat(n)),
      r,
    ],
    l = _c(t, i[0], o);
  let c = l.top,
    u = l.right,
    f = l.bottom,
    h = l.left;
  for (let m = 1; m < i.length; m++) {
    const g = _c(t, i[m], o);
    ((c = xt(g.top, c)),
      (u = Xt(g.right, u)),
      (f = Xt(g.bottom, f)),
      (h = xt(g.left, h)));
  }
  return { width: u - h, height: f - c, x: h, y: c };
}
function Qw(e) {
  const { width: t, height: n } = Ef(e);
  return { width: t, height: n };
}
function Zw(e, t, n) {
  const r = Zt(t),
    o = jt(t),
    a = n === "fixed",
    i = Cn(e, !0, a, t);
  let l = { scrollLeft: 0, scrollTop: 0 };
  const c = vt(0);
  if ((r || !a) && ((ur(t) !== "body" || ks(o)) && (l = _s(t)), r)) {
    const m = Cn(t, !0, a, t);
    ((c.x = m.x + t.clientLeft), (c.y = m.y + t.clientTop));
  }
  !r && o && (c.x = Ts(o));
  const u = o && !r && !a ? Pf(o, l) : vt(0),
    f = i.left + l.scrollLeft - c.x - u.x,
    h = i.top + l.scrollTop - c.y - u.y;
  return { x: f, y: h, width: i.width, height: i.height };
}
function ia(e) {
  return dt(e).position === "static";
}
function Tc(e, t) {
  if (!Zt(e) || dt(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return (jt(e) === n && (n = n.ownerDocument.body), n);
}
function Rf(e, t) {
  const n = Pe(e);
  if (Ss(e)) return n;
  if (!Zt(e)) {
    let o = Tn(e);
    for (; o && !Gr(o);) {
      if (ut(o) && !ia(o)) return o;
      o = Tn(o);
    }
    return n;
  }
  let r = Tc(e, t);
  for (; r && $w(r) && ia(r);) r = Tc(r, t);
  return r && Gr(r) && ia(r) && !Vi(r) ? n : r || zw(e) || n;
}
const e0 = async function (e) {
  const t = this.getOffsetParent || Rf,
    n = this.getDimensions,
    r = await n(e.floating);
  return {
    reference: Zw(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: r.width, height: r.height },
  };
};
function t0(e) {
  return dt(e).direction === "rtl";
}
const n0 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Hw,
  getDocumentElement: jt,
  getClippingRect: Kw,
  getOffsetParent: Rf,
  getElementRects: e0,
  getClientRects: Yw,
  getDimensions: Qw,
  getScale: Hn,
  isElement: ut,
  isRTL: t0,
};
function Af(e, t) {
  return (
    e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
  );
}
function r0(e, t, n) {
  let r = null,
    o;
  const a = jt(e);
  function i() {
    var f;
    (clearTimeout(o), (f = r) == null || f.disconnect(), (r = null));
  }
  function l(f, h) {
    (f === void 0 && (f = !1), h === void 0 && (h = 1), i());
    const m = e.getBoundingClientRect(),
      { left: g, top: b, width: p, height: y } = m;
    if ((f || t(), !p || !y)) return;
    const x = xo(b),
      w = xo(a.clientWidth - (g + p)),
      k = xo(a.clientHeight - (b + y)),
      v = xo(g),
      C = {
        rootMargin: -x + "px " + -w + "px " + -k + "px " + -v + "px",
        threshold: xt(0, Xt(1, h)) || 1,
      };
    let j = !0;
    function M(Y) {
      const $ = Y[0].intersectionRatio;
      if (!Af(m, e.getBoundingClientRect())) return l();
      if ($ !== h) {
        if (!j) return l();
        $
          ? l(!1, $)
          : (o = setTimeout(() => {
              l(!1, 1e-7);
            }, 1e3));
      }
      j = !1;
    }
    try {
      r = new IntersectionObserver(M, { ...C, root: a.ownerDocument });
    } catch {
      r = new IntersectionObserver(M, C);
    }
    r.observe(e);
  }
  const c = Pe(e),
    u = () => l(n);
  return (
    c.addEventListener("resize", u),
    l(!0),
    () => {
      (c.removeEventListener("resize", u), i());
    }
  );
}
function o0(e, t, n, r) {
  r === void 0 && (r = {});
  const {
      ancestorScroll: o = !0,
      ancestorResize: a = !0,
      elementResize: i = typeof ResizeObserver == "function",
      layoutShift: l = typeof IntersectionObserver == "function",
      animationFrame: c = !1,
    } = r,
    u = Xi(e),
    f = o || a ? [...(u ? Jr(u) : []), ...(t ? Jr(t) : [])] : [];
  f.forEach((x) => {
    (o && x.addEventListener("scroll", n),
      a && x.addEventListener("resize", n));
  });
  const h = u && l ? r0(u, n, a) : null;
  let m = -1,
    g = null;
  i &&
    ((g = new ResizeObserver((x) => {
      let [w] = x;
      (w &&
        w.target === u &&
        g &&
        t &&
        (g.unobserve(t),
        cancelAnimationFrame(m),
        (m = requestAnimationFrame(() => {
          var k;
          (k = g) == null || k.observe(t);
        }))),
        n());
    })),
    u && !c && g.observe(u),
    t && g.observe(t));
  let b,
    p = c ? Cn(e) : null;
  c && y();
  function y() {
    const x = Cn(e);
    (p && !Af(p, x) && n(), (p = x), (b = requestAnimationFrame(y)));
  }
  return (
    n(),
    () => {
      var x;
      (f.forEach((w) => {
        (o && w.removeEventListener("scroll", n),
          a && w.removeEventListener("resize", n));
      }),
        h == null || h(),
        (x = g) == null || x.disconnect(),
        (g = null),
        c && cancelAnimationFrame(b));
    }
  );
}
const s0 = Iw,
  a0 = Dw,
  i0 = Rw,
  l0 = Ow,
  c0 = Aw,
  Cc = Pw,
  u0 = Mw,
  d0 = (e, t, n) => {
    const r = new Map(),
      o = n ?? {},
      a = { ...n0, ...o.platform, _c: r };
    return Nw(e, t, { ...o, platform: a });
  };
var f0 = typeof document < "u",
  h0 = function () {},
  Mo = f0 ? d.useLayoutEffect : h0;
function Zo(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0;) if (!Zo(e[r], t[r])) return !1;
      return !0;
    }
    if (((o = Object.keys(e)), (n = o.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, o[r])) return !1;
    for (r = n; r-- !== 0;) {
      const a = o[r];
      if (!(a === "_owner" && e.$$typeof) && !Zo(e[a], t[a])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Lf(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function jc(e, t) {
  const n = Lf(e);
  return Math.round(t * n) / n;
}
function la(e) {
  const t = d.useRef(e);
  return (
    Mo(() => {
      t.current = e;
    }),
    t
  );
}
function m0(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: r = [],
      platform: o,
      elements: { reference: a, floating: i } = {},
      transform: l = !0,
      whileElementsMounted: c,
      open: u,
    } = e,
    [f, h] = d.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [m, g] = d.useState(r);
  Zo(m, r) || g(r);
  const [b, p] = d.useState(null),
    [y, x] = d.useState(null),
    w = d.useCallback((O) => {
      O !== C.current && ((C.current = O), p(O));
    }, []),
    k = d.useCallback((O) => {
      O !== j.current && ((j.current = O), x(O));
    }, []),
    v = a || b,
    T = i || y,
    C = d.useRef(null),
    j = d.useRef(null),
    M = d.useRef(f),
    Y = c != null,
    $ = la(c),
    V = la(o),
    P = la(u),
    z = d.useCallback(() => {
      if (!C.current || !j.current) return;
      const O = { placement: t, strategy: n, middleware: m };
      (V.current && (O.platform = V.current),
        d0(C.current, j.current, O).then((U) => {
          const ae = { ...U, isPositioned: P.current !== !1 };
          J.current &&
            !Zo(M.current, ae) &&
            ((M.current = ae),
            cs.flushSync(() => {
              h(ae);
            }));
        }));
    }, [m, t, n, V, P]);
  Mo(() => {
    u === !1 &&
      M.current.isPositioned &&
      ((M.current.isPositioned = !1), h((O) => ({ ...O, isPositioned: !1 })));
  }, [u]);
  const J = d.useRef(!1);
  (Mo(
    () => (
      (J.current = !0),
      () => {
        J.current = !1;
      }
    ),
    [],
  ),
    Mo(() => {
      if ((v && (C.current = v), T && (j.current = T), v && T)) {
        if ($.current) return $.current(v, T, z);
        z();
      }
    }, [v, T, z, $, Y]));
  const te = d.useMemo(
      () => ({ reference: C, floating: j, setReference: w, setFloating: k }),
      [w, k],
    ),
    I = d.useMemo(() => ({ reference: v, floating: T }), [v, T]),
    oe = d.useMemo(() => {
      const O = { position: n, left: 0, top: 0 };
      if (!I.floating) return O;
      const U = jc(I.floating, f.x),
        ae = jc(I.floating, f.y);
      return l
        ? {
            ...O,
            transform: "translate(" + U + "px, " + ae + "px)",
            ...(Lf(I.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: n, left: U, top: ae };
    }, [n, l, I.floating, f.x, f.y]);
  return d.useMemo(
    () => ({ ...f, update: z, refs: te, elements: I, floatingStyles: oe }),
    [f, z, te, I, oe],
  );
}
const p0 = (e) => {
    function t(n) {
      return {}.hasOwnProperty.call(n, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(n) {
        const { element: r, padding: o } = typeof e == "function" ? e(n) : e;
        return r && t(r)
          ? r.current != null
            ? Cc({ element: r.current, padding: o }).fn(n)
            : {}
          : r
            ? Cc({ element: r, padding: o }).fn(n)
            : {};
      },
    };
  },
  g0 = (e, t) => {
    const n = s0(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  y0 = (e, t) => {
    const n = a0(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  b0 = (e, t) => ({ fn: u0(e).fn, options: [e, t] }),
  x0 = (e, t) => {
    const n = i0(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  v0 = (e, t) => {
    const n = l0(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  w0 = (e, t) => {
    const n = c0(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  k0 = (e, t) => {
    const n = p0(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  };
var S0 = Object.defineProperty,
  _0 = (e, t) => S0(e, "name", { value: t, configurable: !0 });
function If(e) {
  const [t, n] = d.useState(void 0);
  return (
    Le(() => {
      if (e) {
        n({ width: e.offsetWidth, height: e.offsetHeight });
        let r = 0;
        const o = new ResizeObserver((a) => {
          if (!Array.isArray(a) || !a.length) return;
          const i = a[0];
          (window.cancelAnimationFrame(r),
            (r = window.requestAnimationFrame(() => {
              let l, c;
              if ("borderBoxSize" in i) {
                const u = i.borderBoxSize,
                  f = Array.isArray(u) ? u[0] : u;
                ((l = f.inlineSize), (c = f.blockSize));
              } else ((l = e.offsetWidth), (c = e.offsetHeight));
              n({ width: l, height: c });
            })));
        });
        return (
          o.observe(e, { box: "border-box" }),
          () => {
            (window.cancelAnimationFrame(r), o.unobserve(e));
          }
        );
      } else n(void 0);
    }, [e]),
    t
  );
}
_0(If, "useSize");
var T0 = Object.defineProperty,
  Vt = (e, t) => T0(e, "name", { value: t, configurable: !0 }),
  Ec = { Partial: "partial" },
  Nc = { Optimized: "optimized", Always: "always" },
  Df = "Popper",
  [Mf, Of] = bs(Df),
  [C0, $f] = Mf(Df),
  j0 = Vt((e) => {
    const { __scopePopper: t, children: n } = e,
      [r, o] = d.useState(null),
      [a, i] = d.useState(void 0);
    return s.jsx(C0, {
      scope: t,
      anchor: r,
      onAnchorChange: o,
      placementState: a,
      setPlacementState: i,
      children: n,
    });
  }, "Popper"),
  E0 = "PopperAnchor",
  N0 = d.forwardRef(
    Vt(function (t, n) {
      const { __scopePopper: r, virtualRef: o, ...a } = t,
        i = $f(E0, r),
        l = d.useRef(null),
        c = i.onAnchorChange,
        u = d.useCallback(
          (p) => {
            ((l.current = p), p && c(p));
          },
          [c],
        ),
        f = Qe(n, u),
        h = d.useRef(null);
      d.useEffect(() => {
        if (!o) return;
        const p = h.current;
        ((h.current = o.current), p !== h.current && c(h.current));
      });
      const m = i.placementState && Cs(i.placementState),
        g = m == null ? void 0 : m[0],
        b = m == null ? void 0 : m[1];
      return o
        ? null
        : s.jsx(Ze.div, {
            "data-radix-popper-side": g,
            "data-radix-popper-align": b,
            ...a,
            ref: f,
          });
    }, "PopperAnchor"),
  ),
  Uf = "PopperContent",
  [P0, aA] = Mf(Uf),
  R0 = d.forwardRef(
    Vt(function (t, n) {
      var tn, nn, R, He, Et, Ce, Nt;
      const {
          __scopePopper: r,
          side: o = "bottom",
          sideOffset: a = 0,
          align: i = "center",
          alignOffset: l = 0,
          arrowPadding: c = 0,
          avoidCollisions: u = !0,
          collisionBoundary: f = [],
          collisionPadding: h = 0,
          sticky: m = Ec.Partial,
          hideWhenDetached: g = !1,
          updatePositionStrategy: b = Nc.Optimized,
          onPlaced: p,
          ...y
        } = t,
        x = $f(Uf, r),
        [w, k] = d.useState(null),
        v = Qe(n, k),
        [T, C] = d.useState(null),
        j = If(T),
        M = (j == null ? void 0 : j.width) ?? 0,
        Y = (j == null ? void 0 : j.height) ?? 0,
        $ = o + (i !== "center" ? "-" + i : ""),
        V =
          typeof h == "number"
            ? h
            : { top: 0, right: 0, bottom: 0, left: 0, ...h },
        P = Array.isArray(f) ? f : [f],
        z = P.length > 0,
        J = { padding: V, boundary: P.filter(Ff), altBoundary: z },
        {
          refs: te,
          floatingStyles: I,
          placement: oe,
          isPositioned: O,
          middlewareData: U,
        } = m0({
          strategy: "fixed",
          placement: $,
          whileElementsMounted: Vt(
            (...je) => o0(...je, { animationFrame: b === Nc.Always }),
            "whileElementsMounted",
          ),
          elements: { reference: x.anchor },
          middleware: [
            g0({ mainAxis: a + Y, alignmentAxis: l }),
            u &&
              y0({
                mainAxis: !0,
                crossAxis: !1,
                ...(m === Ec.Partial ? { limiter: b0() } : {}),
                ...J,
              }),
            u && x0({ ...J }),
            v0({
              ...J,
              apply: Vt(
                ({
                  elements: je,
                  rects: Re,
                  availableWidth: so,
                  availableHeight: Pt,
                }) => {
                  const { width: Os, height: rn } = Re.reference,
                    re = je.floating.style;
                  (re.setProperty("--radix-popper-available-width", `${so}px`),
                    re.setProperty(
                      "--radix-popper-available-height",
                      `${Pt}px`,
                    ),
                    re.setProperty("--radix-popper-anchor-width", `${Os}px`),
                    re.setProperty("--radix-popper-anchor-height", `${rn}px`));
                },
                "apply",
              ),
            }),
            T && k0({ element: T, padding: c }),
            A0({ arrowWidth: M, arrowHeight: Y }),
            g &&
              w0(
                z
                  ? { strategy: "referenceHidden", ...J }
                  : {
                      strategy: "referenceHidden",
                      padding: J.padding,
                      altBoundary: J.altBoundary,
                    },
              ),
          ],
        }),
        ae = x.setPlacementState;
      Le(
        () => (
          ae(oe),
          () => {
            ae(void 0);
          }
        ),
        [oe, ae],
      );
      const [q, _e] = Cs(oe),
        ge = _n(p);
      Le(() => {
        O && (ge == null || ge());
      }, [O, ge]);
      const Be = (tn = U.arrow) == null ? void 0 : tn.x,
        Te = (nn = U.arrow) == null ? void 0 : nn.y,
        et = ((R = U.arrow) == null ? void 0 : R.centerOffset) !== 0,
        [We, tt] = d.useState();
      return (
        Le(() => {
          w && tt(window.getComputedStyle(w).zIndex);
        }, [w]),
        s.jsx("div", {
          ref: te.setFloating,
          "data-radix-popper-content-wrapper": "",
          style: {
            ...I,
            transform: O ? I.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: We,
            "--radix-popper-transform-origin": [
              (He = U.transformOrigin) == null ? void 0 : He.x,
              (Et = U.transformOrigin) == null ? void 0 : Et.y,
            ].join(" "),
            ...(((Ce = U.hide) == null ? void 0 : Ce.referenceHidden) && {
              visibility: "hidden",
              pointerEvents: "none",
            }),
          },
          dir: t.dir,
          children: s.jsx(P0, {
            scope: r,
            placedSide: q,
            placedAlign: _e,
            onArrowChange: C,
            arrowX: Be,
            arrowY: Te,
            shouldHideArrow: et,
            children: s.jsx(Ze.div, {
              "data-side": q,
              "data-align": _e,
              ...y,
              ref: v,
              style: {
                ...y.style,
                animation: O
                  ? (Nt = y.style) == null
                    ? void 0
                    : Nt.animation
                  : "none",
              },
            }),
          }),
        })
      );
    }, "PopperContent"),
  );
function Ff(e) {
  return e !== null;
}
Vt(Ff, "isNotNull");
var A0 = Vt(
  (e) => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
      var y, x, w;
      const { placement: n, rects: r, middlewareData: o } = t,
        i = ((y = o.arrow) == null ? void 0 : y.centerOffset) !== 0,
        l = i ? 0 : e.arrowWidth,
        c = i ? 0 : e.arrowHeight,
        [u, f] = Cs(n),
        h = { start: "0%", center: "50%", end: "100%" }[f],
        m = (((x = o.arrow) == null ? void 0 : x.x) ?? 0) + l / 2,
        g = (((w = o.arrow) == null ? void 0 : w.y) ?? 0) + c / 2;
      let b = "",
        p = "";
      return (
        u === "bottom"
          ? ((b = i ? h : `${m}px`), (p = `${-c}px`))
          : u === "top"
            ? ((b = i ? h : `${m}px`), (p = `${r.floating.height + c}px`))
            : u === "right"
              ? ((b = `${-c}px`), (p = i ? h : `${g}px`))
              : u === "left" &&
                ((b = `${r.floating.width + c}px`), (p = i ? h : `${g}px`)),
        { data: { x: b, y: p } }
      );
    },
  }),
  "transformOrigin",
);
function Cs(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
Vt(Cs, "getSideAndAlignFromPlacement");
var L0 = Object.defineProperty,
  I0 = (e, t) => L0(e, "name", { value: t, configurable: !0 }),
  zf = d.forwardRef(
    I0(function (t, n) {
      var c;
      const { container: r, ...o } = t,
        [a, i] = d.useState(!1);
      Le(() => i(!0), []);
      const l =
        r ||
        (a &&
          ((c = globalThis == null ? void 0 : globalThis.document) == null
            ? void 0
            : c.body));
      return l ? cs.createPortal(s.jsx(Ze.div, { ...o, ref: n }), l) : null;
    }, "Portal"),
  ),
  D0 = Object.defineProperty,
  kt = (e, t) => D0(e, "name", { value: t, configurable: !0 });
function Bf(e, t) {
  return d.useReducer((n, r) => t[n][r] ?? n, e);
}
kt(Bf, "useStateMachine");
var ro = kt((e) => {
  const { present: t, children: n } = e,
    r = Wf(t),
    o =
      typeof n == "function" ? n({ present: r.isPresent }) : d.Children.only(n),
    a = Hf(r.ref, Yf(o));
  return typeof n == "function" || r.isPresent
    ? d.cloneElement(o, { ref: a })
    : null;
}, "Presence");
function Wf(e) {
  const [t, n] = d.useState(),
    r = d.useRef(null),
    o = d.useRef(e),
    a = d.useRef("none"),
    i = d.useRef(void 0),
    l = e ? "mounted" : "unmounted",
    [c, u] = Bf(l, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    d.useEffect(() => {
      c === "mounted"
        ? ((a.current = i.current ?? Fn(r.current)), (i.current = void 0))
        : (a.current = "none");
    }, [c]),
    Le(() => {
      const f = r.current,
        h = o.current;
      if (h !== e) {
        const g = a.current,
          b = Fn(f);
        (e
          ? ((i.current = b), u("MOUNT"))
          : b === "none" || (f == null ? void 0 : f.display) === "none"
            ? u("UNMOUNT")
            : u(h && g !== b ? "ANIMATION_OUT" : "UNMOUNT"),
          (o.current = e));
      }
    }, [e, u]),
    Le(() => {
      if (t) {
        let f;
        const h = t.ownerDocument.defaultView ?? window,
          m = kt((b) => {
            const y = Fn(r.current).includes(CSS.escape(b.animationName));
            if (b.target === t && y && (u("ANIMATION_END"), !o.current)) {
              const x = t.style.animationFillMode;
              ((t.style.animationFillMode = "forwards"),
                (f = h.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = x);
                })));
            }
          }, "handleAnimationEnd"),
          g = kt((b) => {
            b.target === t && (a.current = Fn(r.current));
          }, "handleAnimationStart");
        return (
          t.addEventListener("animationstart", g),
          t.addEventListener("animationcancel", m),
          t.addEventListener("animationend", m),
          () => {
            (h.clearTimeout(f),
              t.removeEventListener("animationstart", g),
              t.removeEventListener("animationcancel", m),
              t.removeEventListener("animationend", m));
          }
        );
      } else u("ANIMATION_END");
    }, [t, u]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(c),
      ref: d.useCallback((f) => {
        if (f) {
          const h = getComputedStyle(f);
          ((r.current = h), (i.current = Fn(h)));
        } else r.current = null;
        n(f);
      }, []),
    }
  );
}
kt(Wf, "usePresence");
function ii(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
kt(ii, "setRef");
function Hf(...e) {
  const t = d.useRef(e);
  return (
    (t.current = e),
    d.useCallback((n) => {
      const r = t.current;
      let o = !1;
      const a = r.map((i) => {
        const l = ii(i, n);
        return (!o && typeof l == "function" && (o = !0), l);
      });
      if (o)
        return () => {
          for (let i = 0; i < a.length; i++) {
            const l = a[i];
            typeof l == "function" ? l() : ii(r[i], null);
          }
        };
    }, [])
  );
}
kt(Hf, "useStableComposedRefs");
function Fn(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
kt(Fn, "getAnimationName");
function Yf(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
kt(Yf, "getElementRef");
var M0 = Object.defineProperty,
  O0 = (e, t) => M0(e, "name", { value: t, configurable: !0 }),
  Pc = En[" useEffectEvent ".trim().toString()],
  Rc = En[" useInsertionEffect ".trim().toString()];
function Vf(e) {
  if (typeof Pc == "function") return Pc(e);
  const t = d.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return (
    typeof Rc == "function"
      ? Rc(() => {
          t.current = e;
        })
      : Le(() => {
          t.current = e;
        }),
    d.useMemo(
      () =>
        (...n) => {
          var r;
          return (r = t.current) == null ? void 0 : r.call(t, ...n);
        },
      [],
    )
  );
}
O0(Vf, "useEffectEvent");
var $0 = Object.defineProperty,
  oo = (e, t) => $0(e, "name", { value: t, configurable: !0 }),
  U0 = En[" useInsertionEffect ".trim().toString()] || Le;
function Gi({
  prop: e,
  defaultProp: t,
  onChange: n = oo(() => {}, "onChange"),
  caller: r,
}) {
  const [o, a, i] = qf({ defaultProp: t, onChange: n }),
    l = e !== void 0,
    c = l ? e : o,
    u = d.useCallback(
      (f) => {
        var h;
        if (l) {
          const m = Xf(f) ? f(e) : f;
          m !== e && ((h = i.current) == null || h.call(i, m));
        } else a(f);
      },
      [l, e, a, i],
    );
  return [c, u];
}
oo(Gi, "useControllableState");
function qf({ defaultProp: e, onChange: t }) {
  const [n, r] = d.useState(e),
    o = d.useRef(n),
    a = d.useRef(t);
  return (
    U0(() => {
      a.current = t;
    }, [t]),
    d.useEffect(() => {
      var i;
      o.current !== n &&
        ((i = a.current) == null || i.call(a, n), (o.current = n));
    }, [n, o]),
    [n, r, a]
  );
}
oo(qf, "useUncontrolledState");
function Xf(e) {
  return typeof e == "function";
}
oo(Xf, "isFunction");
var Ac = Symbol("RADIX:SYNC_STATE");
function F0(e, t, n, r) {
  const { prop: o, defaultProp: a, onChange: i, caller: l } = t,
    c = o !== void 0,
    u = Vf(i),
    f = [{ ...n, state: a }];
  r && f.push(r);
  const [h, m] = d.useReducer(
      (y, x) => {
        if (x.type === Ac) return { ...y, state: x.state };
        const w = e(y, x);
        return (c && !Object.is(w.state, y.state) && u(w.state), w);
      },
      ...f,
    ),
    g = h.state,
    b = d.useRef(g);
  d.useEffect(() => {
    b.current !== g && ((b.current = g), c || u(g));
  }, [g, b, c]);
  const p = d.useMemo(() => (o !== void 0 ? { ...h, state: o } : h), [h, o]);
  return (
    d.useEffect(() => {
      c && !Object.is(o, h.state) && m({ type: Ac, state: o });
    }, [o, h.state, c]),
    [p, m]
  );
}
oo(F0, "useControllableStateReducer");
var z0 = function (e) {
    if (typeof document > "u") return null;
    var t = Array.isArray(e) ? e[0] : e;
    return t.ownerDocument.body;
  },
  Ln = new WeakMap(),
  vo = new WeakMap(),
  wo = {},
  ca = 0,
  Gf = function (e) {
    return e && (e.host || Gf(e.parentNode));
  },
  B0 = function (e, t) {
    return t
      .map(function (n) {
        if (e.contains(n)) return n;
        var r = Gf(n);
        return r && e.contains(r)
          ? r
          : (console.error(
              "aria-hidden",
              n,
              "in not contained inside",
              e,
              ". Doing nothing",
            ),
            null);
      })
      .filter(function (n) {
        return !!n;
      });
  },
  W0 = function (e, t, n, r) {
    var o = B0(t, Array.isArray(e) ? e : [e]);
    wo[n] || (wo[n] = new WeakMap());
    var a = wo[n],
      i = [],
      l = new Set(),
      c = new Set(o),
      u = function (h) {
        !h || l.has(h) || (l.add(h), u(h.parentNode));
      };
    o.forEach(u);
    var f = function (h) {
      !h ||
        c.has(h) ||
        Array.prototype.forEach.call(h.children, function (m) {
          if (l.has(m)) f(m);
          else
            try {
              var g = m.getAttribute(r),
                b = g !== null && g !== "false",
                p = (Ln.get(m) || 0) + 1,
                y = (a.get(m) || 0) + 1;
              (Ln.set(m, p),
                a.set(m, y),
                i.push(m),
                p === 1 && b && vo.set(m, !0),
                y === 1 && m.setAttribute(n, "true"),
                b || m.setAttribute(r, "true"));
            } catch (x) {
              console.error("aria-hidden: cannot operate on ", m, x);
            }
        });
    };
    return (
      f(t),
      l.clear(),
      ca++,
      function () {
        (i.forEach(function (h) {
          var m = Ln.get(h) - 1,
            g = a.get(h) - 1;
          (Ln.set(h, m),
            a.set(h, g),
            m || (vo.has(h) || h.removeAttribute(r), vo.delete(h)),
            g || h.removeAttribute(n));
        }),
          ca--,
          ca ||
            ((Ln = new WeakMap()),
            (Ln = new WeakMap()),
            (vo = new WeakMap()),
            (wo = {})));
      }
    );
  },
  Jf = function (e, t, n) {
    n === void 0 && (n = "data-aria-hidden");
    var r = Array.from(Array.isArray(e) ? e : [e]),
      o = z0(e);
    return o
      ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))),
        W0(r, o, n, "aria-hidden"))
      : function () {
          return null;
        };
  },
  it = function () {
    return (
      (it =
        Object.assign ||
        function (t) {
          for (var n, r = 1, o = arguments.length; r < o; r++) {
            n = arguments[r];
            for (var a in n)
              Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
          }
          return t;
        }),
      it.apply(this, arguments)
    );
  };
function Kf(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) &&
      t.indexOf(r) < 0 &&
      (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[o]) &&
        (n[r[o]] = e[r[o]]);
  return n;
}
function H0(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, o = t.length, a; r < o; r++)
      (a || !(r in t)) &&
        (a || (a = Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
  return e.concat(a || Array.prototype.slice.call(t));
}
var Oo = "right-scroll-bar-position",
  $o = "width-before-scroll-bar",
  Y0 = "with-scroll-bars-hidden",
  V0 = "--removed-body-scroll-bar-size";
function ua(e, t) {
  return (typeof e == "function" ? e(t) : e && (e.current = t), e);
}
function q0(e, t) {
  var n = d.useState(function () {
    return {
      value: e,
      callback: t,
      facade: {
        get current() {
          return n.value;
        },
        set current(r) {
          var o = n.value;
          o !== r && ((n.value = r), n.callback(r, o));
        },
      },
    };
  })[0];
  return ((n.callback = t), n.facade);
}
var X0 = typeof window < "u" ? d.useLayoutEffect : d.useEffect,
  Lc = new WeakMap();
function G0(e, t) {
  var n = q0(null, function (r) {
    return e.forEach(function (o) {
      return ua(o, r);
    });
  });
  return (
    X0(
      function () {
        var r = Lc.get(n);
        if (r) {
          var o = new Set(r),
            a = new Set(e),
            i = n.current;
          (o.forEach(function (l) {
            a.has(l) || ua(l, null);
          }),
            a.forEach(function (l) {
              o.has(l) || ua(l, i);
            }));
        }
        Lc.set(n, e);
      },
      [e],
    ),
    n
  );
}
function J0(e) {
  return e;
}
function K0(e, t) {
  t === void 0 && (t = J0);
  var n = [],
    r = !1,
    o = {
      read: function () {
        if (r)
          throw new Error(
            "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.",
          );
        return n.length ? n[n.length - 1] : e;
      },
      useMedium: function (a) {
        var i = t(a, r);
        return (
          n.push(i),
          function () {
            n = n.filter(function (l) {
              return l !== i;
            });
          }
        );
      },
      assignSyncMedium: function (a) {
        for (r = !0; n.length;) {
          var i = n;
          ((n = []), i.forEach(a));
        }
        n = {
          push: function (l) {
            return a(l);
          },
          filter: function () {
            return n;
          },
        };
      },
      assignMedium: function (a) {
        r = !0;
        var i = [];
        if (n.length) {
          var l = n;
          ((n = []), l.forEach(a), (i = n));
        }
        var c = function () {
            var f = i;
            ((i = []), f.forEach(a));
          },
          u = function () {
            return Promise.resolve().then(c);
          };
        (u(),
          (n = {
            push: function (f) {
              (i.push(f), u());
            },
            filter: function (f) {
              return ((i = i.filter(f)), n);
            },
          }));
      },
    };
  return o;
}
function Q0(e) {
  e === void 0 && (e = {});
  var t = K0(null);
  return ((t.options = it({ async: !0, ssr: !1 }, e)), t);
}
var Qf = function (e) {
  var t = e.sideCar,
    n = Kf(e, ["sideCar"]);
  if (!t)
    throw new Error(
      "Sidecar: please provide `sideCar` property to import the right car",
    );
  var r = t.read();
  if (!r) throw new Error("Sidecar medium not found");
  return d.createElement(r, it({}, n));
};
Qf.isSideCarExport = !0;
function Z0(e, t) {
  return (e.useMedium(t), Qf);
}
var Zf = Q0(),
  da = function () {},
  js = d.forwardRef(function (e, t) {
    var n = d.useRef(null),
      r = d.useState({
        onScrollCapture: da,
        onWheelCapture: da,
        onTouchMoveCapture: da,
      }),
      o = r[0],
      a = r[1],
      i = e.forwardProps,
      l = e.children,
      c = e.className,
      u = e.removeScrollBar,
      f = e.enabled,
      h = e.shards,
      m = e.sideCar,
      g = e.noRelative,
      b = e.noIsolation,
      p = e.inert,
      y = e.allowPinchZoom,
      x = e.as,
      w = x === void 0 ? "div" : x,
      k = e.gapMode,
      v = Kf(e, [
        "forwardProps",
        "children",
        "className",
        "removeScrollBar",
        "enabled",
        "shards",
        "sideCar",
        "noRelative",
        "noIsolation",
        "inert",
        "allowPinchZoom",
        "as",
        "gapMode",
      ]),
      T = m,
      C = G0([n, t]),
      j = it(it({}, v), o);
    return d.createElement(
      d.Fragment,
      null,
      f &&
        d.createElement(T, {
          sideCar: Zf,
          removeScrollBar: u,
          shards: h,
          noRelative: g,
          noIsolation: b,
          inert: p,
          setCallbacks: a,
          allowPinchZoom: !!y,
          lockRef: n,
          gapMode: k,
        }),
      i
        ? d.cloneElement(d.Children.only(l), it(it({}, j), { ref: C }))
        : d.createElement(w, it({}, j, { className: c, ref: C }), l),
    );
  });
js.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 };
js.classNames = { fullWidth: $o, zeroRight: Oo };
var e1 = function () {
  if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
function t1() {
  if (!document) return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = e1();
  return (t && e.setAttribute("nonce", t), e);
}
function n1(e, t) {
  e.styleSheet
    ? (e.styleSheet.cssText = t)
    : e.appendChild(document.createTextNode(t));
}
function r1(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var o1 = function () {
    var e = 0,
      t = null;
    return {
      add: function (n) {
        (e == 0 && (t = t1()) && (n1(t, n), r1(t)), e++);
      },
      remove: function () {
        (e--,
          !e && t && (t.parentNode && t.parentNode.removeChild(t), (t = null)));
      },
    };
  },
  s1 = function () {
    var e = o1();
    return function (t, n) {
      d.useEffect(
        function () {
          return (
            e.add(t),
            function () {
              e.remove();
            }
          );
        },
        [t && n],
      );
    };
  },
  eh = function () {
    var e = s1(),
      t = function (n) {
        var r = n.styles,
          o = n.dynamic;
        return (e(r, o), null);
      };
    return t;
  },
  a1 = { left: 0, top: 0, right: 0, gap: 0 },
  fa = function (e) {
    return parseInt(e || "", 10) || 0;
  },
  i1 = function (e) {
    var t = window.getComputedStyle(document.body),
      n = t[e === "padding" ? "paddingLeft" : "marginLeft"],
      r = t[e === "padding" ? "paddingTop" : "marginTop"],
      o = t[e === "padding" ? "paddingRight" : "marginRight"];
    return [fa(n), fa(r), fa(o)];
  },
  l1 = function (e) {
    if ((e === void 0 && (e = "margin"), typeof window > "u")) return a1;
    var t = i1(e),
      n = document.documentElement.clientWidth,
      r = window.innerWidth;
    return {
      left: t[0],
      top: t[1],
      right: t[2],
      gap: Math.max(0, r - n + t[2] - t[0]),
    };
  },
  c1 = eh(),
  Yn = "data-scroll-locked",
  u1 = function (e, t, n, r) {
    var o = e.left,
      a = e.top,
      i = e.right,
      l = e.gap;
    return (
      n === void 0 && (n = "margin"),
      `
  .`
        .concat(
          Y0,
          ` {
   overflow: hidden `,
        )
        .concat(
          r,
          `;
   padding-right: `,
        )
        .concat(l, "px ")
        .concat(
          r,
          `;
  }
  body[`,
        )
        .concat(
          Yn,
          `] {
    overflow: hidden `,
        )
        .concat(
          r,
          `;
    overscroll-behavior: contain;
    `,
        )
        .concat(
          [
            t && "position: relative ".concat(r, ";"),
            n === "margin" &&
              `
    padding-left: `
                .concat(
                  o,
                  `px;
    padding-top: `,
                )
                .concat(
                  a,
                  `px;
    padding-right: `,
                )
                .concat(
                  i,
                  `px;
    margin-left:0;
    margin-top:0;
    margin-right: `,
                )
                .concat(l, "px ")
                .concat(
                  r,
                  `;
    `,
                ),
            n === "padding" &&
              "padding-right: ".concat(l, "px ").concat(r, ";"),
          ]
            .filter(Boolean)
            .join(""),
          `
  }

  .`,
        )
        .concat(
          Oo,
          ` {
    right: `,
        )
        .concat(l, "px ")
        .concat(
          r,
          `;
  }

  .`,
        )
        .concat(
          $o,
          ` {
    margin-right: `,
        )
        .concat(l, "px ")
        .concat(
          r,
          `;
  }

  .`,
        )
        .concat(Oo, " .")
        .concat(
          Oo,
          ` {
    right: 0 `,
        )
        .concat(
          r,
          `;
  }

  .`,
        )
        .concat($o, " .")
        .concat(
          $o,
          ` {
    margin-right: 0 `,
        )
        .concat(
          r,
          `;
  }

  body[`,
        )
        .concat(
          Yn,
          `] {
    `,
        )
        .concat(V0, ": ")
        .concat(
          l,
          `px;
  }
`,
        )
    );
  },
  Ic = function () {
    var e = parseInt(document.body.getAttribute(Yn) || "0", 10);
    return isFinite(e) ? e : 0;
  },
  d1 = function () {
    d.useEffect(function () {
      return (
        document.body.setAttribute(Yn, (Ic() + 1).toString()),
        function () {
          var e = Ic() - 1;
          e <= 0
            ? document.body.removeAttribute(Yn)
            : document.body.setAttribute(Yn, e.toString());
        }
      );
    }, []);
  },
  f1 = function (e) {
    var t = e.noRelative,
      n = e.noImportant,
      r = e.gapMode,
      o = r === void 0 ? "margin" : r;
    d1();
    var a = d.useMemo(
      function () {
        return l1(o);
      },
      [o],
    );
    return d.createElement(c1, { styles: u1(a, !t, o, n ? "" : "!important") });
  },
  li = !1;
if (typeof window < "u")
  try {
    var ko = Object.defineProperty({}, "passive", {
      get: function () {
        return ((li = !0), !0);
      },
    });
    (window.addEventListener("test", ko, ko),
      window.removeEventListener("test", ko, ko));
  } catch {
    li = !1;
  }
var In = li ? { passive: !1 } : !1,
  h1 = function (e) {
    return e.tagName === "TEXTAREA";
  },
  th = function (e, t) {
    if (!(e instanceof Element)) return !1;
    var n = window.getComputedStyle(e);
    return (
      n[t] !== "hidden" &&
      !(n.overflowY === n.overflowX && !h1(e) && n[t] === "visible")
    );
  },
  m1 = function (e) {
    return th(e, "overflowY");
  },
  p1 = function (e) {
    return th(e, "overflowX");
  },
  Dc = function (e, t) {
    var n = t.ownerDocument,
      r = t;
    do {
      typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
      var o = nh(e, r);
      if (o) {
        var a = rh(e, r),
          i = a[1],
          l = a[2];
        if (i > l) return !0;
      }
      r = r.parentNode;
    } while (r && r !== n.body);
    return !1;
  },
  g1 = function (e) {
    var t = e.scrollTop,
      n = e.scrollHeight,
      r = e.clientHeight;
    return [t, n, r];
  },
  y1 = function (e) {
    var t = e.scrollLeft,
      n = e.scrollWidth,
      r = e.clientWidth;
    return [t, n, r];
  },
  nh = function (e, t) {
    return e === "v" ? m1(t) : p1(t);
  },
  rh = function (e, t) {
    return e === "v" ? g1(t) : y1(t);
  },
  b1 = function (e, t) {
    return e === "h" && t === "rtl" ? -1 : 1;
  },
  x1 = function (e, t, n, r, o) {
    var a = b1(e, window.getComputedStyle(t).direction),
      i = a * r,
      l = n.target,
      c = t.contains(l),
      u = !1,
      f = i > 0,
      h = 0,
      m = 0;
    do {
      if (!l) break;
      var g = rh(e, l),
        b = g[0],
        p = g[1],
        y = g[2],
        x = p - y - a * b;
      (b || x) && nh(e, l) && ((h += x), (m += b));
      var w = l.parentNode;
      l = w && w.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? w.host : w;
    } while ((!c && l !== document.body) || (c && (t.contains(l) || t === l)));
    return (((f && Math.abs(h) < 1) || (!f && Math.abs(m) < 1)) && (u = !0), u);
  },
  So = function (e) {
    return "changedTouches" in e
      ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
      : [0, 0];
  },
  Mc = function (e) {
    return [e.deltaX, e.deltaY];
  },
  Oc = function (e) {
    return e && "current" in e ? e.current : e;
  },
  v1 = function (e, t) {
    return e[0] === t[0] && e[1] === t[1];
  },
  w1 = function (e) {
    return `
  .block-interactivity-`
      .concat(
        e,
        ` {pointer-events: none;}
  .allow-interactivity-`,
      )
      .concat(
        e,
        ` {pointer-events: all;}
`,
      );
  },
  k1 = 0,
  Dn = [];
function S1(e) {
  var t = d.useRef([]),
    n = d.useRef([0, 0]),
    r = d.useRef(),
    o = d.useState(k1++)[0],
    a = d.useState(eh)[0],
    i = d.useRef(e);
  (d.useEffect(
    function () {
      i.current = e;
    },
    [e],
  ),
    d.useEffect(
      function () {
        if (e.inert) {
          document.body.classList.add("block-interactivity-".concat(o));
          var p = H0([e.lockRef.current], (e.shards || []).map(Oc), !0).filter(
            Boolean,
          );
          return (
            p.forEach(function (y) {
              return y.classList.add("allow-interactivity-".concat(o));
            }),
            function () {
              (document.body.classList.remove("block-interactivity-".concat(o)),
                p.forEach(function (y) {
                  return y.classList.remove("allow-interactivity-".concat(o));
                }));
            }
          );
        }
      },
      [e.inert, e.lockRef.current, e.shards],
    ));
  var l = d.useCallback(function (p, y) {
      if (
        ("touches" in p && p.touches.length === 2) ||
        (p.type === "wheel" && p.ctrlKey)
      )
        return !i.current.allowPinchZoom;
      var x = So(p),
        w = n.current,
        k = "deltaX" in p ? p.deltaX : w[0] - x[0],
        v = "deltaY" in p ? p.deltaY : w[1] - x[1],
        T,
        C = p.target,
        j = Math.abs(k) > Math.abs(v) ? "h" : "v";
      if ("touches" in p && j === "h" && C.type === "range") return !1;
      var M = window.getSelection(),
        Y = M && M.anchorNode,
        $ = Y ? Y === C || Y.contains(C) : !1;
      if ($) return !1;
      var V = Dc(j, C);
      if (!V) return !0;
      if ((V ? (T = j) : ((T = j === "v" ? "h" : "v"), (V = Dc(j, C))), !V))
        return !1;
      if (
        (!r.current && "changedTouches" in p && (k || v) && (r.current = T), !T)
      )
        return !0;
      var P = r.current || T;
      return x1(P, y, p, P === "h" ? k : v);
    }, []),
    c = d.useCallback(function (p) {
      var y = p;
      if (!(!Dn.length || Dn[Dn.length - 1] !== a)) {
        var x = "deltaY" in y ? Mc(y) : So(y),
          w = t.current.filter(function (T) {
            return (
              T.name === y.type &&
              (T.target === y.target || y.target === T.shadowParent) &&
              v1(T.delta, x)
            );
          })[0];
        if (w && w.should) {
          y.cancelable && y.preventDefault();
          return;
        }
        if (!w) {
          var k = (i.current.shards || [])
              .map(Oc)
              .filter(Boolean)
              .filter(function (T) {
                return T.contains(y.target);
              }),
            v = k.length > 0 ? l(y, k[0]) : !i.current.noIsolation;
          v && y.cancelable && y.preventDefault();
        }
      }
    }, []),
    u = d.useCallback(function (p, y, x, w) {
      var k = { name: p, delta: y, target: x, should: w, shadowParent: _1(x) };
      (t.current.push(k),
        setTimeout(function () {
          t.current = t.current.filter(function (v) {
            return v !== k;
          });
        }, 1));
    }, []),
    f = d.useCallback(function (p) {
      ((n.current = So(p)), (r.current = void 0));
    }, []),
    h = d.useCallback(function (p) {
      u(p.type, Mc(p), p.target, l(p, e.lockRef.current));
    }, []),
    m = d.useCallback(function (p) {
      u(p.type, So(p), p.target, l(p, e.lockRef.current));
    }, []);
  d.useEffect(function () {
    return (
      Dn.push(a),
      e.setCallbacks({
        onScrollCapture: h,
        onWheelCapture: h,
        onTouchMoveCapture: m,
      }),
      document.addEventListener("wheel", c, In),
      document.addEventListener("touchmove", c, In),
      document.addEventListener("touchstart", f, In),
      function () {
        ((Dn = Dn.filter(function (p) {
          return p !== a;
        })),
          document.removeEventListener("wheel", c, In),
          document.removeEventListener("touchmove", c, In),
          document.removeEventListener("touchstart", f, In));
      }
    );
  }, []);
  var g = e.removeScrollBar,
    b = e.inert;
  return d.createElement(
    d.Fragment,
    null,
    b ? d.createElement(a, { styles: w1(o) }) : null,
    g
      ? d.createElement(f1, { noRelative: e.noRelative, gapMode: e.gapMode })
      : null,
  );
}
function _1(e) {
  for (var t = null; e !== null;)
    (e instanceof ShadowRoot && ((t = e.host), (e = e.host)),
      (e = e.parentNode));
  return t;
}
const T1 = Z0(Zf, S1);
var Ji = d.forwardRef(function (e, t) {
  return d.createElement(js, it({}, e, { ref: t, sideCar: T1 }));
});
Ji.classNames = js.classNames;
var C1 = Object.defineProperty,
  ft = (e, t) => C1(e, "name", { value: t, configurable: !0 }),
  Ki = "Popover",
  [oh, iA] = bs(Ki, [Of]),
  Qi = Of(),
  [j1, Pn] = oh(Ki),
  E1 = ft((e) => {
    const {
        __scopePopover: t,
        children: n,
        open: r,
        defaultOpen: o,
        onOpenChange: a,
        modal: i = !1,
      } = e,
      l = Qi(t),
      c = d.useRef(null),
      [u, f] = d.useState(!1),
      [h, m] = d.useState(0),
      [g, b] = d.useState(0),
      [p, y] = Gi({ prop: r, defaultProp: o ?? !1, onChange: a, caller: Ki });
    return s.jsx(j0, {
      ...l,
      children: s.jsx(j1, {
        scope: t,
        contentId: xn(),
        titleId: xn(),
        descriptionId: xn(),
        titlePresent: h > 0,
        descriptionPresent: g > 0,
        setTitleCount: m,
        setDescriptionCount: b,
        triggerRef: c,
        open: p,
        onOpenChange: y,
        onOpenToggle: d.useCallback(() => y((x) => !x), [y]),
        hasCustomAnchor: u,
        onCustomAnchorAdd: d.useCallback(() => f(!0), []),
        onCustomAnchorRemove: d.useCallback(() => f(!1), []),
        modal: i,
        children: n,
      }),
    });
  }, "Popover"),
  N1 = "PopoverTrigger",
  P1 = d.forwardRef(
    ft(function (t, n) {
      const { __scopePopover: r, ...o } = t,
        a = Pn(N1, r),
        i = Qi(r),
        l = Qe(n, a.triggerRef),
        c = s.jsx(Ze.button, {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-expanded": a.open,
          "aria-controls": a.open ? a.contentId : void 0,
          "data-state": Zi(a.open),
          ...o,
          ref: l,
          onClick: Ie(t.onClick, a.onOpenToggle),
        });
      return a.hasCustomAnchor
        ? c
        : s.jsx(N0, { asChild: !0, ...i, children: c });
    }, "PopoverTrigger"),
  ),
  sh = "PopoverPortal",
  [R1, A1] = oh(sh, { forceMount: void 0 }),
  L1 = ft((e) => {
    const { __scopePopover: t, forceMount: n, children: r, container: o } = e,
      a = Pn(sh, t);
    return s.jsx(R1, {
      scope: t,
      forceMount: n,
      children: s.jsx(ro, {
        present: n || a.open,
        children: s.jsx(zf, { asChild: !0, container: o, children: r }),
      }),
    });
  }, "PopoverPortal"),
  Kr = "PopoverContent",
  I1 = d.forwardRef(
    ft(function (t, n) {
      const r = A1(Kr, t.__scopePopover),
        { forceMount: o = r.forceMount, ...a } = t,
        i = Pn(Kr, t.__scopePopover);
      return s.jsx(ro, {
        present: o || i.open,
        children: i.modal
          ? s.jsx(M1, { ...a, ref: n })
          : s.jsx(O1, { ...a, ref: n }),
      });
    }, "PopoverContent"),
  ),
  D1 = xs("PopoverContent.RemoveScroll"),
  M1 = d.forwardRef(
    ft(function (t, n) {
      const r = Pn(Kr, t.__scopePopover),
        o = d.useRef(null),
        a = Qe(n, o),
        i = d.useRef(!1),
        { nodes: l, registry: c } = zi();
      return (
        d.useEffect(() => {
          const u = o.current;
          if (u) return Jf(u);
        }, []),
        s.jsx(Ji, {
          as: D1,
          allowPinchZoom: !0,
          shards: d.useMemo(
            () => [o, ...l.map((u) => ({ current: u }))],
            [o, l],
          ),
          children: s.jsx(ah, {
            ...t,
            ref: a,
            branchNodes: l,
            branchRegistry: c,
            trapFocus: r.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Ie(t.onCloseAutoFocus, (u) => {
              var f;
              (u.preventDefault(),
                i.current || (f = r.triggerRef.current) == null || f.focus());
            }),
            onPointerDownOutside: Ie(
              t.onPointerDownOutside,
              (u) => {
                const f = u.detail.originalEvent,
                  h = f.button === 0 && f.ctrlKey === !0,
                  m = f.button === 2 || h;
                i.current = m;
              },
              { checkForDefaultPrevented: !1 },
            ),
            onFocusOutside: Ie(t.onFocusOutside, (u) => u.preventDefault(), {
              checkForDefaultPrevented: !1,
            }),
          }),
        })
      );
    }, "PopoverContentModal"),
  ),
  O1 = d.forwardRef(
    ft(function (t, n) {
      const r = Pn(Kr, t.__scopePopover),
        o = d.useRef(!1),
        a = d.useRef(!1);
      return s.jsx(ah, {
        ...t,
        ref: n,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (i) => {
          var l, c;
          ((l = t.onCloseAutoFocus) == null || l.call(t, i),
            i.defaultPrevented ||
              (o.current || (c = r.triggerRef.current) == null || c.focus(),
              i.preventDefault()),
            (o.current = !1),
            (a.current = !1));
        },
        onInteractOutside: (i) => {
          var u, f;
          ((u = t.onInteractOutside) == null || u.call(t, i),
            i.defaultPrevented ||
              ((o.current = !0),
              i.detail.originalEvent.type === "pointerdown" &&
                (a.current = !0)));
          const l = i.target;
          (((f = r.triggerRef.current) == null ? void 0 : f.contains(l)) &&
            i.preventDefault(),
            i.detail.originalEvent.type === "focusin" &&
              a.current &&
              i.preventDefault());
        },
      });
    }, "PopoverContentNonModal"),
  ),
  ah = d.forwardRef(
    ft(function (t, n) {
      const {
          __scopePopover: r,
          trapFocus: o,
          onOpenAutoFocus: a,
          onCloseAutoFocus: i,
          disableOutsidePointerEvents: l,
          onEscapeKeyDown: c,
          onPointerDownOutside: u,
          onFocusOutside: f,
          onInteractOutside: h,
          "aria-describedby": m,
          branchNodes: g,
          branchRegistry: b,
          ...p
        } = t,
        y = Pn(Kr, r),
        x = Qi(r),
        [w, k] = d.useState(null),
        v = Qe(n, k);
      return (
        gf(w),
        vs(),
        s.jsx(Fi, {
          registry: b,
          children: s.jsx(mf, {
            asChild: !0,
            loop: !0,
            trapped: o,
            branches: g,
            onMountAutoFocus: a,
            onUnmountAutoFocus: i,
            children: s.jsx(uf, {
              asChild: !0,
              disableOutsidePointerEvents: l,
              onInteractOutside: h,
              onEscapeKeyDown: c,
              onPointerDownOutside: u,
              onFocusOutside: f,
              onDismiss: () => y.onOpenChange(!1),
              deferPointerDownOutside: !0,
              children: s.jsx(R0, {
                "data-state": Zi(y.open),
                role: "dialog",
                id: y.contentId,
                "aria-labelledby": y.titlePresent ? y.titleId : void 0,
                "aria-describedby": y.descriptionPresent
                  ? ih(m, y.descriptionId)
                  : m,
                ...x,
                ...p,
                ref: v,
                style: {
                  ...p.style,
                  "--radix-popover-content-transform-origin":
                    "var(--radix-popper-transform-origin)",
                  "--radix-popover-content-available-width":
                    "var(--radix-popper-available-width)",
                  "--radix-popover-content-available-height":
                    "var(--radix-popper-available-height)",
                  "--radix-popover-trigger-width":
                    "var(--radix-popper-anchor-width)",
                  "--radix-popover-trigger-height":
                    "var(--radix-popper-anchor-height)",
                },
              }),
            }),
          }),
        })
      );
    }, "PopoverContentImpl"),
  ),
  $1 = "PopoverClose",
  U1 = d.forwardRef(
    ft(function (t, n) {
      const { __scopePopover: r, ...o } = t,
        a = Pn($1, r);
      return s.jsx(Ze.button, {
        type: "button",
        ...o,
        ref: n,
        onClick: Ie(t.onClick, () => a.onOpenChange(!1)),
      });
    }, "PopoverClose"),
  );
function Zi(e) {
  return e ? "open" : "closed";
}
ft(Zi, "getState");
function ih(...e) {
  const t = new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/)) r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
ft(ih, "concatAriaDescribedby");
const F1 = [
  ["video", "视频"],
  ["music", "音乐"],
  ["cover", "封面"],
];
function z1({ platform: e, value: t, onChange: n, disabled: r }) {
  const o = F(),
    a = _((i) => i.uiLanguage === "en-US");
  return s.jsxs(E1, {
    children: [
      s.jsxs(P1, {
        className: "ui-button ui-button-secondary",
        disabled: r,
        children: [s.jsx(Yd, { size: 14 }), o("本次选项")],
      }),
      s.jsx(L1, {
        children: s.jsxs(I1, {
          className: "workbench-card z-50 w-72 space-y-3 shadow-lg",
          sideOffset: 8,
          align: "start",
          children: [
            s.jsx("h3", { children: o("仅用于本次任务") }),
            s.jsxs("label", {
              className: "flex items-center justify-between gap-3",
              children: [
                o("画质"),
                s.jsxs("select", {
                  className: "ui-input ui-input-sm",
                  "aria-label": o("本次画质"),
                  value: t.video_quality || "",
                  onChange: (i) =>
                    n({ ...t, video_quality: i.target.value || void 0 }),
                  children: [
                    s.jsx("option", { value: "", children: o("跟随全局") }),
                    e === "douyin" &&
                      s.jsx("option", {
                        value: "original",
                        children: Hv("original", a),
                      }),
                    s.jsx("option", {
                      value: "highest",
                      children:
                        e === "douyin"
                          ? o("最高播放画质", "Highest playback quality")
                          : o("最高画质"),
                    }),
                    s.jsx("option", { value: "1080p", children: "1080p" }),
                    s.jsx("option", { value: "720p", children: "720p" }),
                    s.jsx("option", { value: "540p", children: "540p" }),
                  ],
                }),
              ],
            }),
            F1.filter(([i]) => e === "douyin" || i === "cover").map(([i, l]) =>
              s.jsxs(
                "label",
                {
                  className: "flex items-center justify-between gap-3",
                  children: [
                    o(l),
                    s.jsxs("select", {
                      className: "ui-input ui-input-sm",
                      "aria-label": o(`本次${l}`, `Task ${o(l)}`),
                      value: t[i] === void 0 ? "" : String(t[i]),
                      onChange: (c) =>
                        n({
                          ...t,
                          [i]:
                            c.target.value === ""
                              ? void 0
                              : c.target.value === "true",
                        }),
                      children: [
                        s.jsx("option", { value: "", children: o("跟随全局") }),
                        s.jsx("option", { value: "true", children: o("保存") }),
                        s.jsx("option", {
                          value: "false",
                          children: o("不保存"),
                        }),
                      ],
                    }),
                  ],
                },
                i,
              ),
            ),
            s.jsx("p", {
              className: "text-xs text-muted",
              children: o("已运行的任务不受影响。"),
            }),
            s.jsx(U1, {
              className: "ui-button ui-button-secondary",
              children: o("完成"),
            }),
          ],
        }),
      }),
    ],
  });
}
function B1(e, t, n, r = (o) => o) {
  const o = (i, l, c) => ({ allowed: !1, reason: i, message: l, action: c }),
    a = (i) => r(we[i]);
  return (t.account || e === "telegram" || e === "x") && !n.loggedIn
    ? o(
        "login",
        r(`请先登录${we[e]}`, `Sign in to ${a(e)} first`),
        e === "telegram"
          ? r("扫码登录", "Sign in with QR code")
          : r("前往登录", "Go to sign in"),
      )
    : t.mismatch
      ? o(
          "mismatch",
          r("这个链接属于其他平台", "This link belongs to another platform"),
          r("切换平台", "Switch platform"),
        )
      : t.recognized === !1
        ? o(
            "link",
            r(
              "无法识别这个链接，请检查链接格式",
              "Could not recognize this link. Check its format.",
            ),
            "",
          )
        : !n.isPro && t.batch && e !== "x"
          ? o(
              "tier",
              r(
                "这类批量任务需要内测版",
                "This kind of batch task requires Beta",
              ),
              r("获取内测激活码", "Get a Beta code"),
            )
          : !n.isPro && n.busyPlatform
            ? o(
                "busy",
                r(
                  `${we[n.busyPlatform]}有任务正在进行，标准版同时只能进行一个任务`,
                  `${a(n.busyPlatform)} has an active task. Standard supports one task at a time.`,
                ),
                r("查看任务", "View tasks"),
              )
            : { allowed: !0, reason: null, message: "", action: "" };
}
const W1 = {
    cyan: "hover:border-p-d",
    magenta: "hover:border-pink-d",
    amber: "hover:border-lemon-d",
    violet: "hover:border-lilac-d",
  },
  H1 = {
    cyan: "bg-p-s border-p-d",
    magenta: "bg-pink-s border-pink-d",
    amber: "bg-lemon-s border-lemon-d",
    violet: "bg-lilac-s border-lilac-d",
  },
  Y1 = {
    cyan: "text-p-d",
    magenta: "text-pink-d",
    amber: "text-lemon-d",
    violet: "text-lilac-d",
  };
function Ut({
  accent: e,
  title: t,
  illustration: n,
  hover: r = !0,
  compact: o = !1,
  selected: a = !1,
  pressable: i = !1,
  onClick: l,
  className: c = "",
  children: u,
}) {
  const f = !!l,
    h = f ? "button" : "div",
    m = a ? H1[e] : "border-line2 bg-card",
    g = r ? W1[e] : "",
    b = o ? "px-4 py-3" : "p-4",
    p =
      "relative overflow-hidden rounded-2xl border transition-all duration-150 ease-out",
    y = f ? "text-left w-full" : "",
    x = i ? { "aria-pressed": a } : {};
  return s.jsxs(h, {
    ...(f ? { type: "button", onClick: l } : {}),
    ...x,
    className: `${p} ${m} ${g} ${b} ${y} ${c}`,
    children: [
      t &&
        s.jsx("div", {
          className: "mb-3 text-xl font-semibold text-fg",
          children: t,
        }),
      s.jsx("div", { className: `text-fg2 ${n ? "pr-28" : ""}`, children: u }),
      n &&
        s.jsx("div", {
          className: `pointer-events-none absolute bottom-5 right-5 ${Y1[e]}`,
          "aria-hidden": !0,
          children: n,
        }),
    ],
  });
}
const V1 = new Set(["post", "like", "mix"]),
  q1 = [
    { value: "all", label: "全部作品", desc: "同时处理视频和图文" },
    { value: "video", label: "仅处理视频", desc: "跳过图文作品" },
    { value: "gallery", label: "仅处理图文", desc: "跳过视频作品" },
  ];
function X1(e) {
  var b;
  const t = F(),
    n = e.readOnly === !0,
    r =
      e.availableModes !== void 0
        ? qr.filter((p) => e.availableModes.includes(p.key))
        : qr,
    o = r.length > 0 && r.every((p) => e.selected.has(p.key)),
    a =
      e.mediaTypes !== void 0 &&
      e.setMediaTypes !== void 0 &&
      r.some((p) => V1.has(p.key) && e.selected.has(p.key)),
    i =
      ((b = e.mediaTypes) == null ? void 0 : b.length) === 1
        ? e.mediaTypes[0]
        : "all",
    l = (p, y) => {
      n || e.setLimits({ ...e.limits, [p]: y });
    },
    c = (p) => {
      n || e.onToggle(p);
    },
    u = () => {
      n || e.onSelectAll();
    },
    f = (p) => {
      n || e.setStartTime(p.target.value);
    },
    h = (p) => {
      n || e.setEndTime(p.target.value);
    },
    m = (p) => {
      n || e.setIncrement(p.target.checked);
    },
    g = (p) => {
      n ||
        !e.setMediaTypes ||
        e.setMediaTypes(p === "all" ? ["video", "gallery"] : [p]);
    };
  return s.jsxs("div", {
    "data-testid": "batch-params-fields",
    className: "space-y-6",
    children: [
      s.jsxs(Ut, {
        accent: "magenta",
        title: t(
          "请选择处理内容（至少一项）",
          "Choose what to process (at least one)",
        ),
        children: [
          s.jsxs("div", {
            className: "mb-3 flex items-center justify-between gap-3",
            children: [
              s.jsx("p", {
                className: "text-sm text-muted leading-relaxed",
                children: t(
                  "博主主页/合集包含多条作品。选择类型和数量后，任务将按该博主维度批量执行。",
                  "Creator profiles and collections hold many posts. Choose the types and counts, and the task runs in bulk for that creator.",
                ),
              }),
              s.jsx("button", {
                type: "button",
                onClick: u,
                disabled: n,
                className:
                  "flex-shrink-0 rounded-md border px-3 py-1 text-xs transition-colors " +
                  (n ? "cursor-not-allowed opacity-50 " : "") +
                  (o
                    ? "border-transparent bg-pink-s text-pink-d hover:bg-pink-m"
                    : "border-line text-muted hover:border-pink-d hover:text-pink-d"),
                children: o
                  ? t("取消全选", "Deselect all")
                  : t("全选", "Select all"),
              }),
            ],
          }),
          s.jsx("div", {
            className: "grid grid-cols-2 gap-3 md:grid-cols-3",
            children: r.map((p) =>
              s.jsxs(
                Ut,
                {
                  accent: p.accent,
                  compact: !0,
                  pressable: !0,
                  selected: e.selected.has(p.key),
                  onClick: n ? void 0 : () => c(p.key),
                  hover: !n,
                  className: n ? "cursor-not-allowed opacity-60" : "",
                  children: [
                    s.jsx("div", {
                      className: "text-lg font-semibold text-fg",
                      children: na(p, t).label,
                    }),
                    s.jsx("div", {
                      className: "mt-1 text-xs text-muted",
                      children: na(p, t).desc,
                    }),
                  ],
                },
                p.key,
              ),
            ),
          }),
          s.jsxs("p", {
            "data-testid": "batch-params-mode-hint",
            className: "mt-3 text-xs text-muted leading-relaxed",
            children: [
              t(
                "模式与各模式数量上限只对 /user/ 链接生效；合集 / 音乐 / 直播链接会忽略本节配置",
                "Modes and per-mode limits apply only to /user/ links. Collection, sound, and live links ignore this section.",
              ),
              s.jsx("br", {}),
              t(
                "勾选「合集」后按合集名称分文件夹；同时勾选「作品」时，作品目录只保存非合集作品，同一任务不重复下载。",
                'With "Collections" selected, posts are saved into folders named after each collection. If "Posts" is also selected, the posts folder keeps only non-collection posts, so nothing is downloaded twice in one task.',
              ),
            ],
          }),
        ],
      }),
      a &&
        s.jsxs(Ut, {
          accent: "cyan",
          title: t("作品类型", "Post type"),
          children: [
            s.jsx("p", {
              className: "mb-3 text-sm text-muted leading-relaxed",
              children: t(
                "仅影响作品、喜欢、合集中的作品；音乐模式不受此筛选影响。",
                "Applies to posts in Posts, Likes, and Collections. Sounds mode is not affected.",
              ),
            }),
            s.jsx("div", {
              role: "group",
              "aria-label": t("作品类型", "Post type"),
              className: "grid grid-cols-1 gap-2 md:grid-cols-3",
              children: q1.map((p) => {
                const y = p.value === i;
                return s.jsxs(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": y,
                    disabled: n,
                    onClick: () => g(p.value),
                    className:
                      "rounded-lg border px-3 py-2 text-left transition-colors " +
                      (n ? "cursor-not-allowed opacity-60 " : "") +
                      (y
                        ? "border-transparent bg-p-s text-p-d "
                        : "border-line bg-card2 text-fg2 hover:border-p-d hover:text-p-d"),
                    children: [
                      s.jsx("span", {
                        className: "block text-sm font-semibold",
                        children: t(p.label),
                      }),
                      s.jsx("span", {
                        "aria-hidden": "true",
                        className: "mt-1 block text-xs text-muted",
                        children: t(p.desc),
                      }),
                    ],
                  },
                  p.value,
                );
              }),
            }),
          ],
        }),
      e.selected.size > 0 &&
        s.jsxs(Ut, {
          accent: "cyan",
          title: t("各模式数量上限", "Limit per mode"),
          children: [
            s.jsx(Id, {
              values: r
                .filter((p) => e.selected.has(p.key))
                .map((p) => e.limits[p.key]),
              disabled: n,
              onChange: (p) => {
                const y = { ...e.limits };
                (r
                  .filter((x) => e.selected.has(x.key))
                  .forEach((x) => {
                    y[x.key] = p;
                  }),
                  e.setLimits(y));
              },
            }),
            s.jsx("div", {
              className: "grid grid-cols-2 gap-3 md:grid-cols-3",
              children: r
                .filter((p) => e.selected.has(p.key))
                .map((p) =>
                  s.jsxs(
                    "label",
                    {
                      className: "block text-sm",
                      children: [
                        s.jsx("span", {
                          className: "mb-1 block text-muted",
                          children: na(p, t).label,
                        }),
                        s.jsx("input", {
                          type: "number",
                          min: 1,
                          max: 1e4,
                          disabled: n,
                          className:
                            "ui-input w-full " +
                            (n ? "cursor-not-allowed opacity-60" : ""),
                          placeholder: t("全部"),
                          value: e.limits[p.key],
                          onChange: (y) => l(p.key, y.target.value),
                        }),
                      ],
                    },
                    p.key,
                  ),
                ),
            }),
          ],
        }),
      s.jsxs(Ut, {
        accent: "amber",
        title: t(
          "按作品发布时间筛选（可选）",
          "Filter by publish date (optional)",
        ),
        children: [
          s.jsx("div", {
            className: "mb-3 flex flex-wrap gap-2",
            children: [
              ["all", "全部"],
              ["week", "近 7 天"],
              ["month", "近 30 天"],
              ["year", "今年"],
            ].map(([p, y]) =>
              s.jsx(
                "button",
                {
                  type: "button",
                  className: "ui-button ui-button-secondary",
                  disabled: n,
                  onClick: () => {
                    if (p === "all") {
                      (e.setStartTime(""), e.setEndTime(""));
                      return;
                    }
                    const x = new Date(),
                      w = new Date(x);
                    p === "year"
                      ? w.setMonth(0, 1)
                      : w.setDate(w.getDate() - (p === "week" ? 6 : 29));
                    const k = (v) =>
                      `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, "0")}-${String(v.getDate()).padStart(2, "0")}`;
                    (e.setStartTime(k(w)), e.setEndTime(k(x)));
                  },
                  children: t(y),
                },
                p,
              ),
            ),
          }),
          s.jsxs("div", {
            className: "grid grid-cols-2 gap-3",
            children: [
              s.jsxs("label", {
                className: "block text-sm",
                title: t(
                  "起始日期含当日 00:00:00",
                  "Start date includes 00:00:00 of that day",
                ),
                children: [
                  s.jsx("span", {
                    className: "mb-1 block text-muted",
                    children: t("起始日期", "Start date"),
                  }),
                  s.jsx("input", {
                    type: "date",
                    disabled: n,
                    className:
                      "ui-input w-full " +
                      (n ? "cursor-not-allowed opacity-60" : ""),
                    value: e.startTime,
                    onChange: f,
                  }),
                ],
              }),
              s.jsxs("label", {
                className: "block text-sm",
                title: t(
                  "结束日期含当日 23:59:59",
                  "End date includes 23:59:59 of that day",
                ),
                children: [
                  s.jsx("span", {
                    className: "mb-1 block text-muted",
                    children: t("结束日期", "End date"),
                  }),
                  s.jsx("input", {
                    type: "date",
                    disabled: n,
                    className:
                      "ui-input w-full " +
                      (n ? "cursor-not-allowed opacity-60" : ""),
                    value: e.endTime,
                    onChange: h,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsxs("label", {
        className:
          "flex items-start gap-3 text-sm text-fg2 " +
          (n ? "cursor-not-allowed opacity-60" : ""),
        children: [
          s.jsx("input", {
            type: "checkbox",
            disabled: n,
            className: "h-4 w-4 accent-p-d",
            checked: e.increment,
            onChange: m,
          }),
          s.jsxs("span", {
            children: [
              s.jsx("span", {
                className: "block font-medium",
                children: t(
                  "增量下载（推荐）",
                  "Incremental download (recommended)",
                ),
              }),
              s.jsx("span", {
                className: "mt-1 block text-xs leading-relaxed text-muted",
                children: t(
                  "已存在的文件自动跳过；文件被删除后，下次会重新下载。",
                  "Existing files are skipped. Files you delete will be downloaded again next time.",
                ),
              }),
              !e.increment &&
                s.jsx("span", {
                  className: "mt-1 block text-xs leading-relaxed text-warn",
                  children: t(
                    "关闭后将重新下载并覆盖当前范围内的全部作品。",
                    "When off, all works in this range are downloaded again and overwritten.",
                  ),
                }),
            ],
          }),
        ],
      }),
      n &&
        s.jsx("div", {
          className: "text-xs text-muted",
          children: t(
            "队列运行中，暂不可修改参数",
            "The queue is running. Settings cannot be changed now.",
          ),
        }),
    ],
  });
}
function lh(e) {
  var t,
    n,
    r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++)
        e[t] && (n = lh(e[t])) && (r && (r += " "), (r += n));
    } else for (n in e) e[n] && (r && (r += " "), (r += n));
  return r;
}
function ch() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
    (e = arguments[n]) && (t = lh(e)) && (r && (r += " "), (r += t));
  return r;
}
const $c = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
  Uc = ch,
  G1 = (e, t) => (n) => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
      return Uc(
        e,
        n == null ? void 0 : n.class,
        n == null ? void 0 : n.className,
      );
    const { variants: o, defaultVariants: a } = t,
      i = Object.keys(o).map((u) => {
        const f = n == null ? void 0 : n[u],
          h = a == null ? void 0 : a[u];
        if (f === null) return null;
        const m = $c(f) || $c(h);
        return o[u][m];
      }),
      l =
        n &&
        Object.entries(n).reduce((u, f) => {
          let [h, m] = f;
          return (m === void 0 || (u[h] = m), u);
        }, {}),
      c =
        t == null || (r = t.compoundVariants) === null || r === void 0
          ? void 0
          : r.reduce((u, f) => {
              let { class: h, className: m, ...g } = f;
              return Object.entries(g).every((b) => {
                let [p, y] = b;
                return Array.isArray(y)
                  ? y.includes({ ...a, ...l }[p])
                  : { ...a, ...l }[p] === y;
              })
                ? [...u, h, m]
                : u;
            }, []);
    return Uc(
      e,
      i,
      c,
      n == null ? void 0 : n.class,
      n == null ? void 0 : n.className,
    );
  },
  el = "-",
  J1 = (e) => {
    const t = Q1(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (i) => {
        const l = i.split(el);
        return (l[0] === "" && l.length !== 1 && l.shift(), uh(l, t) || K1(i));
      },
      getConflictingClassGroupIds: (i, l) => {
        const c = n[i] || [];
        return l && r[i] ? [...c, ...r[i]] : c;
      },
    };
  },
  uh = (e, t) => {
    var i;
    if (e.length === 0) return t.classGroupId;
    const n = e[0],
      r = t.nextPart.get(n),
      o = r ? uh(e.slice(1), r) : void 0;
    if (o) return o;
    if (t.validators.length === 0) return;
    const a = e.join(el);
    return (i = t.validators.find(({ validator: l }) => l(a))) == null
      ? void 0
      : i.classGroupId;
  },
  Fc = /^\[(.+)\]$/,
  K1 = (e) => {
    if (Fc.test(e)) {
      const t = Fc.exec(e)[1],
        n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
      if (n) return "arbitrary.." + n;
    }
  },
  Q1 = (e) => {
    const { theme: t, prefix: n } = e,
      r = { nextPart: new Map(), validators: [] };
    return (
      ek(Object.entries(e.classGroups), n).forEach(([a, i]) => {
        ci(i, r, a, t);
      }),
      r
    );
  },
  ci = (e, t, n, r) => {
    e.forEach((o) => {
      if (typeof o == "string") {
        const a = o === "" ? t : zc(t, o);
        a.classGroupId = n;
        return;
      }
      if (typeof o == "function") {
        if (Z1(o)) {
          ci(o(r), t, n, r);
          return;
        }
        t.validators.push({ validator: o, classGroupId: n });
        return;
      }
      Object.entries(o).forEach(([a, i]) => {
        ci(i, zc(t, a), n, r);
      });
    });
  },
  zc = (e, t) => {
    let n = e;
    return (
      t.split(el).forEach((r) => {
        (n.nextPart.has(r) ||
          n.nextPart.set(r, { nextPart: new Map(), validators: [] }),
          (n = n.nextPart.get(r)));
      }),
      n
    );
  },
  Z1 = (e) => e.isThemeGetter,
  ek = (e, t) =>
    t
      ? e.map(([n, r]) => {
          const o = r.map((a) =>
            typeof a == "string"
              ? t + a
              : typeof a == "object"
                ? Object.fromEntries(
                    Object.entries(a).map(([i, l]) => [t + i, l]),
                  )
                : a,
          );
          return [n, o];
        })
      : e,
  tk = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let t = 0,
      n = new Map(),
      r = new Map();
    const o = (a, i) => {
      (n.set(a, i), t++, t > e && ((t = 0), (r = n), (n = new Map())));
    };
    return {
      get(a) {
        let i = n.get(a);
        if (i !== void 0) return i;
        if ((i = r.get(a)) !== void 0) return (o(a, i), i);
      },
      set(a, i) {
        n.has(a) ? n.set(a, i) : o(a, i);
      },
    };
  },
  dh = "!",
  nk = (e) => {
    const { separator: t, experimentalParseClassName: n } = e,
      r = t.length === 1,
      o = t[0],
      a = t.length,
      i = (l) => {
        const c = [];
        let u = 0,
          f = 0,
          h;
        for (let y = 0; y < l.length; y++) {
          let x = l[y];
          if (u === 0) {
            if (x === o && (r || l.slice(y, y + a) === t)) {
              (c.push(l.slice(f, y)), (f = y + a));
              continue;
            }
            if (x === "/") {
              h = y;
              continue;
            }
          }
          x === "[" ? u++ : x === "]" && u--;
        }
        const m = c.length === 0 ? l : l.substring(f),
          g = m.startsWith(dh),
          b = g ? m.substring(1) : m,
          p = h && h > f ? h - f : void 0;
        return {
          modifiers: c,
          hasImportantModifier: g,
          baseClassName: b,
          maybePostfixModifierPosition: p,
        };
      };
    return n ? (l) => n({ className: l, parseClassName: i }) : i;
  },
  rk = (e) => {
    if (e.length <= 1) return e;
    const t = [];
    let n = [];
    return (
      e.forEach((r) => {
        r[0] === "[" ? (t.push(...n.sort(), r), (n = [])) : n.push(r);
      }),
      t.push(...n.sort()),
      t
    );
  },
  ok = (e) => ({ cache: tk(e.cacheSize), parseClassName: nk(e), ...J1(e) }),
  sk = /\s+/,
  ak = (e, t) => {
    const {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: o,
      } = t,
      a = [],
      i = e.trim().split(sk);
    let l = "";
    for (let c = i.length - 1; c >= 0; c -= 1) {
      const u = i[c],
        {
          modifiers: f,
          hasImportantModifier: h,
          baseClassName: m,
          maybePostfixModifierPosition: g,
        } = n(u);
      let b = !!g,
        p = r(b ? m.substring(0, g) : m);
      if (!p) {
        if (!b) {
          l = u + (l.length > 0 ? " " + l : l);
          continue;
        }
        if (((p = r(m)), !p)) {
          l = u + (l.length > 0 ? " " + l : l);
          continue;
        }
        b = !1;
      }
      const y = rk(f).join(":"),
        x = h ? y + dh : y,
        w = x + p;
      if (a.includes(w)) continue;
      a.push(w);
      const k = o(p, b);
      for (let v = 0; v < k.length; ++v) {
        const T = k[v];
        a.push(x + T);
      }
      l = u + (l.length > 0 ? " " + l : l);
    }
    return l;
  };
function ik() {
  let e = 0,
    t,
    n,
    r = "";
  for (; e < arguments.length;)
    (t = arguments[e++]) && (n = fh(t)) && (r && (r += " "), (r += n));
  return r;
}
const fh = (e) => {
  if (typeof e == "string") return e;
  let t,
    n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = fh(e[r])) && (n && (n += " "), (n += t));
  return n;
};
function lk(e, ...t) {
  let n,
    r,
    o,
    a = i;
  function i(c) {
    const u = t.reduce((f, h) => h(f), e());
    return ((n = ok(u)), (r = n.cache.get), (o = n.cache.set), (a = l), l(c));
  }
  function l(c) {
    const u = r(c);
    if (u) return u;
    const f = ak(c, n);
    return (o(c, f), f);
  }
  return function () {
    return a(ik.apply(null, arguments));
  };
}
const se = (e) => {
    const t = (n) => n[e] || [];
    return ((t.isThemeGetter = !0), t);
  },
  hh = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  ck = /^\d+\/\d+$/,
  uk = new Set(["px", "full", "screen"]),
  dk = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  fk =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  hk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  mk = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  pk =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  mt = (e) => Vn(e) || uk.has(e) || ck.test(e),
  It = (e) => dr(e, "length", Sk),
  Vn = (e) => !!e && !Number.isNaN(Number(e)),
  ha = (e) => dr(e, "number", Vn),
  _r = (e) => !!e && Number.isInteger(Number(e)),
  gk = (e) => e.endsWith("%") && Vn(e.slice(0, -1)),
  H = (e) => hh.test(e),
  Dt = (e) => dk.test(e),
  yk = new Set(["length", "size", "percentage"]),
  bk = (e) => dr(e, yk, mh),
  xk = (e) => dr(e, "position", mh),
  vk = new Set(["image", "url"]),
  wk = (e) => dr(e, vk, Tk),
  kk = (e) => dr(e, "", _k),
  Tr = () => !0,
  dr = (e, t, n) => {
    const r = hh.exec(e);
    return r
      ? r[1]
        ? typeof t == "string"
          ? r[1] === t
          : t.has(r[1])
        : n(r[2])
      : !1;
  },
  Sk = (e) => fk.test(e) && !hk.test(e),
  mh = () => !1,
  _k = (e) => mk.test(e),
  Tk = (e) => pk.test(e),
  Ck = () => {
    const e = se("colors"),
      t = se("spacing"),
      n = se("blur"),
      r = se("brightness"),
      o = se("borderColor"),
      a = se("borderRadius"),
      i = se("borderSpacing"),
      l = se("borderWidth"),
      c = se("contrast"),
      u = se("grayscale"),
      f = se("hueRotate"),
      h = se("invert"),
      m = se("gap"),
      g = se("gradientColorStops"),
      b = se("gradientColorStopPositions"),
      p = se("inset"),
      y = se("margin"),
      x = se("opacity"),
      w = se("padding"),
      k = se("saturate"),
      v = se("scale"),
      T = se("sepia"),
      C = se("skew"),
      j = se("space"),
      M = se("translate"),
      Y = () => ["auto", "contain", "none"],
      $ = () => ["auto", "hidden", "clip", "visible", "scroll"],
      V = () => ["auto", H, t],
      P = () => [H, t],
      z = () => ["", mt, It],
      J = () => ["auto", Vn, H],
      te = () => [
        "bottom",
        "center",
        "left",
        "left-bottom",
        "left-top",
        "right",
        "right-bottom",
        "right-top",
        "top",
      ],
      I = () => ["solid", "dashed", "dotted", "double", "none"],
      oe = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      O = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
      ],
      U = () => ["", "0", H],
      ae = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      q = () => [Vn, H];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [Tr],
        spacing: [mt, It],
        blur: ["none", "", Dt, H],
        brightness: q(),
        borderColor: [e],
        borderRadius: ["none", "", "full", Dt, H],
        borderSpacing: P(),
        borderWidth: z(),
        contrast: q(),
        grayscale: U(),
        hueRotate: q(),
        invert: U(),
        gap: P(),
        gradientColorStops: [e],
        gradientColorStopPositions: [gk, It],
        inset: V(),
        margin: V(),
        opacity: q(),
        padding: P(),
        saturate: q(),
        scale: q(),
        sepia: U(),
        skew: q(),
        space: P(),
        translate: P(),
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", "video", H] }],
        container: ["container"],
        columns: [{ columns: [Dt] }],
        "break-after": [{ "break-after": ae() }],
        "break-before": [{ "break-before": ae() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: [...te(), H] }],
        overflow: [{ overflow: $() }],
        "overflow-x": [{ "overflow-x": $() }],
        "overflow-y": [{ "overflow-y": $() }],
        overscroll: [{ overscroll: Y() }],
        "overscroll-x": [{ "overscroll-x": Y() }],
        "overscroll-y": [{ "overscroll-y": Y() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: [p] }],
        "inset-x": [{ "inset-x": [p] }],
        "inset-y": [{ "inset-y": [p] }],
        start: [{ start: [p] }],
        end: [{ end: [p] }],
        top: [{ top: [p] }],
        right: [{ right: [p] }],
        bottom: [{ bottom: [p] }],
        left: [{ left: [p] }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: ["auto", _r, H] }],
        basis: [{ basis: V() }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
        flex: [{ flex: ["1", "auto", "initial", "none", H] }],
        grow: [{ grow: U() }],
        shrink: [{ shrink: U() }],
        order: [{ order: ["first", "last", "none", _r, H] }],
        "grid-cols": [{ "grid-cols": [Tr] }],
        "col-start-end": [{ col: ["auto", { span: ["full", _r, H] }, H] }],
        "col-start": [{ "col-start": J() }],
        "col-end": [{ "col-end": J() }],
        "grid-rows": [{ "grid-rows": [Tr] }],
        "row-start-end": [{ row: ["auto", { span: [_r, H] }, H] }],
        "row-start": [{ "row-start": J() }],
        "row-end": [{ "row-end": J() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", H] }],
        "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", H] }],
        gap: [{ gap: [m] }],
        "gap-x": [{ "gap-x": [m] }],
        "gap-y": [{ "gap-y": [m] }],
        "justify-content": [{ justify: ["normal", ...O()] }],
        "justify-items": [
          { "justify-items": ["start", "end", "center", "stretch"] },
        ],
        "justify-self": [
          { "justify-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        "align-content": [{ content: ["normal", ...O(), "baseline"] }],
        "align-items": [
          { items: ["start", "end", "center", "baseline", "stretch"] },
        ],
        "align-self": [
          { self: ["auto", "start", "end", "center", "stretch", "baseline"] },
        ],
        "place-content": [{ "place-content": [...O(), "baseline"] }],
        "place-items": [
          { "place-items": ["start", "end", "center", "baseline", "stretch"] },
        ],
        "place-self": [
          { "place-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        p: [{ p: [w] }],
        px: [{ px: [w] }],
        py: [{ py: [w] }],
        ps: [{ ps: [w] }],
        pe: [{ pe: [w] }],
        pt: [{ pt: [w] }],
        pr: [{ pr: [w] }],
        pb: [{ pb: [w] }],
        pl: [{ pl: [w] }],
        m: [{ m: [y] }],
        mx: [{ mx: [y] }],
        my: [{ my: [y] }],
        ms: [{ ms: [y] }],
        me: [{ me: [y] }],
        mt: [{ mt: [y] }],
        mr: [{ mr: [y] }],
        mb: [{ mb: [y] }],
        ml: [{ ml: [y] }],
        "space-x": [{ "space-x": [j] }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": [j] }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", H, t] }],
        "min-w": [{ "min-w": [H, t, "min", "max", "fit"] }],
        "max-w": [
          {
            "max-w": [
              H,
              t,
              "none",
              "full",
              "min",
              "max",
              "fit",
              "prose",
              { screen: [Dt] },
              Dt,
            ],
          },
        ],
        h: [{ h: [H, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "min-h": [
          { "min-h": [H, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        "max-h": [
          { "max-h": [H, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        size: [{ size: [H, t, "auto", "min", "max", "fit"] }],
        "font-size": [{ text: ["base", Dt, It] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [
          {
            font: [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
              ha,
            ],
          },
        ],
        "font-family": [{ font: [Tr] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [
          {
            tracking: [
              "tighter",
              "tight",
              "normal",
              "wide",
              "wider",
              "widest",
              H,
            ],
          },
        ],
        "line-clamp": [{ "line-clamp": ["none", Vn, ha] }],
        leading: [
          {
            leading: [
              "none",
              "tight",
              "snug",
              "normal",
              "relaxed",
              "loose",
              mt,
              H,
            ],
          },
        ],
        "list-image": [{ "list-image": ["none", H] }],
        "list-style-type": [{ list: ["none", "disc", "decimal", H] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "placeholder-color": [{ placeholder: [e] }],
        "placeholder-opacity": [{ "placeholder-opacity": [x] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "text-color": [{ text: [e] }],
        "text-opacity": [{ "text-opacity": [x] }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...I(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: ["auto", "from-font", mt, It] },
        ],
        "underline-offset": [{ "underline-offset": ["auto", mt, H] }],
        "text-decoration-color": [{ decoration: [e] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: P() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              H,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", H] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-opacity": [{ "bg-opacity": [x] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: [...te(), xk] }],
        "bg-repeat": [
          { bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] },
        ],
        "bg-size": [{ bg: ["auto", "cover", "contain", bk] }],
        "bg-image": [
          {
            bg: [
              "none",
              { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
              wk,
            ],
          },
        ],
        "bg-color": [{ bg: [e] }],
        "gradient-from-pos": [{ from: [b] }],
        "gradient-via-pos": [{ via: [b] }],
        "gradient-to-pos": [{ to: [b] }],
        "gradient-from": [{ from: [g] }],
        "gradient-via": [{ via: [g] }],
        "gradient-to": [{ to: [g] }],
        rounded: [{ rounded: [a] }],
        "rounded-s": [{ "rounded-s": [a] }],
        "rounded-e": [{ "rounded-e": [a] }],
        "rounded-t": [{ "rounded-t": [a] }],
        "rounded-r": [{ "rounded-r": [a] }],
        "rounded-b": [{ "rounded-b": [a] }],
        "rounded-l": [{ "rounded-l": [a] }],
        "rounded-ss": [{ "rounded-ss": [a] }],
        "rounded-se": [{ "rounded-se": [a] }],
        "rounded-ee": [{ "rounded-ee": [a] }],
        "rounded-es": [{ "rounded-es": [a] }],
        "rounded-tl": [{ "rounded-tl": [a] }],
        "rounded-tr": [{ "rounded-tr": [a] }],
        "rounded-br": [{ "rounded-br": [a] }],
        "rounded-bl": [{ "rounded-bl": [a] }],
        "border-w": [{ border: [l] }],
        "border-w-x": [{ "border-x": [l] }],
        "border-w-y": [{ "border-y": [l] }],
        "border-w-s": [{ "border-s": [l] }],
        "border-w-e": [{ "border-e": [l] }],
        "border-w-t": [{ "border-t": [l] }],
        "border-w-r": [{ "border-r": [l] }],
        "border-w-b": [{ "border-b": [l] }],
        "border-w-l": [{ "border-l": [l] }],
        "border-opacity": [{ "border-opacity": [x] }],
        "border-style": [{ border: [...I(), "hidden"] }],
        "divide-x": [{ "divide-x": [l] }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": [l] }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{ "divide-opacity": [x] }],
        "divide-style": [{ divide: I() }],
        "border-color": [{ border: [o] }],
        "border-color-x": [{ "border-x": [o] }],
        "border-color-y": [{ "border-y": [o] }],
        "border-color-s": [{ "border-s": [o] }],
        "border-color-e": [{ "border-e": [o] }],
        "border-color-t": [{ "border-t": [o] }],
        "border-color-r": [{ "border-r": [o] }],
        "border-color-b": [{ "border-b": [o] }],
        "border-color-l": [{ "border-l": [o] }],
        "divide-color": [{ divide: [o] }],
        "outline-style": [{ outline: ["", ...I()] }],
        "outline-offset": [{ "outline-offset": [mt, H] }],
        "outline-w": [{ outline: [mt, It] }],
        "outline-color": [{ outline: [e] }],
        "ring-w": [{ ring: z() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: [e] }],
        "ring-opacity": [{ "ring-opacity": [x] }],
        "ring-offset-w": [{ "ring-offset": [mt, It] }],
        "ring-offset-color": [{ "ring-offset": [e] }],
        shadow: [{ shadow: ["", "inner", "none", Dt, kk] }],
        "shadow-color": [{ shadow: [Tr] }],
        opacity: [{ opacity: [x] }],
        "mix-blend": [
          { "mix-blend": [...oe(), "plus-lighter", "plus-darker"] },
        ],
        "bg-blend": [{ "bg-blend": oe() }],
        filter: [{ filter: ["", "none"] }],
        blur: [{ blur: [n] }],
        brightness: [{ brightness: [r] }],
        contrast: [{ contrast: [c] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", Dt, H] }],
        grayscale: [{ grayscale: [u] }],
        "hue-rotate": [{ "hue-rotate": [f] }],
        invert: [{ invert: [h] }],
        saturate: [{ saturate: [k] }],
        sepia: [{ sepia: [T] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
        "backdrop-blur": [{ "backdrop-blur": [n] }],
        "backdrop-brightness": [{ "backdrop-brightness": [r] }],
        "backdrop-contrast": [{ "backdrop-contrast": [c] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [u] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [f] }],
        "backdrop-invert": [{ "backdrop-invert": [h] }],
        "backdrop-opacity": [{ "backdrop-opacity": [x] }],
        "backdrop-saturate": [{ "backdrop-saturate": [k] }],
        "backdrop-sepia": [{ "backdrop-sepia": [T] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": [i] }],
        "border-spacing-x": [{ "border-spacing-x": [i] }],
        "border-spacing-y": [{ "border-spacing-y": [i] }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "none",
              "all",
              "",
              "colors",
              "opacity",
              "shadow",
              "transform",
              H,
            ],
          },
        ],
        duration: [{ duration: q() }],
        ease: [{ ease: ["linear", "in", "out", "in-out", H] }],
        delay: [{ delay: q() }],
        animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", H] }],
        transform: [{ transform: ["", "gpu", "none"] }],
        scale: [{ scale: [v] }],
        "scale-x": [{ "scale-x": [v] }],
        "scale-y": [{ "scale-y": [v] }],
        rotate: [{ rotate: [_r, H] }],
        "translate-x": [{ "translate-x": [M] }],
        "translate-y": [{ "translate-y": [M] }],
        "skew-x": [{ "skew-x": [C] }],
        "skew-y": [{ "skew-y": [C] }],
        "transform-origin": [
          {
            origin: [
              "center",
              "top",
              "top-right",
              "right",
              "bottom-right",
              "bottom",
              "bottom-left",
              "left",
              "top-left",
              H,
            ],
          },
        ],
        accent: [{ accent: ["auto", e] }],
        appearance: [{ appearance: ["none", "auto"] }],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              H,
            ],
          },
        ],
        "caret-color": [{ caret: [e] }],
        "pointer-events": [{ "pointer-events": ["none", "auto"] }],
        resize: [{ resize: ["none", "y", "x", ""] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": P() }],
        "scroll-mx": [{ "scroll-mx": P() }],
        "scroll-my": [{ "scroll-my": P() }],
        "scroll-ms": [{ "scroll-ms": P() }],
        "scroll-me": [{ "scroll-me": P() }],
        "scroll-mt": [{ "scroll-mt": P() }],
        "scroll-mr": [{ "scroll-mr": P() }],
        "scroll-mb": [{ "scroll-mb": P() }],
        "scroll-ml": [{ "scroll-ml": P() }],
        "scroll-p": [{ "scroll-p": P() }],
        "scroll-px": [{ "scroll-px": P() }],
        "scroll-py": [{ "scroll-py": P() }],
        "scroll-ps": [{ "scroll-ps": P() }],
        "scroll-pe": [{ "scroll-pe": P() }],
        "scroll-pt": [{ "scroll-pt": P() }],
        "scroll-pr": [{ "scroll-pr": P() }],
        "scroll-pb": [{ "scroll-pb": P() }],
        "scroll-pl": [{ "scroll-pl": P() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", H] },
        ],
        fill: [{ fill: [e, "none"] }],
        "stroke-w": [{ stroke: [mt, It, ha] }],
        stroke: [{ stroke: [e, "none"] }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
    };
  },
  jk = lk(Ck),
  Ek = (...e) => jk(ch(e)),
  Nk = G1("ui-button", {
    variants: {
      variant: {
        primary: "ui-button-primary",
        secondary: "ui-button-secondary",
        ghost: "ui-button-ghost",
        danger: "ui-button-danger",
      },
      size: { sm: "ui-button-sm", md: "", lg: "ui-button-lg" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }),
  ph = d.forwardRef(function (
    { variant: t, size: n, className: r, type: o = "button", ...a },
    i,
  ) {
    return s.jsx("button", {
      ref: i,
      type: o,
      className: Ek(Nk({ variant: t, size: n }), r),
      ...a,
    });
  });
class tl extends d.Component {
  constructor() {
    super(...arguments);
    K(this, "state", { failed: !1 });
  }
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
function gh({ message: e, children: t }) {
  return s.jsxs("div", {
    className: "space-y-3 rounded-lg border border-line2 bg-card p-4",
    children: [
      s.jsx("p", { role: "alert", className: "text-sm text-fg", children: e }),
      t,
    ],
  });
}
function nl({ route: e }) {
  const t = F();
  function n() {
    (e && window.history.replaceState(window.history.state, "", `#${e}`),
      window.location.reload());
  }
  return s.jsx(ph, {
    variant: "secondary",
    size: "sm",
    onClick: n,
    children: t("重新加载窗口", "Reload window"),
  });
}
const Pk = d.lazy(() =>
  pe(
    () => import("./JobProgress-DuqfJW-g.js"),
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    import.meta.url,
  ),
);
function Rk({ jobId: e, taskReturnTo: t }) {
  const n = F();
  return s.jsx(gh, {
    message: n("任务进度未能加载。", "Task progress could not load."),
    children: t
      ? s.jsx(nl, { route: t(e) })
      : s.jsx(Kt, {
          className: "ui-button ui-button-secondary ui-button-sm",
          to: `/batch?job_id=${encodeURIComponent(e)}`,
          children: n("在任务中心查看", "View in Task Center"),
        }),
  });
}
function yh({ taskReturnTo: e, ...t }) {
  return s.jsx(
    tl,
    {
      fallback: s.jsx(Rk, { jobId: t.jobId, taskReturnTo: e }),
      children: s.jsx(d.Suspense, {
        fallback: s.jsx("div", { role: "status", "aria-busy": "true" }),
        children: s.jsx(Pk, { ...t }),
      }),
    },
    t.jobId,
  );
}
function bh({
  urls: e,
  className: t = "h-16 w-12",
  fallback: n = "placeholder",
  imgTestId: r = "mirror-image-img",
  placeholderTestId: o = "mirror-image-placeholder",
  placeholder: a,
}) {
  const [i, l] = d.useState({ urls: e, idx: 0 });
  i.urls !== e && l({ urls: e, idx: 0 });
  const c = i.urls === e ? i.idx : 0,
    u = e[c];
  return !u && n === "hide"
    ? null
    : s.jsx("span", {
        className: `relative block shrink-0 overflow-hidden rounded-md bg-card2 ${t}`,
        "aria-hidden": !0,
        children: u
          ? s.jsx("img", {
              src: u,
              alt: "",
              loading: "lazy",
              decoding: "async",
              className: "h-full w-full object-cover",
              "data-testid": r,
              onError: () => l((f) => ({ urls: f.urls, idx: f.idx + 1 })),
            })
          : s.jsx("span", {
              className:
                "flex h-full w-full items-center justify-center text-muted",
              "data-testid": o,
              children: a ?? s.jsx(Wx, { size: 14, strokeWidth: 1.5 }),
            }),
      });
}
const Ak = [];
function Lk(e) {
  const t = Math.floor(e / 1e3),
    n = Math.floor(t / 60),
    r = t % 60;
  return `${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function Ik({ preview: e }) {
  const t = F(),
    n = e.cover_urls ?? Ak,
    r =
      typeof e.duration_ms == "number" && e.duration_ms > 0
        ? Lk(e.duration_ms)
        : null;
  return s.jsxs("div", {
    className: "flex gap-3 rounded-xl border border-transparent bg-card2 p-3",
    "data-testid": "home-preview-card",
    children: [
      s.jsx(bh, {
        urls: n,
        className: "h-20 w-14",
        fallback: "placeholder",
        imgTestId: "home-preview-cover",
        placeholderTestId: "home-preview-cover-placeholder",
      }),
      s.jsxs("div", {
        className: "flex min-w-0 flex-1 flex-col justify-center gap-1",
        children: [
          s.jsx("span", {
            className: "line-clamp-2 text-sm font-medium text-fg",
            title: e.title ?? void 0,
            "data-testid": "home-preview-title",
            children: e.title || t("(无标题)"),
          }),
          (e.author_nickname || r) &&
            s.jsxs("div", {
              className:
                "flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted",
              children: [
                e.author_nickname &&
                  s.jsx("span", {
                    "data-testid": "home-preview-author",
                    children: e.author_nickname,
                  }),
                e.author_nickname &&
                  r &&
                  s.jsx("span", { "aria-hidden": !0, children: "·" }),
                r &&
                  s.jsx("span", {
                    "data-testid": "home-preview-duration",
                    children: r,
                  }),
              ],
            }),
        ],
      }),
    ],
  });
}
function rl(e) {
  return (
    (e == null ? void 0 : e.kind) === "blocked" && e.reason === "storage_locked"
  );
}
const Dk = "select-none disabled:opacity-100 disabled:cursor-not-allowed",
  Mk = { primary: "primary", ghost: "secondary", danger: "danger" },
  Ok = {
    cyan: "hover:border-p-d",
    magenta: "hover:border-pink-d",
    amber: "hover:border-lemon-d",
    violet: "hover:border-lilac-d",
  };
function ke({
  variant: e = "primary",
  size: t = "md",
  accent: n = "cyan",
  leading: r,
  trailing: o,
  fullWidth: a = !1,
  className: i = "",
  children: l,
  ...c
}) {
  const u = e === "ghost" ? Ok[n] : "",
    f = a ? "w-full" : "";
  return s.jsxs(ph, {
    type: "button",
    variant: Mk[e],
    size: t,
    className: `${Dk} ${u} ${f} ${i}`,
    ...c,
    children: [r, s.jsx("span", { children: l }), o],
  });
}
const xh = {
  "zh-CN": {
    noLink: "暂时无法打开购买页，请重试或使用客服 QQ。",
    openFailed: "无法启动浏览器，请复制购买链接后手动打开。",
    network: (e) => `暂时无法打开购买页，请复制链接到浏览器重试。${e}`,
    invalidHandoff: "购买链接校验失败，请复制入口到浏览器重新打开。",
    other: "暂时无法打开购买页，请复制链接或使用客服 QQ。",
    copyLink: "复制购买链接",
    copied: "已复制，请粘贴到浏览器打开",
    copyFailed: (e) => `复制失败，请手动复制：${e}`,
    errorType: (e) => `错误类型：${e}`,
  },
  "en-US": {
    noLink: "Couldn't open the purchase page. Try again or email support.",
    openFailed:
      "Couldn't open your browser. Copy the purchase link and open it manually.",
    network: (e) =>
      `Couldn't open the purchase page. Copy the link into your browser and try again. ${e}`,
    invalidHandoff:
      "The purchase link failed verification. Copy it into your browser and open it again.",
    other: "Couldn't open the purchase page. Copy the link or email support.",
    copyLink: "Copy purchase link",
    copied: "Copied. Paste it into your browser",
    copyFailed: (e) => `Copy failed. Copy it manually: ${e}`,
    errorType: (e) => `Error type: ${e}`,
  },
};
function $k(e, t, n) {
  const r = xh[n];
  return t
    ? e === "open_failed"
      ? r.openFailed
      : e === "network_error"
        ? r.network(kn[n])
        : e === "invalid_handoff"
          ? r.invalidHandoff
          : r.other
    : r.noLink;
}
function Uk({ failure: e }) {
  const t = _((c) => c.uiLanguage),
    n = xh[t],
    [r, o] = d.useState(!1),
    [a, i] = d.useState(!1);
  async function l() {
    if (e.purchaseUrl)
      try {
        (await window.api.writeClipboard(e.purchaseUrl), o(!0), i(!1));
      } catch {
        i(!0);
      }
  }
  return s.jsxs("div", {
    className: "space-y-2",
    children: [
      s.jsx("p", {
        role: "alert",
        className: "text-xs text-bad",
        children: $k(e.code, !!e.purchaseUrl, t),
      }),
      e.purchaseUrl &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsxs("button", {
              type: "button",
              onClick: () => void l(),
              className:
                "inline-flex items-center gap-1.5 rounded border border-lemon-m px-3 py-2 text-xs text-lemon-d",
              children: [
                s.jsx(to, { size: 13, "aria-hidden": !0 }),
                r ? n.copied : n.copyLink,
              ],
            }),
            a &&
              s.jsx("p", {
                className: "break-all text-xs text-muted",
                children: n.copyFailed(e.purchaseUrl),
              }),
          ],
        }),
      s.jsx("p", {
        className: "text-xs text-muted",
        children: n.errorType(e.code),
      }),
    ],
  });
}
const Fk = {
    entry: {
      initial: "Get a beta activation code",
      renew: "Renew",
      gift: "Buy for someone else",
      opening: "Opening…",
      hintInitial: "Pick a plan and pay by scanning a code",
      hintInitialIntl: "Pick a plan and complete payment",
      hintRenew:
        "Access returns automatically after renewal. No need to re-enter the code",
      restored: "Your license is active again. No renewal needed",
      renewUnavailable:
        "Renewal is not available yet. Your current license is not affected",
    },
    title: {
      new: "Get a beta activation code",
      newSub:
        "Pick a plan and scan the code with your phone. Activation is automatic after payment.",
      extend: "Extend your license",
      extendSub:
        "Your activation code stays the same. Every bound device is extended automatically.",
      renewExpired: "Renew this activation code",
      renewExpiredSub:
        "Your activation code stays the same. Every bound device is restored after payment.",
      payment: "Scan to pay",
      resultNew: "Purchase complete",
      resultRenew: "Renewal complete",
    },
    offers: {
      loading: "Loading plans…",
      empty: "No plans are available right now. Please try again later.",
      days: (e) => `${e} days`,
      fromFirstActivation: "starts on first activation",
      lifetime: "Never expires",
      buy: (e) => `Buy ${e}`,
      savings: (e) => `Save ${e}`,
      renew: (e) => `Renew ${e}`,
      upgrade: (e) => `Upgrade ${e}`,
      creating: "Creating payment code…",
      sameFeatures: "Every plan unlocks the same beta features",
      haveCode: "I have a code",
      keyId: "Activation ID",
      currentExpiry: (e) => `Expires ${e}`,
      remaining: (e) => `${e} days left`,
      expiredBadge: "Expired",
      fromToday: "Starts today",
      addDays: (e) => `+${e} days`,
      fromTodayDays: (e) => `${e} days from today`,
      upgradeLifetime: "Upgrade to lifetime",
      expiryAfterRenewal: (e) => `Expires ${e} after renewal`,
      expiryOn: (e) => `Expires ${e}`,
      remainingNotCredited: (e) => `${e} remaining days not credited`,
      lifetimeFullPrice: "Full lifetime price; never expires after renewal",
      estimateNote:
        "Expiry dates on the cards are estimates. The server result after payment is final",
      buyNewInstead:
        "Buy a new activation code (does not extend the current code)",
      spareKey: (e, t) =>
        `You have an unused activation code (${e}, bought ${t}). Use it now without paying again.`,
      useSpare: "Use it now",
      activating: "Activating…",
    },
    payment: {
      scanHint: "Scan with your phone payment app",
      qrAlt: "Payment code",
      waitingNew: "Waiting for payment. Activation is automatic after payment",
      waitingRenew: "Waiting for payment. Renewal is automatic after payment",
      confirming: "Confirming the payment result. Do not pay again",
      notDetected:
        'No payment detected. If you already paid, choose "Check again"',
      checkAmount: "Check the amount shown on your phone",
      afterRenewal: (e) => `Expires ${e} after renewal (estimate)`,
      afterUpgrade: "Never expires after renewal",
      extendDays: (e) => `Extend +${e} days`,
      changeOffer: "Change plan",
      changeDuration: "Change duration",
      requery: "Check again",
      querying: "Checking…",
      refreshCode: "Get a new payment code",
      codeFailed: "The payment code failed to load",
      oldCodeWarning:
        "If you already paid with an earlier code, do not pay again. It will be processed automatically",
      openCheckout: "Open the payment page in your browser",
    },
    result: {
      revoked: "This code has been deactivated",
      revokedDetail: "If you need help, contact support with the purchase ID.",
      activated: "Activated",
      activatedUntil: (e) => `Beta enabled · valid until ${e}`,
      activatedLifetime: "Beta enabled · never expires",
      activatedPlain: "Beta enabled",
      start: "Get started",
      done: "Done",
      showKey: "Show activation code",
      hideKey: "Hide activation code",
      copyKey: "Copy activation code",
      copied: "Copied",
      copyFailed: "Copy failed",
      activating: "Purchase complete. Activating…",
      activationFailed: "Purchase complete, activation not finished",
      activationError: (e) =>
        `Activation failed (${e}). Retry or contact support.`,
      localFailure:
        "Your code arrived, but Video Download Tool could not save the license on this computer. Check disk space and permissions, then retry.",
      retryActivation: "Retry activation",
      savedActive:
        "Purchase complete. The code is saved and your current license is unchanged",
      useThisKey: "Use this code",
      replaceTitle: "Use this activation code?",
      replaceBody:
        "It replaces your current license. The remaining time is not transferred.",
      replaceConfirm: "Replace and activate",
      cancel: "Cancel",
      savedInactive: 'Purchase complete. Choose "Activate" to start using it',
      activate: "Activate",
      renewed: "Renewed",
      renewedUntil: (e) => `New expiry date ${e}`,
      upgraded: "Upgraded to lifetime",
      renewedElsewhere:
        "The renewal was applied to the code you paid for. This computer now uses a different license, so its expiry date is unchanged.",
      renewedSyncing: "Renewed. Syncing your license…",
      renewedSyncingDetail:
        "The expiry date is already extended on the server. It finishes once you are online; nothing else to do.",
      otherDevices:
        "Other devices bound to this code pick up the new expiry date once they are online.",
      renewFellBack:
        "The original code changed state, so a new activation code was issued and saved in your purchases.",
      review: "Manual review needed. Contact support with the purchase ID",
      expired: "No payment detected (expired)",
      expiredDetail:
        "If you already paid, copy the purchase ID and contact support.",
      purchaseId: "Purchase ID",
      copyPurchaseId: "Copy purchase ID",
    },
    errors: {
      network_error: "Unable to start the purchase right now",
      server_error: "Unable to start the purchase right now",
      rate_limited: (e) => `Too many attempts. Try again in ${e} min`,
      upgrade_required: "Update 视频下载工具 before purchasing",
      save_failed:
        "Could not save the purchase progress, so no payment code was created. Check disk space and pick a plan again.",
      records_unreadable: "Purchase records cannot be read right now",
      app_purchase_disabled:
        "In-app purchase is not available yet. Use the web purchase page",
      renewal_not_eligible: "This activation code cannot be renewed",
      offer_not_found: "This plan has changed. Please pick again",
      confirming: "Confirming the payment result. Do not pay again",
      not_found: "This purchase was not found. Please pick a plan again",
      open_failed: "Could not open the payment page. Please try again later",
      invalid_request: "Invalid request. Please pick a plan again",
      stopping: "The app is quitting. Reopen it and try again",
      service_starting: "Purchases are starting up. Try again in a moment.",
      retry: "Retry",
      buyNew: "Buy a new activation code",
      webFallback: "Buy on the web instead",
      webPaidWarning:
        "If you already paid, do not buy again. It arrives automatically once the network recovers",
      webOpenFailed:
        "Could not open the purchase page. Try again later or contact support.",
    },
    toast: {
      activated: "Activated",
      renewed: "Renewed",
      saved: "Activation code saved",
    },
    reminder: {
      badge: (e) => `${e} days left · Renew`,
      notice: (e) => `Beta expires in ${e} days`,
      noticeBody: "Renewing extends it. No need to activate again.",
      remainingParen: (e) => ` (${e} days left)`,
      expiringTitle: (e) => `${e} days left`,
      expiringHint: (e) =>
        `Expires ${e}. Renewing extends it without activating again`,
    },
    history: {
      title: "Purchased codes",
      hint: "Only purchases made on this computer are listed. They do not follow you to another computer.",
      unreadable: "Purchase records cannot be read right now",
      activated: "Activated",
      saved: "Saved · unused",
      delivered: "Awaiting activation",
      renewedState: "Applied",
      renewalDays: (e) => `Renewal +${e} days`,
      renewalLifetime: "Upgrade to lifetime",
      validUntil: (e) => `valid until ${e}`,
      syncing: "Syncing license…",
      renewedElsewhere: "Renewed on another code",
      revoked: "Deactivated",
      unfinished: (e) => `Unfinished purchases (${e})`,
      unfinishedHint:
        "If you paid but nothing arrived, contact support with the purchase ID",
      pending: "Pending",
      expired: "Expired",
      review: "Manual review",
    },
  },
  zk = {
    entry: {
      initial: "获取内测激活码",
      renew: "续费",
      gift: "为他人购买",
      opening: "正在打开…",
      hintInitial: "选择套餐并扫码付款",
      hintInitialIntl: "选择套餐并完成付款",
      hintRenew: "续费后自动恢复，不用重新输入激活码",
      restored: "授权已恢复，无需续费",
      renewUnavailable: "续费暂未开放，当前授权不受影响",
    },
    title: {
      new: "获取内测激活码",
      newSub: "选择套餐，用手机扫码付款，付款后自动激活。",
      extend: "延长有效期",
      extendSub: "激活码不变，所有已绑定的设备自动顺延。",
      renewExpired: "续费当前激活码",
      renewExpiredSub: "激活码不变，付款后所有已绑定的设备自动恢复。",
      payment: "扫码付款",
      resultNew: "购买完成",
      resultRenew: "续费完成",
    },
    offers: {
      loading: "正在读取套餐…",
      empty: "暂时没有可购买的套餐，请稍后再试。",
      days: (e) => `${e} 天`,
      fromFirstActivation: "首次激活起算",
      lifetime: "永久有效",
      buy: (e) => `购买 ${e}`,
      savings: (e) => `立省 ${e}`,
      renew: (e) => `续费 ${e}`,
      upgrade: (e) => `升级 ${e}`,
      creating: "正在生成付款码…",
      sameFeatures: "每个套餐解锁的内测版功能都一样",
      haveCode: "已有激活码",
      keyId: "激活码 ID",
      currentExpiry: (e) => `当前到期 ${e}`,
      remaining: (e) => `剩余 ${e} 天`,
      expiredBadge: "已到期",
      fromToday: "从今天起算",
      addDays: (e) => `+${e} 天`,
      fromTodayDays: (e) => `从今天起 ${e} 天`,
      upgradeLifetime: "升级为永久",
      expiryAfterRenewal: (e) => `续费后到期 ${e}`,
      expiryOn: (e) => `到期 ${e}`,
      remainingNotCredited: (e) => `剩余 ${e} 天不折算`,
      lifetimeFullPrice: "按永久卡全价，续费后永久有效",
      estimateNote: "卡片上的到期日为预估，以付款后服务端返回为准",
      buyNewInstead: "购买新的激活码（不延长原码）",
      spareKey: (e, t) =>
        `你有一枚未使用的激活码（${e}，${t} 购买），可以直接使用，不用再付款。`,
      useSpare: "直接使用",
      activating: "正在激活…",
    },
    payment: {
      scanHint: "请用手机付款 App 扫码",
      qrAlt: "付款码",
      waitingNew: "等待付款，付款后自动激活",
      waitingRenew: "等待付款，付款后自动续期",
      confirming: "正在确认付款结果，请勿重复付款",
      notDetected: "未检测到付款。如已付款，请点「重新查询」",
      checkAmount: "请核对手机上显示的金额",
      afterRenewal: (e) => `续费后到期 ${e}（预估）`,
      afterUpgrade: "续费后永久有效",
      extendDays: (e) => `延长 +${e} 天`,
      changeOffer: "更换套餐",
      changeDuration: "更换时长",
      requery: "重新查询",
      querying: "正在查询…",
      refreshCode: "重新获取付款码",
      codeFailed: "付款码加载失败",
      oldCodeWarning: "如已用旧付款码付款，请勿重复付款，到账后会自动处理",
      openCheckout: "在浏览器中打开付款页",
    },
    result: {
      activated: "已激活",
      revoked: "这枚激活码已被停用",
      revokedDetail: "如需帮助，请联系客服并提供购买编号。",
      activatedUntil: (e) => `内测版已启用 · 有效期至 ${e}`,
      activatedLifetime: "内测版已启用 · 永久有效",
      activatedPlain: "内测版已启用",
      start: "开始使用",
      done: "完成",
      showKey: "查看激活码",
      hideKey: "收起激活码",
      copyKey: "复制激活码",
      copied: "已复制",
      copyFailed: "复制失败",
      activating: "购买成功，正在激活…",
      activationFailed: "购买成功，激活未完成",
      activationError: (e) => `激活失败（${e}），可以重试或联系客服。`,
      localFailure:
        "激活码已到账，但没能写入这台电脑的授权。请检查磁盘空间和权限后重试。",
      retryActivation: "重试激活",
      savedActive: "购买成功，激活码已保存，当前授权不变",
      useThisKey: "使用此激活码",
      replaceTitle: "使用此激活码？",
      replaceBody: "将替换当前授权，剩余期限不会转移。",
      replaceConfirm: "替换并激活",
      cancel: "取消",
      savedInactive: "购买成功，点「激活」即可使用",
      activate: "激活",
      renewed: "已续费",
      renewedUntil: (e) => `新的到期日 ${e}`,
      upgraded: "已升级为永久",
      renewedElsewhere:
        "续费已计入付款时的那枚激活码。这台电脑现在用的是另一枚授权，它的到期日不变。",
      renewedSyncing: "已续费，正在同步授权…",
      renewedSyncingDetail:
        "到期日已在服务端延长，联网后自动完成，不需要任何操作。",
      otherDevices: "这个激活码绑定的其他设备，联网后会自动更新到新的到期日。",
      renewFellBack:
        "原激活码的状态已变化，本次改为发放一枚新激活码，已保存在购买记录里。",
      review: "需要人工核对，请联系客服并提供购买编号",
      expired: "未检测到付款（已过期）",
      expiredDetail: "如已付款，请复制购买编号联系客服。",
      purchaseId: "购买编号",
      copyPurchaseId: "复制购买编号",
    },
    errors: {
      network_error: "暂时无法开始购买",
      server_error: "暂时无法开始购买",
      rate_limited: (e) => `操作较频繁，请 ${e} 分钟后再试`,
      upgrade_required: "请先更新 视频下载工具 再购买",
      save_failed:
        "无法保存购买进度，没有生成付款码。请检查磁盘空间后重新选择套餐。",
      records_unreadable: "购买记录暂时无法读取",
      app_purchase_disabled: "App 内购买暂未开放，请改用网页购买",
      renewal_not_eligible: "这枚激活码不能续费",
      offer_not_found: "这个套餐已调整，请重新选择",
      confirming: "正在确认付款结果，请勿重复付款",
      not_found: "找不到这笔购买，请重新选择套餐",
      open_failed: "无法打开付款页，请稍后重试",
      invalid_request: "请求无效，请重新选择套餐",
      stopping: "应用正在退出，请重新打开后再试",
      service_starting: "购买服务正在启动，请稍后重试",
      retry: "重试",
      buyNew: "购买新的激活码",
      webFallback: "改用网页购买",
      webPaidWarning: "如已付款，请勿重复购买，网络恢复后会自动到账",
      webOpenFailed: "暂时无法打开购买页，请稍后重试或联系客服。",
    },
    toast: { activated: "已激活", renewed: "已续费", saved: "激活码已保存" },
    reminder: {
      badge: (e) => `还剩 ${e} 天 · 续费`,
      notice: (e) => `内测版 ${e} 天后到期`,
      noticeBody: "续费后顺延，不用重新激活。",
      remainingParen: (e) => `（剩余 ${e} 天）`,
      expiringTitle: (e) => `还剩 ${e} 天`,
      expiringHint: (e) => `${e} 到期，续费后顺延，不用重新激活`,
    },
    history: {
      title: "已购激活码",
      hint: "只记录这台电脑上的购买，换电脑不会自动出现。",
      unreadable: "购买记录暂时无法读取",
      activated: "已激活",
      saved: "已保存 · 未使用",
      delivered: "待激活",
      renewedState: "已生效",
      renewalDays: (e) => `续费 +${e} 天`,
      renewalLifetime: "升级为永久",
      validUntil: (e) => `有效期至 ${e}`,
      syncing: "正在同步授权…",
      renewedElsewhere: "已续费到另一枚激活码",
      revoked: "已停用",
      unfinished: (e) => `未完成的购买（${e}）`,
      unfinishedHint: "如已付款但未到账，请联系客服并提供购买编号",
      pending: "待确认",
      expired: "已过期",
      review: "需人工核对",
    },
  },
  Es = { "zh-CN": zk, "en-US": Fk };
function ol() {
  const e = _((t) => t.uiLanguage);
  return { copy: Es[e], language: e };
}
function es(e) {
  return e
    ? e.kind === "active"
      ? typeof e.entitlementExpiresAt == "number"
        ? "extend"
        : null
      : e.kind === "unactivated"
        ? "initial"
        : e.reason === "expired"
          ? "renewal"
          : "support"
    : "loading";
}
async function vh(e, { english: t = !1 } = {}) {
  var o, a, i, l;
  const n =
      (a = (o = window.api) == null ? void 0 : o.license) == null
        ? void 0
        : a.openPurchase,
    r = t
      ? (l = (i = window.api) == null ? void 0 : i.license) == null
        ? void 0
        : l.openEnglishPurchase
      : void 0;
  if (typeof r != "function" && typeof n != "function")
    return { ok: !1, code: "purchase_unavailable" };
  try {
    return await (typeof r == "function" ? r() : n(e));
  } catch {
    return { ok: !1, code: "purchase_unavailable" };
  }
}
function wh(e) {
  return e === "renewal" || e === "extend" ? "renewal" : "initial";
}
function ui(e) {
  return e === "renewal" || e === "extend";
}
function Bc(e, t, n) {
  const r = n.purchases.find((a) => a.purchaseId === n.currentPurchaseId);
  if (r) return { kind: "modal", mode: r.mode, purchaseId: r.purchaseId };
  const o =
    e === "extend" ? { kind: "unavailable" } : { kind: "web", scene: wh(e) };
  return t
    ? t.ok
      ? t.catalog.appPurchase
        ? ui(e)
          ? t.catalog.appRenewal
            ? { kind: "modal", mode: "renew" }
            : e === "renewal"
              ? { kind: "modal", mode: "new" }
              : { kind: "unavailable" }
          : { kind: "modal", mode: "new" }
        : o
      : t.code === "app_purchase_disabled"
        ? o
        : { kind: "modal", mode: ui(e) ? "renew" : "new", failure: t }
    : o;
}
function sl(e, t) {
  return t === "en-US" && (e == null ? void 0 : e.intlCheckout) === !0;
}
function Bk(e, t, n) {
  return (
    (e == null ? void 0 : e.ok) === !0 &&
    sl(e.catalog, t) &&
    !n.recordsUnreadable &&
    n.currentPurchaseId === null
  );
}
function Wk(e, t) {
  return !t ||
    e.kind !== "modal" ||
    e.mode !== "new" ||
    e.purchaseId ||
    e.failure
    ? e
    : { kind: "web", scene: "initial" };
}
function Hk(e, t) {
  if (!ui(e)) return e;
  const n = es(t);
  return n === "renewal" || n === "extend"
    ? e === "renewal" && n === "extend"
      ? "restored"
      : n
    : e === "renewal" && (t == null ? void 0 : t.kind) === "active"
      ? "restored"
      : "closed";
}
const Yk = { recordsUnreadable: !1, purchases: [], currentPurchaseId: null },
  lA = 60,
  Vk = (e) => e,
  Wc = 8e3,
  qk = "…(truncated)",
  Xk = "/api/v1/telegram",
  Gk = "license_required",
  Jk = "timeout",
  Kk = "免费版同时只能进行一个下载任务",
  Qk = "标准版同时只能进行一个下载任务，激活内测版可同时进行多个任务",
  Zk = "内测服务未运行，暂按标准版处理：同时只能进行一个任务",
  kh = 429;
function eS(e) {
  let t;
  if (e == null) t = String(e);
  else if (e instanceof Error)
    t = `${e.name}: ${e.message}
${e.stack ?? ""}`;
  else if (typeof e == "string") t = e;
  else if (typeof e == "object")
    try {
      t = JSON.stringify(e, null, 2);
    } catch {
      t = Object.prototype.toString.call(e);
    }
  else t = String(e);
  return (t.length > Wc && (t = t.slice(0, Wc) + qk), t);
}
function Sh(e) {
  if (typeof e == "object" && e !== null) {
    const r = e;
    if (typeof r.status == "number") return r.status;
    if (typeof r.statusCode == "number") return r.statusCode;
    if (typeof r.response == "object" && r.response !== null) {
      const o = r.response;
      if (typeof o.status == "number") return o.status;
    }
  }
  const n = _h(e).match(/\b(\d{3})\b/);
  if (n) {
    const r = Number(n[1]);
    if (r >= 100 && r < 600) return r;
  }
  return null;
}
function tS(e) {
  if (typeof e != "object" || e === null) return;
  const t = e.body;
  if (typeof t == "string")
    try {
      const n = JSON.parse(t);
      return typeof n == "object" && n !== null ? n.detail : void 0;
    } catch {
      return;
    }
}
function _h(e) {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (typeof e == "object" && e !== null) {
    const t = e.message;
    if (typeof t == "string") return t;
  }
  return "";
}
function nS(e, t) {
  return {
    class: "unauthenticated",
    userMessage: t(
      "Telegram 会话失效或无访问权限，请在 Telegram 页重新登录",
      "Telegram session expired or access denied. Sign in again on the Telegram page.",
    ),
    rawDetails: e,
  };
}
function rS(e) {
  return Sh(e) === kh && tS(e) === Kk;
}
function oS(e, t, n) {
  if (!rS(e)) return null;
  if (Nd(ne.getState()))
    return {
      class: "activation",
      userMessage: n(
        Zk,
        "Beta service is not running; treated as Standard for now: one task at a time.",
      ),
      rawDetails: t,
    };
  const r = { label: n("前往激活", "Activate"), kind: "openLicenseSettings" };
  return {
    class: "activation",
    userMessage: n(
      Qk,
      "Standard runs one download task at a time. Activate Beta to run several at once.",
    ),
    primaryAction: r,
    rawDetails: t,
  };
}
function ts(e, t = Vk) {
  const n = eS(e),
    r = Sh(e),
    o = _h(e).toLowerCase(),
    a = n.toLowerCase();
  if (
    r === 403 &&
    (a.includes("requires activation") ||
      a.includes("activation required") ||
      a.includes(Gk))
  ) {
    const l = a.includes("batch download requires activation"),
      c = a.includes("content sync requires activation");
    return {
      class: "activation",
      userMessage: l
        ? t(
            "批量任务需要先启用 视频下载工具",
            "Batch tasks require 视频下载工具 to be enabled first",
          )
        : c
          ? t(
              "同步功能需要先启用 视频下载工具",
              "Sync requires 视频下载工具 to be enabled first",
            )
          : t(
              "该功能需要先启用 视频下载工具",
              "This feature requires 视频下载工具 to be enabled first",
            ),
      primaryAction: {
        label: t("前往激活", "Activate"),
        kind: "openLicenseSettings",
      },
      rawDetails: n,
    };
  }
  if ((r === 401 || r === 403) && a.includes(Xk)) return nS(n, t);
  if (r === 401 || r === 403)
    return {
      class: "unauthenticated",
      userMessage: t("需要重新登录抖音", "Sign in to Douyin again"),
      primaryAction: {
        label: t("登录抖音", "Sign in to Douyin"),
        kind: "relogin",
      },
      rawDetails: n,
    };
  const i = oS(e, n, t);
  return (
    i ||
    (r === kh ||
    o.includes("rate") ||
    o.includes("too many requests") ||
    a.includes("too many requests")
      ? {
          class: "rate-limited",
          userMessage: t(
            "请求过于频繁，请稍后再试",
            "Too many requests. Try again later.",
          ),
          primaryAction: { label: t("重试", "Retry"), kind: "retry" },
          rawDetails: n,
        }
      : e instanceof TypeError ||
          o === Jk ||
          o.includes("failed to fetch") ||
          o.includes("networkerror") ||
          a.includes("failed to fetch") ||
          a.includes("networkerror")
        ? {
            class: "network",
            userMessage: t(
              "网络连接异常，请检查网络后重试",
              "Network error. Check your connection and retry.",
            ),
            primaryAction: { label: t("重试", "Retry"), kind: "retry" },
            rawDetails: n,
          }
        : a.includes("unsupported url") || o.includes("unsupported url")
          ? {
              class: "unsupported-url",
              userMessage: t("该链接暂不支持", "This link is not supported"),
              rawDetails: n,
            }
          : r != null && r >= 400 && r < 600
            ? {
                class: "backend",
                userMessage: t(
                  "后端处理失败，请稍后再试",
                  "The service failed to process this. Try again later.",
                ),
                primaryAction: { label: t("重试", "Retry"), kind: "retry" },
                rawDetails: n,
              }
            : {
                class: "unknown",
                userMessage: t("操作失败", "Operation failed"),
                rawDetails: n,
              })
  );
}
const sS = 5,
  aS = 6e4,
  vn = [];
function Th(e) {
  for (; vn.length > 0 && e - vn[0].recordedAt > aS;) vn.shift();
}
function iS(e, t) {
  const n = Date.now();
  (Th(n),
    vn.length >= sS && vn.shift(),
    vn.push({ fn: e, label: t, recordedAt: n }));
}
async function lS() {
  const e = Date.now();
  Th(e);
  const t = vn.pop();
  if (!t) return !1;
  try {
    await t.fn();
  } catch {}
  return !0;
}
const cS = { info: 4e3, success: 4e3, warn: 6e3, error: 8e3 };
let Hc = 0;
function uS() {
  return ((Hc += 1), `t-${Date.now()}-${Hc}`);
}
const ma = new Map(),
  Xe = Me((e, t) => ({
    toasts: [],
    push: (n) => {
      const r = uS(),
        o = n.timeout ?? cS[n.variant],
        a = { id: r, timeout: o, ...n };
      return (
        e((i) => ({ toasts: [...i.toasts.slice(-2), a] })),
        o > 0 &&
          ma.set(
            r,
            setTimeout(() => t().dismiss(r), o),
          ),
        r
      );
    },
    dismiss: (n) => {
      const r = ma.get(n);
      (r && (clearTimeout(r), ma.delete(n)),
        e((o) => ({ toasts: o.toasts.filter((a) => a.id !== n) })));
    },
  }));
let yn = null;
function dS(e) {
  yn = e;
}
function fS(e) {
  yn && yn(e);
}
function hS(e, t) {
  if (!e) return;
  const n = () => {
    switch (e.kind) {
      case "relogin":
        window.api.openLoginWindow();
        return;
      case "retry":
        lS().then((r) => {
          r ||
            Xe.getState().push({
              variant: "info",
              message: t(
                "没有可重试的操作，请重新触发原操作",
                "Nothing to retry. Trigger the action again.",
              ),
            });
        });
        return;
      case "openSettings":
        yn && yn("/settings");
        return;
      case "openLicenseSettings":
        yn && yn("/settings?section=license");
        return;
      case "viewDetails":
        return;
    }
  };
  return { label: e.label, onClick: n };
}
const D = {
    info: (e, t) =>
      Xe.getState().push({ variant: "info", message: e, title: t }),
    success: (e, t) =>
      Xe.getState().push({ variant: "success", message: e, title: t }),
    warn: (e, t) =>
      Xe.getState().push({ variant: "warn", message: e, title: t }),
    error: (e, t) =>
      Xe.getState().push({ variant: "error", message: e, title: t }),
    errorFrom: (e, t) => {
      t != null && t.retry && iS(t.retry);
      const n = Qt(_.getState().uiLanguage),
        r = ts(e, n),
        o = hS(r.primaryAction, n);
      return Xe.getState().push({
        variant: "error",
        message: r.userMessage,
        primaryAction: o,
        expandable: {
          label: n("查看详情", "View details"),
          body: r.rawDetails,
        },
        timeout: 3e3,
      });
    },
  },
  mS = new Set(["pending", "delivered"]),
  pS = { activated: "activated", saved: "saved", renewed: "renewed" };
function Ch(e) {
  return new Map(e.purchases.map((t) => [t.purchaseId, t.state]));
}
function gS(e, t) {
  if (!e || e.recordsUnreadable || t.recordsUnreadable) return [];
  const n = Ch(e),
    r = [];
  for (const { purchaseId: o, state: a } of t.purchases) {
    const i = n.get(o),
      l = pS[a];
    l &&
      i !== void 0 &&
      i !== a &&
      mS.has(i) &&
      r.push({ kind: l, purchaseId: o });
  }
  return r;
}
function yS(e, t) {
  if (!e) return null;
  const n = Ch(e),
    r = t.purchases.find(
      (o) =>
        n.get(o.purchaseId) === "pending" &&
        o.state !== "pending" &&
        o.state !== "expired",
    );
  return (r == null ? void 0 : r.purchaseId) ?? null;
}
const bS = 3e3;
function Uo() {
  var e;
  return (e = window.api) == null ? void 0 : e.purchase;
}
function di() {
  return Es[_.getState().uiLanguage];
}
async function jh(e = bS) {
  let t;
  const n = new Promise((o) => {
      t = setTimeout(o, e);
    }),
    r = ne
      .getState()
      .refresh("background")
      .then(
        () => {},
        () => {},
      );
  return (await Promise.race([r, n]), clearTimeout(t), ne.getState().status);
}
async function xS(e) {
  return e !== "renewal" && e !== "extend" ? e : Hk(e, await jh());
}
const vS = { ok: !1, code: "renewal_not_eligible" };
function Yc(e) {
  return (
    me.setState({ modal: e }),
    ne.getState().closeActivation(),
    { kind: "opened" }
  );
}
async function wS(e, t) {
  const n = await e.list().catch(() => me.getState().snapshot);
  if ((me.getState().applySnapshot(n), n.currentPurchaseId !== null))
    return Bc(t, null, n);
  const r = await me.getState().loadCatalog(),
    o = Bk(r, _.getState().uiLanguage, n);
  return Wk(Bc(t, r, n), o);
}
function kS(e) {
  const t = sl(me.getState().catalog, _.getState().uiLanguage);
  return vh(e, { english: t });
}
async function SS(e) {
  const t = Uo();
  if (!t) return { kind: "web", result: await vh(wh(e)) };
  const n = await xS(e);
  if (n === "restored")
    return (D.success(di().entry.restored), { kind: "none" });
  if (n === "closed")
    return Yc({ mode: "renew", purchaseId: null, failure: vS });
  const r = await wS(t, n);
  if (r.kind === "web") return { kind: "web", result: await kS(r.scene) };
  if (r.kind === "unavailable")
    return (D.info(di().entry.renewUnavailable), { kind: "none" });
  const o = Yc({
    mode: r.mode,
    purchaseId: r.purchaseId ?? null,
    failure: r.failure ?? null,
  });
  return (me.getState().sweep(), o);
}
const me = Me((e, t) => ({
    snapshot: Yk,
    loaded: !1,
    catalog: null,
    modal: null,
    expiring: null,
    setExpiring: (n) => e({ expiring: n }),
    init() {
      const n = Uo();
      return n
        ? (n
            .list()
            .then((r) => t().applySnapshot(r))
            .catch(() => {}),
          n.onChanged((r) => t().applySnapshot(r)))
        : () => {};
    },
    applySnapshot(n) {
      const { snapshot: r, loaded: o, modal: a } = t(),
        i = o ? r : null;
      if ((e({ snapshot: n, loaded: !0 }), a)) {
        const l = yS(i, n);
        l && t().patchModal({ purchaseId: l, failure: null });
        return;
      }
      for (const l of gS(i, n)) D.success(di().toast[l.kind]);
    },
    async loadCatalog() {
      const n = Uo();
      if (!n) return null;
      const r = await n
        .getCatalog()
        .catch(() => ({ ok: !1, code: "network_error" }));
      return (r.ok && e({ catalog: r.catalog }), r);
    },
    async ensureCatalog() {
      t().catalog || (await t().loadCatalog());
    },
    async sweep() {
      const n = Uo();
      n &&
        (await n
          .queryAll()
          .then((r) => t().applySnapshot(r))
          .catch(() => {}));
    },
    openEntry: SS,
    patchModal(n) {
      const { modal: r } = t();
      r && e({ modal: { ...r, ...n } });
    },
    closeModal: () => e({ modal: null }),
  })),
  $r = "",
  Ur = "",
  Eh = {
    "zh-CN": { value: $r, label: `复制客服 QQ ${$r}`, copied: "已复制客服 QQ" },
    "en-US": {
      value: Ur,
      label: `Copy support email ${Ur}`,
      copied: "Support email copied",
    },
  },
  cA = "获取内测激活码";
function _S(e, t) {
  return (
    "app-no-drag ui-button ui-button-lg w-full disabled:cursor-wait disabled:opacity-60 " +
    (e ? "ui-button-secondary " : "ui-button-primary ") +
    t
  );
}
const TS =
  "app-no-drag ui-button ui-button-secondary ui-button-sm disabled:cursor-wait disabled:opacity-60 ";
function CS(e, t) {
  return e === "gift"
    ? t.entry.gift
    : e === "initial"
      ? t.entry.initial
      : t.entry.renew;
}
function jS(e, t) {
  const { copy: n, language: r } = ol(),
    o = me((c) => c.catalog),
    a = me((c) => c.ensureCatalog),
    i = e === "renewal" || e === "extend",
    l = t && !i && r === "en-US";
  return (
    d.useEffect(() => {
      l && a();
    }, [l, a]),
    i
      ? n.entry.hintRenew
      : sl(o, r)
        ? n.entry.hintInitialIntl
        : n.entry.hintInitial
  );
}
function ES({ language: e, copied: t, onCopy: n }) {
  const r = Eh[e];
  return s.jsxs("button", {
    type: "button",
    onClick: n,
    "aria-label": r.label,
    className:
      "inline-flex items-center gap-1.5 rounded text-xs text-muted hover:text-fg2",
    children: [
      s.jsx(to, { size: 13, strokeWidth: 1.6 }),
      t ? r.copied : r.label,
    ],
  });
}
function al({
  target: e,
  secondary: t = !1,
  compact: n = !1,
  className: r = "",
}) {
  return null;
  const o = d.useId(),
    { copy: a, language: i } = ol(),
    l = me((w) => w.openEntry),
    c = jS(e, !n),
    [u, f] = d.useState(!1),
    [h, m] = d.useState(null),
    [g, b] = d.useState(!1);
  async function p() {
    (f(!0), m(null));
    try {
      const w = await l(e);
      m(w.kind === "web" && !w.result.ok ? w.result : null);
    } catch {
      m({ ok: !1, code: "purchase_unavailable" });
    } finally {
      f(!1);
    }
  }
  async function y() {
    (await window.api.writeClipboard(Eh[i].value),
      b(!0),
      window.setTimeout(() => b(!1), 1500));
  }
  const x = CS(e, a);
  return s.jsxs("div", {
    className: n ? "space-y-2" : "space-y-2.5",
    "data-testid": `purchase-entry-${e}`,
    children: [
      s.jsxs("button", {
        type: "button",
        disabled: u,
        onClick: p,
        "aria-label": x,
        "aria-describedby": n ? void 0 : o,
        "aria-busy": u,
        className: n ? TS + r : _S(t, r),
        children: [
          !n &&
            (u
              ? s.jsx(Kn, {
                  size: 17,
                  className: "animate-spin",
                  "aria-hidden": !0,
                })
              : s.jsx(Ai, { size: 17, strokeWidth: 1.8, "aria-hidden": !0 })),
          u ? a.entry.opening : x,
        ],
      }),
      !n &&
        s.jsx("p", {
          id: o,
          className: "text-center text-xs leading-relaxed text-muted",
          children: c,
        }),
      h &&
        s.jsxs("div", {
          className: "space-y-1.5",
          children: [
            s.jsx(Uk, { failure: h }),
            s.jsx(ES, { language: i, copied: g, onCopy: () => void y() }),
          ],
        }),
    ],
  });
}
const NS = {
    "zh-CN": {
      value: $r,
      text: `QQ: ${$r}`,
      label: `复制 QQ: ${$r}`,
      title: "点击复制 QQ",
      copied: "已复制",
    },
    "en-US": {
      value: Ur,
      text: `Email: ${Ur}`,
      label: `Copy support email: ${Ur}`,
      title: "Click to copy email",
      copied: "Copied",
    },
  },
  PS = 1500;
function Nh({ className: e = "" }) {
  return null;
  const [t, n] = d.useState(!1),
    r = NS[_((a) => a.uiLanguage)];
  async function o() {
    (await window.api.writeClipboard(r.value),
      n(!0),
      window.setTimeout(() => n(!1), PS));
  }
  return s.jsxs("button", {
    type: "button",
    className:
      "app-no-drag inline-flex items-center gap-1.5 rounded text-left text-xs text-muted transition-colors hover:text-fg2 " +
      e,
    "aria-label": r.label,
    title: r.title,
    onClick: o,
    children: [
      s.jsx("span", { children: r.text }),
      s.jsx(to, { size: 13, strokeWidth: 1.6 }),
      t && s.jsx("span", { className: "text-ok", children: r.copied }),
    ],
  });
}
const RS = {
    "zh-CN": {
      title: "内测版 · 无法读取授权",
      retry: "重试",
      retrying: "正在重试…",
    },
    "en-US": {
      title: "Beta · License unreadable",
      retry: "Retry",
      retrying: "Retrying…",
    },
  },
  _o = {
    "zh-CN": "仍无法读取授权文件。请退出并重新打开 视频下载工具 后再试。",
    "en-US":
      "Still unable to read the license file. Quit and reopen 视频下载工具, then try again.",
  },
  AS = {
    "zh-CN": {
      mac: {
        body: "系统钥匙串拒绝了访问，授权文件仍在。退出并重新打开 视频下载工具，在钥匙串弹窗里选「始终允许」即可恢复。每次升级后 macOS 都可能再询问一次是否允许 视频下载工具 访问「douyin-downloader-desktop Safe Storage」。",
        stillLocked:
          "仍无法读取授权文件。请退出并重新打开 视频下载工具，在钥匙串弹窗里选「始终允许」。",
      },
      windows: {
        body: "系统凭据（DPAPI）无法解密授权，授权文件仍在。",
        stillLocked: _o["zh-CN"],
      },
      other: {
        body: "系统凭据存储拒绝了访问，授权文件仍在。",
        stillLocked: _o["zh-CN"],
      },
    },
    "en-US": {
      mac: {
        body: 'The macOS Keychain denied access. Your license file is still on this device. Quit and reopen 视频下载工具, then choose "Always Allow" in the Keychain prompt. macOS may ask again after each update whether 视频下载工具 may access "douyin-downloader-desktop Safe Storage".',
        stillLocked:
          'Still unable to read the license file. Quit and reopen 视频下载工具, then choose "Always Allow" in the Keychain prompt.',
      },
      windows: {
        body: "Windows credential protection (DPAPI) could not decrypt the license. Your license file is still on this device.",
        stillLocked: _o["en-US"],
      },
      other: {
        body: "The system credential store denied access. Your license file is still on this device.",
        stillLocked: _o["en-US"],
      },
    },
  };
function il(e, t = Gu()) {
  return { ...RS[e], ...AS[e][t] };
}
const LS =
  "ui-button ui-button-primary ui-button-lg w-full text-sm font-semibold transition-colors disabled:cursor-wait";
function IS() {
  const e = ne((i) => i.retryStorage),
    [t, n] = d.useState(!1),
    [r, o] = d.useState(!1);
  async function a() {
    (n(!0), o(!1));
    try {
      const i = await e();
      o(rl(i));
    } catch {
      o(!0);
    } finally {
      n(!1);
    }
  }
  return { pending: t, stillLocked: r, retry: a };
}
function Ph({ language: e }) {
  const t = il(e),
    { pending: n, stillLocked: r, retry: o } = IS();
  return s.jsxs("div", {
    className: "space-y-2",
    children: [
      s.jsxs("button", {
        type: "button",
        onClick: () => void o(),
        disabled: n,
        className: LS,
        children: [
          n
            ? s.jsx(Kn, { size: 14, className: "animate-spin" })
            : s.jsx(gs, { size: 14, strokeWidth: 2 }),
          n ? t.retrying : t.retry,
        ],
      }),
      r &&
        s.jsx("p", {
          role: "status",
          className: "text-xs leading-relaxed text-muted",
          children: t.stillLocked,
        }),
    ],
  });
}
function uA({ language: e, secondary: t }) {
  const n = il(e);
  return s.jsxs("div", {
    className: "grid items-center gap-6 xl:grid-cols-[minmax(0,1fr)_280px]",
    children: [
      s.jsxs("div", {
        className: "space-y-4",
        children: [
          s.jsxs("div", {
            className: "flex items-center gap-3",
            children: [
              s.jsx("span", {
                className:
                  "grid h-10 w-10 place-items-center rounded-xl bg-lemon-m text-lemon-d",
                children: s.jsx(Di, { size: 20, strokeWidth: 1.5 }),
              }),
              s.jsx("div", {
                className: "text-sm font-semibold text-fg",
                children: n.title,
              }),
            ],
          }),
          s.jsx("p", {
            className: "text-sm leading-relaxed text-fg2",
            children: n.body,
          }),
        ],
      }),
      s.jsxs("div", {
        className:
          "space-y-3 border-t border-line pt-4 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0",
        children: [s.jsx(Ph, { language: e }), t],
      }),
    ],
  });
}
function DS(e) {
  const t = e == null ? void 0 : e.lastCheck;
  return (t == null ? void 0 : t.ok) === !1 && t.networkSuspected === !0;
}
function Rh() {
  const e = ne((l) => l.refresh),
    t = ne((l) => DS(l.serverNotice)),
    [n, r] = d.useState(!1),
    [o, a] = d.useState(null);
  return {
    retrying: n,
    retryError: o,
    retry: async () => {
      if (!n) {
        (r(!0), a(null));
        try {
          await e();
        } catch (l) {
          a(l instanceof Error ? l.message : String(l));
        } finally {
          r(!1);
        }
      }
    },
    networkIssue: t,
  };
}
const Ah = {
    "zh-CN": {
      startup_timeout:
        "等待启动超时，可能是电脑当时比较忙，或首次启动要整理的数据较多。",
      exited_early: "服务启动后很快就退出了。",
      stopped_responding: "服务在运行中停止响应，自动重启也没有成功。",
      other: "启动时出了错。",
    },
    "en-US": {
      startup_timeout:
        "It timed out while starting. The computer may have been busy, or there was a lot of data to prepare.",
      exited_early: "It exited shortly after starting.",
      stopped_responding:
        "It stopped responding while running, and the automatic restart didn't help.",
      other: "Something went wrong while starting.",
    },
  },
  MS = { "zh-CN": "技术详情", "en-US": "Technical details" },
  Lh = {
    "zh-CN": (e) => `重试失败：${e}`,
    "en-US": () => "Retry failed. Please try again later.",
  },
  OS = "0X-42/douzy",
  $S = `https://github.com/${OS}/releases`,
  gn = `${$S}/latest`;
function US(e) {
  if (!e) return gn;
  let t;
  try {
    t = new URL(e);
  } catch {
    return gn;
  }
  if (t.protocol !== "https:" || t.username || t.password) return gn;
  if (t.origin !== "https://github.com") return e;
  const n = "/jiji262/douyin-downloader/releases",
    r = t.pathname.replace(/\/$/, "");
  return r === n || r === n + "/latest"
    ? gn
    : r.startsWith(n + "/latest/download/")
      ? gn + r.slice((n + "/latest").length) + t.search + t.hash
      : e;
}
const FS = gn,
  en = {
    "zh-CN": {
      upgrade_required: {
        label: "需要更新",
        body: "授权正常，但当前版本已停止校验，请下载新版本。",
      },
      rebind_required: {
        label: "需要重新激活",
        body: "检测到授权在另一台设备上使用，请在本机重新输入激活码。",
      },
      download: "下载新版本",
    },
    "en-US": {
      upgrade_required: {
        label: "Update required",
        body: "Your license is valid, but this version is no longer verified. Please download the new version.",
      },
      rebind_required: {
        label: "Re-activation required",
        body: "This license appears to be in use on another device. Enter your activation code again on this device.",
      },
      download: "Download new version",
    },
  },
  zS =
    "ui-button ui-button-primary ui-button-lg w-full text-sm font-semibold transition-colors";
function Vc(e) {
  return e === "upgrade_required" || e === "rebind_required";
}
function Ns(e) {
  return (e == null ? void 0 : e.kind) === "blocked"
    ? Vc(e.reason)
      ? e.reason
      : null
    : (e == null ? void 0 : e.kind) === "active" && Vc(e.attention)
      ? e.attention
      : null;
}
function BS(e) {
  if (
    (e == null ? void 0 : e.kind) === "active" ||
    (e == null ? void 0 : e.kind) === "blocked"
  )
    return e.upgradeDownloadUrls;
}
function WS(...e) {
  for (const t of e) {
    const n = t == null ? void 0 : t.find((r) => r.startsWith("https://"));
    if (n) return US(n);
  }
  return FS;
}
function ll({ language: e }) {
  const t = ne((o) => BS(o.status)),
    n = ne((o) => {
      var a, i;
      return (i = (a = o.serverNotice) == null ? void 0 : a.clientUpdate) ==
        null
        ? void 0
        : i.downloadUrls;
    }),
    r = () => void window.api.openExternal(WS(t, n));
  return s.jsxs("button", {
    type: "button",
    onClick: r,
    className: zS,
    children: [s.jsx(ir, { size: 14, strokeWidth: 2 }), en[e].download],
  });
}
function dA({ verdict: e, title: t, language: n, actions: r }) {
  return s.jsxs("div", {
    className: "grid items-center gap-6 xl:grid-cols-[minmax(0,1fr)_280px]",
    children: [
      s.jsxs("div", {
        className: "space-y-4",
        children: [
          s.jsxs("div", {
            className: "flex items-center gap-3",
            children: [
              s.jsx("span", {
                className:
                  "grid h-10 w-10 place-items-center rounded-xl bg-lemon-m text-lemon-d",
                children: s.jsx(ys, { size: 20, strokeWidth: 1.5 }),
              }),
              s.jsx("div", {
                className: "text-sm font-semibold text-fg",
                children: t,
              }),
            ],
          }),
          s.jsx("p", {
            className: "text-sm leading-relaxed text-fg2",
            children: en[n][e].body,
          }),
        ],
      }),
      s.jsx("div", {
        className:
          "space-y-3 border-t border-line pt-4 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0",
        children: r,
      }),
    ],
  });
}
function HS({ verdict: e, language: t }) {
  return s.jsxs("div", {
    className: "mb-4 space-y-3 rounded bg-warn-bg p-3 text-sm text-warn",
    children: [
      s.jsx("p", { children: en[t][e].body }),
      e === "upgrade_required" && s.jsx(ll, { language: t }),
    ],
  });
}
function fA({ verdict: e, language: t, action: n }) {
  return s.jsxs("div", {
    role: "status",
    className: "space-y-3 rounded-xl border border-transparent bg-lemon-s p-4",
    children: [
      s.jsxs("p", {
        className: "flex items-start gap-2 text-sm leading-relaxed text-fg2",
        children: [
          s.jsx(ys, {
            size: 16,
            className: "mt-0.5 shrink-0 text-warn",
            "aria-hidden": !0,
          }),
          en[t][e].body,
        ],
      }),
      n,
    ],
  });
}
const YS = {
    subtitle: {
      batch: "解锁批量任务",
      expired: "恢复批量任务",
      blocked: "当前授权不可用",
    },
    bullets: [
      "按博主批量任务",
      "作品发布时间筛选",
      "增量处理（跳过已保存作品）",
    ],
    expiredNotice:
      "当前激活码已过期，续费后自动恢复，不用重新输入激活码。单链接任务仍可继续使用。",
    locked: (e) => `${e}批量功能暂时锁定，单链接任务仍可继续使用。`,
    invalidNotice:
      "当前激活状态已失效，批量功能已锁定。单链接任务仍可继续使用。",
    loading: "正在读取授权状态…",
    existingCode: "已有激活码",
    inputNewCode: "输入新激活码",
    retryCode: "重新输入激活码",
    retry: "重试",
    retrying: "正在重试…",
  },
  Ps = {
    "zh-CN": YS,
    "en-US": {
      subtitle: {
        batch: "Unlock batch tasks",
        expired: "Restore batch tasks",
        blocked: "License unavailable",
      },
      bullets: [
        "Batch tasks by creator",
        "Filter by publish date",
        "Incremental runs (skip saved posts)",
      ],
      expiredNotice:
        "Your activation code has expired. Access returns automatically after renewal; no need to re-enter the code. Single-link tasks remain available.",
      locked: (e) =>
        `${e} Batch features are locked for now. Single-link tasks remain available.`,
      invalidNotice:
        "Your activation is no longer valid, so batch features are locked. Single-link tasks remain available.",
      loading: "Reading license status…",
      existingCode: "I have a code",
      inputNewCode: "Enter new code",
      retryCode: "Enter code again",
      retry: "Retry",
      retrying: "Retrying…",
    },
  };
function qc({ label: e, onClick: t }) {
  return s.jsx(ke, {
    variant: "ghost",
    accent: "amber",
    fullWidth: !0,
    onClick: t,
    leading: s.jsx(Di, { size: 16, strokeWidth: 1.5 }),
    children: e,
  });
}
function VS(e, t) {
  const n = Ps[t];
  if ((e == null ? void 0 : e.kind) === "blocked" && e.reason === "expired")
    return n.expiredNotice;
  if (rl(e)) return n.locked(il(t).body);
  const r = Ns(e);
  return r ? n.locked(en[t][r].body) : n.invalidNotice;
}
function qS({ language: e }) {
  const t = Ps[e],
    { retrying: n, retryError: r, retry: o, networkIssue: a } = Rh();
  return s.jsxs("div", {
    className: "space-y-2",
    children: [
      s.jsx(ke, {
        variant: "primary",
        accent: "amber",
        fullWidth: !0,
        disabled: n,
        onClick: () => void o(),
        leading: s.jsx(gs, { size: 16, strokeWidth: 1.5 }),
        children: n ? t.retrying : t.retry,
      }),
      r &&
        s.jsx("p", {
          role: "status",
          className: "text-xs leading-relaxed text-bad",
          children: Lh[e](r),
        }),
      r &&
        a &&
        s.jsx("p", {
          className: "text-xs leading-relaxed text-muted",
          children: kn[e],
        }),
    ],
  });
}
function Xc({ status: e, language: t, openActivation: n }) {
  const r = Ps[t],
    o = es(e),
    a = Es[t].entry.initial;
  return o === "loading"
    ? s.jsxs("div", {
        className: "space-y-2",
        children: [
          s.jsxs("div", {
            className: "flex items-center gap-2 text-sm text-muted",
            children: [s.jsx(Kn, { size: 15 }), r.loading],
          }),
          s.jsx("button", {
            type: "button",
            disabled: !0,
            "aria-label": a,
            className:
              "w-full rounded-xl bg-card2 px-4 py-3 text-sm text-muted",
            children: a,
          }),
        ],
      })
    : o === "initial" || o === "renewal"
      ? s.jsxs("div", {
          className: "space-y-3",
          children: [
            s.jsx(al, { target: o }),
            s.jsx(qc, {
              label: o === "initial" ? r.existingCode : r.inputNewCode,
              onClick: n,
            }),
          ],
        })
      : o === "support"
        ? s.jsxs("div", {
            className: "space-y-2",
            children: [
              rl(e) && s.jsx(Ph, { language: t }),
              Ns(e) === "upgrade_required" && s.jsx(ll, { language: t }),
              s.jsx(Nh, {}),
              s.jsx(qc, { label: r.retryCode, onClick: n }),
            ],
          })
        : null;
}
function XS({ reason: e = "batch", customBullets: t }) {
  const n = F(),
    r = _((p) => p.uiLanguage),
    o = Ps[r],
    a = ne((p) => p.openActivation),
    i = ne((p) => p.status),
    l = t != null && t.length ? t : o.bullets,
    c = (i == null ? void 0 : i.kind) === "blocked" && i.reason === "expired",
    u = (i == null ? void 0 : i.kind) === "blocked",
    f = u ? Ns(i) : null,
    h = f && en[r][f].label,
    m = ne(Nd),
    g = m && rc[r].label,
    b = c ? o.subtitle.expired : h || g || o.subtitle[u ? "blocked" : e];
  return es(i) === "loading"
    ? s.jsx(Xr, {
        children: s.jsx(Xc, { status: i, language: r, openActivation: a }),
      })
    : !u && !m && e === "batch"
      ? s.jsx(Xr, {
          actions: s.jsxs(s.Fragment, {
            children: [
              es(i) === "initial" && s.jsx(al, { target: "initial" }),
              s.jsx("button", {
                type: "button",
                className: "ui-button ui-button-secondary ui-button-sm",
                onClick: a,
                children: n("已有激活码", "I have a code"),
              }),
            ],
          }),
          children: n(
            "批量任务需要内测版，单链接任务可直接使用。",
            "Batch tasks require Beta. Single-link tasks work without it.",
          ),
        })
      : s.jsx("section", {
          "aria-label": b,
          className:
            "rounded-2xl border border-transparent bg-lemon-s p-5 sm:p-6",
          children: s.jsxs("div", {
            className:
              "grid items-center gap-6 xl:grid-cols-[minmax(0,1fr)_280px]",
            children: [
              s.jsxs("div", {
                className: "min-w-0",
                children: [
                  s.jsxs("div", {
                    className: "mb-4 flex items-center gap-3",
                    children: [
                      s.jsx("span", {
                        className:
                          "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lemon-m text-lemon-d",
                        children: s.jsx(sv, {
                          size: 18,
                          strokeWidth: 1.6,
                          "aria-hidden": !0,
                        }),
                      }),
                      s.jsx("h2", {
                        className: "text-xl font-bold tracking-tight text-fg",
                        children: b,
                      }),
                    ],
                  }),
                  s.jsx("ul", {
                    className: "space-y-2.5 text-sm leading-relaxed text-fg2",
                    children: l.map((p, y) =>
                      s.jsxs(
                        "li",
                        {
                          className: "flex items-start gap-2.5",
                          children: [
                            s.jsx(bt, {
                              size: 16,
                              className: "mt-0.5 shrink-0 text-warn",
                              "aria-hidden": !0,
                            }),
                            s.jsx("span", { children: p }),
                          ],
                        },
                        y,
                      ),
                    ),
                  }),
                  u &&
                    s.jsx("p", {
                      className: "mt-4 text-xs leading-relaxed text-fg2",
                      children: VS(i, r),
                    }),
                  m &&
                    s.jsx("p", {
                      className: "mt-4 text-xs leading-relaxed text-fg2",
                      children: rc[r].body,
                    }),
                ],
              }),
              s.jsx("div", {
                className:
                  "border-t border-line pt-5 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0",
                children: m
                  ? s.jsx(qS, { language: r })
                  : s.jsx(Xc, { status: i, language: r, openActivation: a }),
              }),
            ],
          }),
        });
}
const Ih = "douyin.ui.taskBoundaryNotice.dismissed.v1";
function GS() {
  try {
    return localStorage.getItem(Ih) === "1";
  } catch {
    return !1;
  }
}
function JS() {
  try {
    localStorage.setItem(Ih, "1");
  } catch {}
}
function KS() {
  const e = F(),
    [t, n] = d.useState(GS);
  if (t) return null;
  const r = () => {
    (JS(), n(!0));
  };
  return s.jsxs("div", {
    className:
      "flex items-start gap-3 rounded-xl border border-transparent bg-lemon-s px-4 py-3 text-xs leading-5 text-fg2",
    "data-testid": "task-boundary-notice",
    children: [
      s.jsx(Av, {
        size: 16,
        className: "mt-0.5 shrink-0 text-lemon-d",
        "aria-hidden": !0,
      }),
      s.jsx("p", {
        className: "min-w-0 flex-1",
        children: e(
          "Renderer 本体不包含平台下载逻辑；Douyin、TikTok、YouTube 使用第三方插件，Telegram 使用 TDLib，X 使用本机 X 能力。请仅提交你有权处理的内容。",
          "The app itself contains no platform download logic: Douyin, TikTok and YouTube use third-party plugins, Telegram uses TDLib, and X uses the on-device X capability. Only submit content you have the right to handle.",
        ),
      }),
      s.jsx("button", {
        type: "button",
        className:
          "shrink-0 rounded-lg border border-lemon-m px-3 py-1 font-medium text-lemon-d transition-colors hover:border-lemon-d hover:bg-lemon-m",
        onClick: r,
        children: e("我已知晓，不再提示", "Got it, do not show again"),
      }),
      s.jsx("button", {
        type: "button",
        "aria-label": e("关闭提示并不再显示", "Close and do not show again"),
        className:
          "-mr-1 shrink-0 rounded-md p-1 text-muted transition-colors hover:bg-lemon-m hover:text-lemon-d",
        onClick: r,
        children: s.jsx(Ct, { size: 15, "aria-hidden": !0 }),
      }),
    ],
  });
}
const Gc = {
  cyan: "text-p-d",
  magenta: "text-pink-d",
  amber: "text-lemon-d",
  violet: "text-lilac-d",
};
function QS({
  title: e,
  titleAccent: t,
  subtitle: n,
  accent: r = "cyan",
  illustration: o,
  actions: a,
  variant: i = "brand",
}) {
  const l = i === "compact";
  return s.jsxs("header", {
    className: l
      ? "page-header mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
      : "page-header mb-4 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8",
    "data-variant": i,
    children: [
      s.jsxs("div", {
        className: "min-w-0 flex-1",
        children: [
          s.jsxs("h1", {
            className: `${l ? "text-xl font-bold" : "text-3xl font-extrabold"} text-fg`,
            children: [
              e,
              t && s.jsx("span", { className: Gc[r], children: t }),
            ],
          }),
          n &&
            s.jsx("p", {
              className: "mt-2 text-sm max-w-2xl leading-relaxed text-fg2",
              children: n,
            }),
        ],
      }),
      (o || a) &&
        s.jsxs("div", {
          className: "flex flex-shrink-0 items-start gap-3",
          children: [
            a &&
              s.jsx("div", {
                className: "app-no-drag",
                "data-page-hero-actions": !0,
                children: a,
              }),
            o &&
              s.jsx("div", {
                className: `${l ? "hidden lg:block" : "page-header-art"} flex-shrink-0 ${Gc[r]}`,
                "aria-hidden": "true",
                children: o,
              }),
          ],
        }),
    ],
  });
}
function ZS({ title: e, children: t, className: n = "" }) {
  return s.jsxs("section", {
    className: `ui-section relative rounded-2xl border border-line2 bg-card px-4 py-4 ${n}`,
    children: [
      e &&
        s.jsx("h3", {
          className: "mb-3 text-base font-bold text-fg",
          children: e,
        }),
      t,
    ],
  });
}
function cl() {
  return `tux${d.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}
const jn = (e, t) => ({ transformOrigin: `${e}px ${t}px` });
function Jc({ w: e = 100, children: t }) {
  return s.jsx("g", {
    transform: `translate(${e} 0) scale(-1 1)`,
    children: t,
  });
}
function fr({ d: e, spots: t }) {
  const n = cl();
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", { className: "tux-w", d: e }),
      t &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsx("clipPath", { id: n, children: s.jsx("path", { d: e }) }),
            s.jsx("path", { className: "tux-k", clipPath: `url(#${n})`, d: t }),
          ],
        }),
      s.jsx("path", { className: "tux-ln", d: e }),
    ],
  });
}
function ul({ d: e, tip: t }) {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", { className: "tux-tube-o", d: e }),
      s.jsx("path", { className: "tux-tube-k", d: e }),
      s.jsx("path", { className: "tux-tube-w", d: t }),
    ],
  });
}
function To({ x: e, y: t, anim: n, far: r = !1, w: o, len: a }) {
  const i = `M${-o} 0 v${a} a${o} ${o} 0 0 0 ${2 * o} 0 v${-a}`,
    l = ["tux-ln", "tux-w", n, r ? "tux-far" : ""].filter(Boolean).join(" ");
  return s.jsx("g", {
    transform: `translate(${e} ${t})`,
    children: s.jsx("path", { className: l, style: jn(0, 0), d: i }),
  });
}
const pa = { dx: -0.36, dy: -0.44, r: 0.38 },
  ga = { dx: 0.4, dy: 0.5, r: 0.19 },
  Mn = (e) => Math.round(e * 100) / 100;
function ns({ x: e, y: t, rx: n = 4.7, ry: r = 5.6 }) {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("ellipse", { className: "tux-eye", cx: e, cy: t, rx: n, ry: r }),
      s.jsx("circle", {
        className: "tux-glint",
        cx: Mn(e + n * pa.dx),
        cy: Mn(t + r * pa.dy),
        r: Mn(n * pa.r),
      }),
      s.jsx("circle", {
        className: "tux-glint tux-dt",
        cx: Mn(e + n * ga.dx),
        cy: Mn(t + r * ga.dy),
        r: Mn(n * ga.r),
      }),
    ],
  });
}
const e2 = "M17 40 C13.5 27 16 15.5 21.5 12.5 C28 13.5 37.5 18 43 23.5",
  t2 = "M21.6 31.5 C20 25.6 21 20.6 23.6 18.6 C27.4 19.6 32 22.2 35.4 25.4 Z",
  n2 =
    "M15 46 C15 28 31 18 50 18 C69 18 85 28 85 46 C85 63 70 72 50 72 C30 72 15 63 15 46 Z",
  r2 =
    "M8 49 C17 48.5 21.5 41.5 29.5 39.6 C33.5 38.7 37 38.6 39.6 37.4 C43.6 35.2 46.6 28 47.6 14 L8 10 Z M92 58 C83 57 79.5 47.5 72.5 42 C67.5 38.6 63 38.6 60.4 37.4 C56.4 35.2 53.4 28 52.4 14 L92 10 Z",
  Kc = "M12.8 51 l-6.6 -1.4 M13.2 55.4 l-6.8 1";
function Qc({ right: e = !1, still: t }) {
  const n = t ? void 0 : e ? "tux-ear tux-ear-r" : "tux-ear";
  return s.jsxs("g", {
    className: n,
    style: jn(30, 34),
    children: [
      s.jsx("path", { className: "tux-ln tux-k", d: e2 }),
      s.jsx("path", { className: "tux-ear-in", d: t2 }),
    ],
  });
}
function Dh() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", {
        className: "tux-nose",
        d: "M48.2 54.3 q1.8 -1 3.6 0 q-.3 1.7 -1.8 2.3 q-1.5 -.6 -1.8 -2.3 Z",
      }),
      s.jsx("path", {
        className: "tux-ln tux-thin tux-dt",
        d: "M50 56.6 v.9 M45.6 57 q2.2 2.8 4.4 .5 q2.2 2.3 4.4 -.5",
      }),
    ],
  });
}
function o2({ still: e }) {
  return s.jsxs("g", {
    className: e ? void 0 : "tux-look",
    children: [
      s.jsxs("g", {
        className: e ? void 0 : "tux-blink",
        children: [
          s.jsx(ns, { x: 35, y: 49.5 }),
          s.jsx(ns, { x: 65, y: 49.5 }),
        ],
      }),
      s.jsx(Dh, {}),
    ],
  });
}
function s2() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", { className: "tux-ln", d: "M30.4 50.6 q4.6 4 9.2 0" }),
      s.jsx("path", { className: "tux-ln", d: "M60.4 50.6 q4.6 4 9.2 0" }),
      s.jsx(Dh, {}),
    ],
  });
}
function Rs({ sleepy: e = !1, still: t = !1, whiskers: n = !0 }) {
  const r = t || e;
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx(Qc, { still: r }),
      s.jsx(Jc, { children: s.jsx(Qc, { right: !0, still: r }) }),
      s.jsx(fr, { d: n2, spots: r2 }),
      e ? s.jsx(s2, {}) : s.jsx(o2, { still: t }),
      n &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsx("path", {
              className: "tux-ln tux-thin tux-dt tux-wh",
              d: Kc,
            }),
            s.jsx(Jc, {
              children: s.jsx("path", {
                className: "tux-ln tux-thin tux-dt tux-wh",
                d: Kc,
              }),
            }),
          ],
        }),
      s.jsx("ellipse", {
        className: "tux-blush tux-dt",
        cx: 25.5,
        cy: 58,
        rx: 4.8,
        ry: 2.9,
      }),
      s.jsx("ellipse", {
        className: "tux-blush tux-dt",
        cx: 74.5,
        cy: 58,
        rx: 4.8,
        ry: 2.9,
      }),
    ],
  });
}
function a2({ x: e, y: t }) {
  return s.jsxs("g", {
    transform: `translate(${e} ${t})`,
    children: [
      s.jsx("path", { className: "tux-zz tux-z", d: "M0 0h7l-7 8h7" }),
      s.jsx("path", {
        className: "tux-zz tux-z tux-z2",
        d: "M10 -10h5.4l-5.4 6.2h5.4",
      }),
      s.jsx("path", {
        className: "tux-zz tux-z tux-z3",
        d: "M18 -18h4.2l-4.2 4.8h4.2",
      }),
    ],
  });
}
const Fo = {
    blink: 900,
    ear: 1100,
    tail: 2400,
    look: 2600,
    nod: 2e3,
    breathe: 4800,
    duck: 2400,
    bat: 6e3,
  },
  i2 = 900,
  l2 = 800,
  c2 = 24e3,
  u2 = 600;
let fi = 0;
const zo = new Map(),
  d2 = () => Math.max(0, ...zo.values());
function Mh() {
  var e;
  return !document.hasFocus() ||
    document.documentElement.dataset.reduceMotion === "true"
    ? !0
    : !!(
        (e = window.matchMedia) != null &&
        e.call(window, "(prefers-reduced-motion: reduce)").matches
      );
}
const f2 = ([e, t]) => e + Math.random() * (t - e),
  h2 = (e) => e[Math.floor(Math.random() * e.length)];
function m2(e, t) {
  if (Mh() || (e === "planned" && t < fi)) return null;
  const n = d2();
  return e === "first" && t < n ? n - t + u2 : 0;
}
function Oh(e) {
  const [t, n] = d.useState(null),
    r = d.useRef();
  d.useEffect(() => {
    if (!e) return;
    let a = 0;
    const i = {},
      l = (u, f, h) => {
        (window.clearTimeout(a),
          (a = window.setTimeout(() => {
            var m;
            return (m = r.current) == null ? void 0 : m.call(r, f(), h);
          }, u)));
      },
      c = () => l(f2(e.rest), () => h2(e.acts));
    return (
      (r.current = (u, f = "planned") => {
        const h = Date.now(),
          m = m2(f, h);
        if (m === null) return c();
        if (m > 0) return l(m, () => u, f);
        (window.clearTimeout(a),
          zo.set(i, h + Fo[u]),
          (fi = Math.max(fi, h + Fo[u] + c2)),
          n(u),
          (a = window.setTimeout(() => {
            (zo.delete(i), n(null), c());
          }, Fo[u])));
      }),
      l(i2 + Math.random() * l2, () => e.first, "first"),
      () => {
        (window.clearTimeout(a), zo.delete(i), (r.current = void 0), n(null));
      }
    );
  }, [e]);
  const o = d.useCallback(() => {
    var a;
    e && t === null && ((a = r.current) == null || a.call(r, e.poke, "poke"));
  }, [e, t]);
  return { act: t, poke: o };
}
function $h(e) {
  return e
    ? { "data-tux-act": e, style: { "--tux-act-ms": `${Fo[e]}ms` } }
    : {};
}
const p2 = 4,
  g2 = 115,
  Lr = new Set();
let Zc = 0,
  Fr = 0;
function y2() {
  ((Fr = Mh() ? 0 : (Fr + 1) % p2), Lr.forEach((e) => e(Fr)));
}
function Uh(e) {
  const [t, n] = d.useState(() => Fr);
  return (
    d.useEffect(() => {
      if (e)
        return (
          Lr.add(n),
          Lr.size === 1 && (Zc = window.setInterval(y2, g2)),
          () => {
            (Lr.delete(n),
              !(Lr.size > 0) && (window.clearInterval(Zc), (Fr = 0)));
          }
        );
    }, [e]),
    t
  );
}
const b2 = {
    sit: "0 3 100 90",
    run: "0 0 130 79",
    loaf: "0 0 110 67",
    peek: "0 3 100 56",
  },
  x2 = "M35 62 C28 74 27 88 33 92 L67 92 C73 88 72 74 65 62 Z",
  v2 =
    "M67 64 C60.5 71 60.5 80 63.5 85.5 C65.4 89 65.8 91 64.6 94 L92 94 L92 64 Z",
  w2 = {
    d: "M64 87 C82 92 92 80 86 67",
    tip: "M87.3 78 C88.16 74.71 87.8 70.9 86 67",
  };
function k2() {
  return s.jsxs("g", {
    className: "tux-rim",
    children: [
      s.jsx("g", {
        className: "tux-tail",
        style: jn(66, 87),
        children: s.jsx(ul, { ...w2 }),
      }),
      s.jsx(fr, { d: x2, spots: v2 }),
      s.jsx("path", {
        className: "tux-ln tux-w",
        d: "M39.5 92 c0 -7 9.5 -7 9.5 0",
      }),
      s.jsx("path", {
        className: "tux-ln tux-w",
        d: "M51 92 c0 -7 9.5 -7 9.5 0",
      }),
      s.jsx("g", {
        className: "tux-nod",
        style: jn(50, 72),
        children: s.jsx(Rs, {}),
      }),
    ],
  });
}
const S2 =
    "M31 57 C31 46 43 41 59 41 C75 41 87 46 87 57 C87 67 75 71 59 71 C43 71 31 67 31 57 Z",
  _2 =
    "M26 62 C34 61 38 51.5 48 51.5 C57 51.5 60 57 68.5 56 C76 55 78 47.5 80 36 L26 36 Z",
  T2 = {
    d: "M34 56 C20 54 13 40 21 30",
    tip: "M17.63 39.65 C17.55 36.36 18.6 33 21 30",
  },
  C2 =
    "M65 38 C65 24 77 15 92 15 C107 15 119 24 119 38 C119 51 108 59 92 59 C76 59 65 51 65 38 Z",
  j2 =
    "M60 44 C67 43 72.5 34 80 32 C84.5 30.8 88.5 31 91.4 30 C94.6 28.4 96.4 22 96.8 10 L60 10 Z M105.4 30.6 C108.4 31.4 111.2 31 114 32.6 C116.4 34 118 37.6 122 39 L122 8 L99.6 8 C100.4 20 102.2 28.4 105.4 30.6 Z";
function E2() {
  return s.jsxs("g", {
    className: "tux-run-head",
    style: jn(90, 52),
    children: [
      s.jsx("path", {
        className: "tux-ln tux-k",
        d: "M100 15 C104 9 109 6.5 112.5 7 C116 10.5 118 19 117 27.5",
      }),
      s.jsx("path", {
        className: "tux-ear-in",
        d: "M104.6 15.6 C107 12.4 109.6 11 111.4 11.2 C113.6 13.6 114.6 18.6 114.4 23.6 Z",
      }),
      s.jsx("path", {
        className: "tux-ln tux-k",
        d: "M68 31 C65.5 21 67.5 10.5 72.5 7.5 C78.5 8.5 85.5 12.5 89.5 17.5",
      }),
      s.jsx("path", {
        className: "tux-ear-in",
        d: "M71.4 25 C70.4 19.6 71.4 14.6 74 12.8 C77.6 13.8 81.4 16.2 84.4 19.2 Z",
      }),
      s.jsx(fr, { d: C2, spots: j2 }),
      s.jsx(ns, { x: 88, y: 40.5, rx: 4, ry: 4.9 }),
      s.jsx(ns, { x: 108.5, y: 40.5, rx: 3.4, ry: 4.7 }),
      s.jsx("path", {
        className: "tux-nose",
        d: "M98 44.6 q1.6 -.9 3.2 0 q-.3 1.5 -1.6 2 q-1.3 -.5 -1.6 -2 Z",
      }),
      s.jsx("path", {
        className: "tux-ln tux-thin tux-dt",
        d: "M99.6 46.7 v.8 M95.8 47 q1.9 2.4 3.8 .4 q1.9 2 3.8 -.4",
      }),
      s.jsx("ellipse", {
        className: "tux-blush tux-dt",
        cx: 79.5,
        cy: 48,
        rx: 4.3,
        ry: 2.7,
      }),
      s.jsx("ellipse", {
        className: "tux-blush tux-dt",
        cx: 115,
        cy: 47,
        rx: 2.2,
        ry: 2.3,
      }),
    ],
  });
}
function N2() {
  return s.jsx("g", {
    className: "tux-rim",
    children: s.jsxs("g", {
      className: "tux-run",
      style: jn(60, 60),
      children: [
        s.jsx("g", {
          className: "tux-run-tail",
          style: jn(33, 55),
          children: s.jsx(ul, { ...T2 }),
        }),
        s.jsx(To, { x: 74, y: 66, anim: "tux-leg-f", far: !0, w: 4, len: 7 }),
        s.jsx(To, { x: 49, y: 66, anim: "tux-leg-b", far: !0, w: 4, len: 7 }),
        s.jsx(fr, { d: S2, spots: _2 }),
        s.jsx(To, { x: 81, y: 66, anim: "tux-leg-f", w: 4.4, len: 7.5 }),
        s.jsx(To, { x: 41, y: 66, anim: "tux-leg-b", w: 4.4, len: 7.5 }),
        s.jsx(E2, {}),
      ],
    }),
  });
}
const P2 =
    "M14 58 C12 44 34 34 60 34 C84 34 102 44 100 58 C99.4 64.5 92 66 58 66 C22 66 14.6 64.5 14 58 Z",
  R2 = "M50 30 C55 41 66 46.5 77 44 C86 42 92 46.5 104 54 L104 30 Z",
  A2 = {
    d: "M99 56 C104 64 88 68 72 63",
    tip: "M86.67 65.2 C82.24 65.28 77.12 64.6 72 63",
  };
function L2() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("g", {
        className: "tux-rim",
        children: s.jsxs("g", {
          className: "tux-sleep",
          children: [
            s.jsx(fr, { d: P2, spots: R2 }),
            s.jsx(ul, { ...A2 }),
            s.jsx("g", {
              transform: "translate(-12 -7)",
              children: s.jsx(Rs, { sleepy: !0, whiskers: !1 }),
            }),
          ],
        }),
      }),
      s.jsx(a2, { x: 84, y: 22 }),
    ],
  });
}
function I2() {
  const e = cl();
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("clipPath", {
        id: e,
        children: s.jsx("rect", { x: 0, y: 3, width: 100, height: 56 }),
      }),
      s.jsx("g", {
        clipPath: `url(#${e})`,
        children: s.jsx("g", {
          className: "tux-rim",
          children: s.jsx("g", {
            className: "tux-peek",
            children: s.jsx(Rs, {}),
          }),
        }),
      }),
      s.jsxs("g", {
        className: "tux-rim",
        children: [
          s.jsx("path", {
            className: "tux-ln tux-w",
            d: "M22 59 c0 -7.5 11 -7.5 11 0",
          }),
          s.jsx("path", {
            className: "tux-ln tux-w",
            d: "M67 59 c0 -7.5 11 -7.5 11 0",
          }),
        ],
      }),
    ],
  });
}
const Fh = { sit: k2, run: N2, loaf: L2, peek: I2 },
  ya = [8e3, 16e3],
  D2 = {
    sit: {
      first: "look",
      acts: ["blink", "ear", "tail", "look", "nod"],
      poke: "ear",
      rest: ya,
    },
    peek: {
      first: "look",
      acts: ["blink", "look", "ear", "duck"],
      poke: "duck",
      rest: ya,
    },
    loaf: { first: "breathe", acts: ["breathe"], poke: "breathe", rest: ya },
    run: null,
  };
function zh({ lw: e, tube: t, tiny: n, driven: r, className: o, style: a }, i) {
  const { act: l, poke: c } = Oh(r ? null : D2[i]),
    u = i === "run" && !r,
    f = Uh(u),
    h = $h(l),
    m = {};
  return (
    e && (m["--tux-lw"] = `${e}px`),
    t && (m["--tux-tube"] = `${t}px`),
    {
      className: ["tux", n ? "tux-tiny" : "", o ?? ""]
        .filter(Boolean)
        .join(" "),
      style: { ...m, ...a, ...h.style },
      "data-tux-act": h["data-tux-act"],
      "data-tux-frame": u ? f : void 0,
      onMouseEnter: c,
    }
  );
}
function hA({ pose: e, ...t }) {
  const n = Fh[e];
  return s.jsx("svg", {
    viewBox: b2[e],
    "aria-hidden": "true",
    focusable: "false",
    "data-mascot": e,
    ...zh(t, e),
    children: s.jsx(n, {}),
  });
}
function Bh({ pose: e, transform: t, ...n }) {
  const r = Fh[e];
  return s.jsx("g", {
    transform: t,
    "data-mascot": e,
    ...zh(n, e),
    children: s.jsx(r, {}),
  });
}
function M2({ plan: e, children: t }) {
  const { act: n, poke: r } = Oh(e);
  return s.jsx("g", {
    "data-tux-stage": "",
    ...$h(n),
    onMouseEnter: r,
    children: t,
  });
}
function O2({ children: e }) {
  return s.jsx("g", {
    "data-tux-stage": "",
    "data-tux-frame": Uh(!0),
    children: e,
  });
}
const mn = (e, t, n, r, o) =>
    `M${e + o} ${t}h${n - 2 * o}a${o} ${o} 0 0 1 ${o} ${o}v${r - 2 * o}a${o} ${o} 0 0 1 ${-o} ${o}h${-(n - 2 * o)}a${o} ${o} 0 0 1 ${-o} ${-o}v${-(r - 2 * o)}a${o} ${o} 0 0 1 ${o} ${-o}Z`,
  ot = (e, t, n) =>
    `M${e - n} ${t}a${n} ${n} 0 1 0 ${2 * n} 0a${n} ${n} 0 1 0 ${-2 * n} 0Z`,
  rs = (e, t, n) =>
    `M${e} ${t - n}Q${e} ${t} ${e + n} ${t}Q${e} ${t} ${e} ${t + n}Q${e} ${t} ${e - n} ${t}Q${e} ${t} ${e} ${t - n}Z`,
  ba = (e, t) =>
    `M${e} ${t + 6}c-10-6-10-15-4.5-16 2.8 0 4.5 2 4.5 4.2 0-2.2 1.7-4.2 4.5-4.2 5.5 1 5.5 10-4.5 16Z`,
  st = 900,
  Qn = (e) => e;
function G({ d: e, f: t, delay: n = 0, cls: r = "" }) {
  const o = Qn({ "--d": `${n}ms` });
  return s.jsxs(s.Fragment, {
    children: [
      t && s.jsx("path", { className: `f f-${t}`, style: o, d: e }),
      s.jsx("path", { className: `ln s ${r}`, pathLength: 1, style: o, d: e }),
    ],
  });
}
function eu({ x: e, y: t, s: n, t: r, f: o = "a1" }) {
  return s.jsx("g", {
    className: "a-twinkle",
    style: Qn({ "--t": `${r}s` }),
    children: s.jsx(G, { d: rs(e, t, n), f: o, delay: st, cls: "thin" }),
  });
}
const Cr = ({ t: e, children: t }) =>
    s.jsx("g", {
      className: "a-rise",
      style: Qn({ "--t": `${e}s` }),
      children: t,
    }),
  Wh = 220,
  $2 = 124,
  tu = 6.5,
  U2 =
    "M-4.6 -2.3c3-2.3 6.1-2.3 9.1 0M-5.3 2.3c3.8 2.7 6.8 2.7 10.6 0M0 -6.5c-2.7 3.8-2.7 9.1 0 13",
  F2 = "translate(8 117.8) scale(1.1)",
  z2 = 1.9,
  B2 = {
    first: "bat",
    acts: ["bat", "bat", "blink", "tail", "look", "ear"],
    poke: "bat",
    rest: [1e4, 2e4],
  };
function W2({ play: e }) {
  const t = s.jsx("g", {
    transform: F2,
    children: s.jsx(Bh, {
      pose: "sit",
      lw: z2,
      className: e ? "tux-bat" : void 0,
      driven: e,
    }),
  });
  return e
    ? s.jsxs(M2, {
        plan: B2,
        children: [
          s.jsx("g", {
            transform: `translate(${$2} ${Wh - tu})`,
            children: s.jsx("g", {
              className: "tux-yarn",
              children: s.jsxs("g", {
                className: "tux-yarn-spin",
                children: [
                  s.jsx("circle", { className: "tux-yarn-ball", r: tu }),
                  s.jsx("path", { className: "tux-yarn-wind", d: U2 }),
                ],
              }),
            }),
          }),
          t,
        ],
      })
    : t;
}
function nu({ children: e }) {
  return s.jsxs("g", {
    className: "a-float",
    children: [
      s.jsx(G, { d: mn(142, 50, 76, 132, 15), f: "a2", delay: 250 }),
      s.jsx(G, { d: "M170 63h20", delay: 420, cls: "thin" }),
      e,
    ],
  });
}
const Hh = {
  douyin: () =>
    s.jsxs(s.Fragment, {
      children: [
        s.jsxs(nu, {
          children: [
            s.jsx(G, { d: "M176 124V90l24-6v32", delay: 520 }),
            s.jsx(G, { d: ot(169, 124, 7), f: "a1", delay: 600 }),
            s.jsx(G, { d: ot(193, 116, 7), f: "a1", delay: 640 }),
            s.jsx(G, { d: "M180 142v20m-9-9 9 9 9-9M167 170h26", delay: 760 }),
          ],
        }),
        s.jsxs(Cr, {
          t: 0.3,
          children: [
            s.jsx(G, { d: "M121 80V66l10-3v13", delay: st, cls: "thin" }),
            s.jsx(G, { d: ot(118, 80, 3), f: "a1", delay: st }),
            s.jsx(G, { d: ot(128, 76, 3), f: "a1", delay: st }),
          ],
        }),
        s.jsxs(Cr, {
          t: 2.1,
          children: [
            s.jsx(G, { d: "M228 44V32l8-2v11", delay: st, cls: "thin" }),
            s.jsx(G, { d: ot(225.5, 44, 2.5), f: "a1", delay: st }),
            s.jsx(G, { d: ot(233.5, 41, 2.5), f: "a1", delay: st }),
          ],
        }),
      ],
    }),
  tiktok: () =>
    s.jsxs(s.Fragment, {
      children: [
        s.jsxs(nu, {
          children: [
            s.jsx(G, { d: "M168 96l30 17-30 17Z", f: "a1", delay: 520 }),
            s.jsx(G, { d: "M160 152h40M168 164h24", delay: 700, cls: "thin" }),
          ],
        }),
        s.jsx(Cr, {
          t: 0.2,
          children: s.jsx(G, {
            d: ba(124, 76),
            f: "a1",
            delay: st,
            cls: "thin",
          }),
        }),
        s.jsx(Cr, {
          t: 1.5,
          children: s.jsx(G, {
            d: ba(230, 52),
            f: "a1",
            delay: st,
            cls: "thin",
          }),
        }),
        s.jsx(Cr, {
          t: 2.6,
          children: s.jsx(G, {
            d: ba(132, 44),
            f: "a2",
            delay: st,
            cls: "thin",
          }),
        }),
      ],
    }),
  youtube: () =>
    s.jsxs(s.Fragment, {
      children: [
        s.jsxs("g", {
          className: "a-float",
          children: [
            s.jsx(G, { d: mn(124, 60, 106, 74, 13), f: "a2", delay: 250 }),
            s.jsx(G, { d: "M166 83l28 14-28 14Z", f: "a1", delay: 480 }),
            s.jsx(G, { d: "M177 134v14m-22 0h44", delay: 600 }),
          ],
        }),
        s.jsxs("g", {
          className: "a-float slow",
          children: [
            s.jsx(G, {
              d: mn(134, 160, 46, 18, 9),
              f: "a1",
              delay: 720,
              cls: "thin",
            }),
            s.jsx(G, {
              d: mn(186, 160, 40, 18, 9),
              f: "a2",
              delay: 780,
              cls: "thin",
            }),
            s.jsx(G, { d: "M144 169h26M196 169h20", delay: 860, cls: "thin" }),
          ],
        }),
      ],
    }),
  telegram: () =>
    s.jsxs(s.Fragment, {
      children: [
        s.jsxs("g", {
          className: "a-fly",
          children: [
            s.jsx(G, {
              d: "M128 106l96-44-28 100-26-36Z",
              f: "a2",
              delay: 250,
            }),
            s.jsx(G, { d: "M170 126l54-64", delay: 520 }),
            s.jsx(G, { d: "M170 126l-2 30 14-18", f: "a1", delay: 620 }),
          ],
        }),
        s.jsx("path", {
          className: "ln thin dash",
          d: "M150 200c26 6 46-4 56-24",
        }),
      ],
    }),
  instagram: () =>
    s.jsxs("g", {
      className: "a-float",
      children: [
        s.jsx(G, { d: mn(132, 68, 92, 78, 16), f: "a2", delay: 250 }),
        s.jsx(G, { d: ot(178, 106, 20), delay: 480 }),
        s.jsx(G, { d: ot(208, 82, 4), f: "a1", delay: 600 }),
      ],
    }),
  x: () =>
    s.jsxs(s.Fragment, {
      children: [
        s.jsxs("g", {
          className: "a-float",
          children: [
            s.jsx(G, { d: mn(130, 54, 96, 60, 12), f: "a2", delay: 250 }),
            s.jsx(G, { d: ot(147, 72, 7), f: "a1", delay: 420 }),
            s.jsx(G, {
              d: "M161 68h46M161 78h30M142 98h70",
              delay: 520,
              cls: "thin",
            }),
          ],
        }),
        s.jsxs("g", {
          className: "a-float slow",
          children: [
            s.jsx(G, { d: mn(146, 126, 82, 56, 12), f: "a2", delay: 480 }),
            s.jsx(G, {
              d: "M158 142h34M158 153h28M158 165h22",
              delay: 700,
              cls: "thin",
            }),
            s.jsx(G, { d: "M204 136v22l8-6 8 6v-22Z", f: "a1", delay: 800 }),
          ],
        }),
      ],
    }),
};
function H2({ platform: e, play: t = !1 }) {
  const n = Hh[e];
  return s.jsxs("svg", {
    viewBox: "0 0 240 240",
    "aria-hidden": "true",
    "data-palette": e,
    children: [
      s.jsx(n, {}),
      s.jsx("path", { className: "ln thin dash", d: `M26 ${Wh}h132` }),
      s.jsx(W2, { play: t }),
      s.jsx(eu, { x: 108, y: 100, s: 7, t: 0 }),
      s.jsx(eu, { x: 232, y: 204, s: 5, t: 1.2, f: "a2" }),
    ],
  });
}
function mA({ platform: e }) {
  const t = Hh[e];
  return s.jsx("svg", {
    viewBox: "112 26 128 184",
    "aria-hidden": "true",
    "data-palette": e,
    children: s.jsx(t, {}),
  });
}
const Y2 = 6,
  xa = 4,
  V2 = Array.from({ length: Y2 * xa }, (e, t) => [
    486 + Math.floor(t / xa) * 14,
    22 + (t % xa) * 14,
  ]),
  q2 = "M300 32q8-9 16 0" + "t16 0".repeat(9);
function X2() {
  return s.jsxs("svg", {
    viewBox: "0 0 700 250",
    preserveAspectRatio: "xMaxYMid slice",
    "aria-hidden": "true",
    children: [
      V2.map(([e, t]) =>
        s.jsx(
          "circle",
          { className: "f-ink", cx: e, cy: t, r: "1.7" },
          `${e}-${t}`,
        ),
      ),
      s.jsx("g", {
        style: { clipPath: "inset(0 40px 0 0)" },
        children: s.jsx("path", { className: "ln thin a-wave", d: q2 }),
      }),
      s.jsx("g", {
        className: "a-spin",
        children: s.jsx("circle", {
          className: "ln thin dash",
          cx: "690",
          cy: "236",
          r: "78",
        }),
      }),
      s.jsx("circle", { className: "ln thin", cx: "690", cy: "236", r: "58" }),
      s.jsx("g", {
        className: "a-twinkle",
        style: Qn({ "--t": ".6s" }),
        children: s.jsx("path", { className: "ln thin", d: rs(588, 34, 9) }),
      }),
      s.jsx("g", {
        className: "a-twinkle",
        style: Qn({ "--t": "1.8s" }),
        children: s.jsx("path", { className: "ln thin", d: rs(676, 30, 5) }),
      }),
    ],
  });
}
function G2() {
  return s.jsxs("svg", {
    viewBox: "0 0 268 44",
    preserveAspectRatio: "xMinYMid meet",
    "aria-hidden": "true",
    children: [
      s.jsx("path", {
        className: "ln thin",
        d: "M38 31c22 12 30-14 52-5s32 9 52-1 42-7 72 4",
      }),
      s.jsxs("g", {
        className: "a-roll",
        children: [
          s.jsx(G, { d: ot(24, 24, 14), f: "a1" }),
          s.jsx("path", {
            className: "ln thin on-a1",
            d: "M13 19c8-5 16-5 22 0M12 28c8 6 17 6 24 0M24 10c-6 8-6 20 0 28",
          }),
        ],
      }),
      s.jsx("g", {
        className: "a-twinkle",
        style: Qn({ "--t": ".9s" }),
        children: s.jsx("path", { className: "ln thin", d: rs(244, 14, 6) }),
      }),
    ],
  });
}
const dl = d.createContext(null),
  Yh = d.createContext(null);
function J2({ busyPlatform: e }) {
  const t = F(),
    n = Je(),
    r = _((i) => i.setCurrentPlatform),
    o = we[e],
    a = () => {
      (r(e), n("/batch?view_status=running"));
    };
  return s.jsx(Xr, {
    actions: s.jsx("button", {
      type: "button",
      className: "ui-button ui-button-secondary ui-button-sm",
      onClick: a,
      children: t("查看任务", "View tasks"),
    }),
    children: t(
      `${o} 有任务正在进行，标准版同时只能进行一个任务。`,
      `${t(o)} has an active task. Standard supports one task at a time.`,
    ),
  });
}
function K2(e) {
  const t = Ld(),
    [n, r] = d.useState(0),
    o = d.useCallback(() => (r((l) => l + 1), () => r((l) => l - 1)), []),
    a = d.useMemo(() => (t ? s.jsx(J2, { busyPlatform: t }) : null), [t]);
  return {
    info: d.useMemo(() => ({ platform: e, gate: a }), [e, a]),
    claim: o,
    gate: a,
    claimed: n > 0,
  };
}
function Q2({ info: e, claim: t, children: n }) {
  return s.jsx(dl.Provider, {
    value: e,
    children: s.jsx(Yh.Provider, { value: t, children: n }),
  });
}
function Vh() {
  var e;
  return ((e = d.useContext(dl)) == null ? void 0 : e.gate) ?? null;
}
function Z2() {
  const e = d.useContext(Yh),
    t = Vh();
  return (
    d.useLayoutEffect(() => (e == null ? void 0 : e()), [e]),
    s.jsx(s.Fragment, { children: t })
  );
}
function e_({ children: e }) {
  var n;
  const t = (n = d.useContext(dl)) == null ? void 0 : n.platform;
  return s.jsxs("div", {
    className: "wb-top",
    children: [
      t &&
        s.jsx("span", {
          className: "wb-art",
          "aria-hidden": "true",
          children: s.jsx(H2, { platform: t, play: !0 }),
        }),
      s.jsx("div", { className: "wb-body", children: e }),
    ],
  });
}
const t_ = 32,
  zn = [];
function ru(e) {
  const t = zn.indexOf(e);
  for (t !== -1 && zn.splice(t, 1), zn.push(e); zn.length > t_;) zn.shift();
}
function n_(e) {
  return zn.indexOf(e) !== -1;
}
let ou = null;
const r_ = 3e3,
  o_ = 3e3;
function s_(e) {
  const { input: t, setInput: n } = e,
    [r, o] = d.useState(!1),
    [a, i] = d.useState(null),
    l = d.useRef(null),
    c = d.useRef(0),
    u = d.useRef(null),
    f = d.useRef(!1),
    h = d.useRef(t);
  d.useEffect(() => {
    h.current = t;
  }, [t]);
  const m = d.useCallback(() => {
      (u.current !== null && (clearTimeout(u.current), (u.current = null)),
        o(!1),
        i(null),
        (l.current = null));
    }, []),
    g = d.useCallback(async () => {
      if (!f.current && h.current === "") {
        f.current = !0;
        try {
          let y;
          try {
            y = await window.api.readClipboard();
          } catch {
            return;
          }
          if (!y || y === ou) return;
          ou = y;
          const x = Pi(y);
          if (!x || Jn(x) === "unknown" || n_(x)) return;
          (i(h.current),
            n(x),
            (l.current = x),
            (c.current = Date.now()),
            o(!0),
            u.current !== null && clearTimeout(u.current),
            (u.current = setTimeout(() => {
              (o(!1), (u.current = null));
            }, o_)));
        } finally {
          f.current = !1;
        }
      }
    }, [n]);
  (d.useEffect(() => {
    let y = !1;
    const x = () => {
      y || g();
    };
    return (
      e.hasFocus !== !1 && x(),
      window.addEventListener("focus", x),
      () => {
        ((y = !0), window.removeEventListener("focus", x));
      }
    );
  }, [g, e.hasFocus]),
    d.useEffect(() => {
      if (!r) return;
      const y = (x) => {
        (x.key !== "z" && x.key !== "Z") ||
          (!x.metaKey && !x.ctrlKey) ||
          Date.now() - c.current > r_ ||
          (x.preventDefault(),
          l.current !== null && ru(l.current),
          n(a ?? ""),
          m());
      };
      return (
        window.addEventListener("keydown", y),
        () => window.removeEventListener("keydown", y)
      );
    }, [r, a, n, m]),
    d.useEffect(() => {
      r &&
        l.current !== null &&
        t !== l.current &&
        (o(!1),
        u.current !== null && (clearTimeout(u.current), (u.current = null)));
    }, [t, r]));
  const b = d.useCallback(() => {
      m();
    }, [m]),
    p = d.useCallback(() => {
      (l.current !== null && ru(l.current), n(""), m());
    }, [n, m]);
  return { filled: r, valueBefore: a, hideIndicator: b, dismissAndClear: p };
}
const a_ = {
    INVALID_URL: "链接格式无法识别",
    PRO_REQUIRED: "需要启用内测版才能提交此类型任务",
    LOGIN_REQUIRED: "未登录抖音，请先登录后再下载",
    SHORT_RESOLVE_FAILED: "短链解析失败，请检查链接是否有效",
    UNSUPPORTED_URL: "不支持的链接类型",
    SUBMIT_FAILED: "提交任务失败，请稍后重试",
    SUBMISSION_UNKNOWN: "提交结果未确认，请先查看任务中心，确认后再手动重试",
    JOB_FAILED: "任务失败",
    JOB_LOST: "任务中断（后台服务重启），请重新提交",
    CANCELLED: "已取消",
    NETWORK_ERROR: "网络错误，请检查网络后重试",
  },
  i_ = /[\r\n\t,，;；\s]+/,
  su = 65536,
  au = 2e3,
  iu = 500;
function qh(e) {
  const n = (e.length > su ? e.slice(0, su) : e)
      .split(i_)
      .map((m) => m.trim())
      .filter((m) => m.length > 0),
    r = n.length > au,
    o = r ? n.slice(0, au) : n;
  let a = 0,
    i = 0;
  const l = new Set(),
    c = [];
  for (const m of o) {
    const g = Ha(m);
    if (g.url === null) {
      i += 1;
      continue;
    }
    if (((a += 1), l.has(g.url))) continue;
    l.add(g.url);
    const b = g.kind,
      p = Ri(g.url),
      y = Lo("douyin", p),
      w = y ? "UNSUPPORTED_URL" : !y && b === "unknown" ? "INVALID_URL" : null;
    c.push({
      id: crypto.randomUUID(),
      rawUrl: m,
      normalizedUrl: g.url,
      kind: b,
      urlType: p,
      status: w ? "skipped" : "pending",
      jobId: null,
      error: w,
      rawError: null,
      startedAt: null,
      endedAt: null,
      stats: null,
    });
  }
  const u = c.length > iu,
    f = u ? c.slice(0, iu) : c,
    h = f.filter((m) => m.status === "skipped").length;
  return {
    items: f,
    recognized: a,
    deduped: f.length,
    skipped: h,
    discarded: i,
    truncatedFragments: r,
    truncatedQueue: u,
    totalFragments: n.length,
  };
}
const Ot = {
  pending: { label: "排队中", group: "running", action: "取消" },
  queued: { label: "排队中", group: "running", action: "取消" },
  waiting_resume: { label: "等待恢复", group: "running", action: "继续" },
  running: { label: "进行中", group: "running", action: "取消" },
  cancelling: { label: "取消中", group: "running", action: "取消" },
  waiting: { label: "等待恢复", group: "running", action: "取消" },
  complete: { label: "已完成", group: "ended", action: "打开文件夹" },
  no_files: { label: "无文件", group: "ended", action: "再跑一次" },
  partial: { label: "部分完成", group: "attention", action: "重试失败项" },
  failed: { label: "失败", group: "attention", action: "重试" },
  interrupted: { label: "已中断", group: "attention", action: "继续" },
  cancelled: { label: "已取消", group: "ended", action: "再跑一次" },
};
function os(e) {
  var n;
  if (((n = Ot[e.status]) == null ? void 0 : n.group) === "running")
    return Ot[e.status];
  const t = e.completion_kind;
  return t && t !== "unknown" && t !== "active"
    ? Ot[t]
    : e.cancelled_by_shutdown
      ? Ot.interrupted
      : e.status === "success" || e.status === "done"
        ? Ot.complete
        : e.status === "failed" && (e.success ?? 0) > 0
          ? Ot.partial
          : (Ot[e.status] ?? {
              label: e.status,
              group: "attention",
              action: "查看详情",
            });
}
function l_(e) {
  return e === Ot.interrupted;
}
const c_ = 500,
  Xh = 2e3,
  u_ = new Set([
    "pending",
    "running",
    "success",
    "partial",
    "failed",
    "skipped",
    "cancelled",
  ]);
function d_(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (
    typeof t.id != "string" ||
    typeof t.rawUrl != "string" ||
    !u_.has(t.status || "")
  )
    return null;
  const n = qh(t.rawUrl).items[0];
  if (!n) return null;
  const r =
      typeof t.failureReason == "string" ? t.failureReason.slice(0, Xh) : null,
    o = {
      ...n,
      ...t,
      id: t.id,
      rawUrl: t.rawUrl,
      rawError: null,
      failureReason: r,
    };
  return o.status === "running" && !o.jobId
    ? { ...o, status: "failed", error: "SUBMISSION_UNKNOWN" }
    : o;
}
function lu(e) {
  const t = e && typeof e == "object" ? e : {},
    n = Array.isArray(t.items)
      ? t.items
          .slice(0, c_)
          .map(d_)
          .filter((o) => o !== null)
      : [],
    r = n.some((o) => o.status === "pending" || o.status === "running");
  return {
    items: n,
    inputText: typeof t.inputText == "string" ? t.inputText : "",
    parseSummary: null,
    status: r
      ? "paused"
      : t.status === "cancelled"
        ? "cancelled"
        : n.length
          ? "completed"
          : "idle",
    pausedReason: r ? "restored" : null,
    recoveryStatus: n.length ? "pending" : "ready",
  };
}
function f_(e) {
  const t = e.result_detail,
    n = t && typeof t == "object" ? t.incomplete_reason : null,
    r = [e.failure_reason_summary, e.error].find(
      (a) => typeof a == "string" && !!a.trim(),
    ),
    o = [n, r]
      .filter((a) => typeof a == "string" && !!a.trim())
      .map((a) => a.trim());
  return [...new Set(o)].join("；").slice(0, Xh) || null;
}
function hi(e, t) {
  if (!t)
    return {
      ...e,
      status: "failed",
      error: "JOB_LOST",
      failureReason: a_.JOB_LOST,
    };
  const n = os(t);
  if (n.group === "running")
    return { ...e, status: "running", error: null, failureReason: null };
  const o =
    t.completion_kind === "partial" ||
    (!t.completion_kind && (t.success || 0) > 0 && (t.failed || 0) > 0)
      ? "partial"
      : n.group === "attention"
        ? "failed"
        : t.status === "cancelled"
          ? "cancelled"
          : "success";
  return {
    ...e,
    status: o,
    error:
      o === "failed" ? "JOB_FAILED" : o === "cancelled" ? "CANCELLED" : null,
    failureReason: o === "failed" || o === "partial" ? f_(t) : null,
    stats: {
      total: t.total || 0,
      success: t.success || 0,
      failed: t.failed || 0,
      skipped: t.skipped || 0,
    },
  };
}
function zr(e, t) {
  return new Promise((n, r) => {
    const o = setTimeout(() => {
      r(new Error("timeout"));
    }, t);
    e.then(
      (a) => {
        (clearTimeout(o), n(a));
      },
      (a) => {
        (clearTimeout(o), r(a));
      },
    );
  });
}
const pt = () => Qt(_.getState().uiLanguage),
  h_ = [
    "manual",
    "pro_required",
    "consecutive_errors",
    "platform_access",
    "restored",
  ];
function m_(e) {
  return h_.includes(e) ? e : "manual";
}
function va(e) {
  return {
    consecutiveErrorCount: 0,
    consecutiveErrorClass: null,
    pausedReason: e === "consecutive_errors" ? null : e,
  };
}
function wa(e) {
  const t = { ...Gh, number: {}, mode: ["post"] };
  if (!e || typeof e != "object") return t;
  const n = new Set(["post", "like", "mix", "music"]),
    r = Array.isArray(e.mode) ? e.mode : [],
    o = [],
    a = new Set();
  for (const l of r)
    typeof l == "string" && n.has(l) && !a.has(l) && (o.push(l), a.add(l));
  t.mode = o.length > 0 ? o : ["post"];
  const i = {};
  if (e.number && typeof e.number == "object")
    for (const [l, c] of Object.entries(e.number))
      n.has(l) &&
        typeof c == "number" &&
        Number.isFinite(c) &&
        c > 0 &&
        (i[l] = c);
  return (
    (t.number = i),
    typeof e.startTime == "string" && (t.startTime = e.startTime),
    typeof e.endTime == "string" && (t.endTime = e.endTime),
    typeof e.increment == "boolean" && (t.increment = e.increment),
    t
  );
}
const Gh = {
    mode: ["post"],
    number: {},
    startTime: "",
    endTime: "",
    increment: !0,
  },
  ie = Me()(
    eo(
      (e, t) => ({
        inputText: "",
        recoveryStatus: "ready",
        parseSummary: null,
        items: [],
        status: "idle",
        params: Gh,
        expandedItemId: null,
        summaryDismissed: !1,
        consecutiveErrorCount: 0,
        consecutiveErrorClass: null,
        pausedReason: null,
        dispatchTick: 0,
        setInputText: (n) => {
          if (t().items.some((o) => o.status === "running")) {
            e({ inputText: n });
            return;
          }
          e({
            inputText: n,
            parseSummary: null,
            items: [],
            summaryDismissed: !0,
            ...va(t().pausedReason),
          });
        },
        parseText: (n) => {
          const { inputText: r, status: o } = t(),
            a = qh(r),
            i = new Map(t().items.map((c) => [c.normalizedUrl, c.taskOptions]));
          ((a.items = a.items.map((c) => {
            const u = Cd(n ?? i.get(c.normalizedUrl));
            return Object.keys(u).length ? { ...c, taskOptions: u } : c;
          })),
            a.truncatedFragments &&
              D.warn(
                pt()(
                  "粘贴内容过多，仅解析前 2000 段，建议分批处理",
                  "Too much pasted content. Only the first 2,000 segments were parsed. Try smaller batches.",
                ),
              ),
            a.truncatedQueue &&
              D.warn(
                pt()(
                  "已达到单次批量上限（500 条），超出部分未入队",
                  "Reached the 500-item batch limit. The rest was not queued.",
                ),
              ));
          const l = o === "running" || o === "paused" ? o : "idle";
          e({
            items: a.items,
            parseSummary: a,
            status: l,
            summaryDismissed: !1,
            ...va(t().pausedReason),
          });
        },
        setParams: (n) => {
          t().status !== "running" && e({ params: { ...t().params, ...n } });
        },
        startQueue: () => {
          if (t().recoveryStatus !== "ready") {
            D.warn(
              pt()(
                "正在核对恢复记录，请稍后再开始",
                "Checking restored records. Try starting again in a moment.",
              ),
            );
            return;
          }
          if (!or(ne.getState())) return;
          const { items: r, status: o } = t();
          if (o === "running" || !r.some((i) => i.status === "pending")) return;
          if (_.getState().activeJobId !== null) {
            D.warn(
              pt()(
                "已有任务在运行，请先等待或取消",
                "A task is already running. Wait for it or cancel it first.",
              ),
            );
            return;
          }
          e({
            status: "running",
            consecutiveErrorCount: 0,
            consecutiveErrorClass: null,
            pausedReason: null,
            dispatchTick: 0,
          });
        },
        pauseQueue: (n) => {
          t().status === "running" &&
            e({ status: "paused", pausedReason: m_(n) });
        },
        resumeQueue: () => {
          if (t().recoveryStatus !== "ready") {
            D.warn(
              pt()(
                "正在核对恢复记录，请稍后再继续",
                "Checking restored records. Try resuming again in a moment.",
              ),
            );
            return;
          }
          t().status === "paused" &&
            e({
              status: "running",
              consecutiveErrorCount: 0,
              pausedReason: null,
            });
        },
        cancelAll: async () => {
          const n = t().items,
            r = Date.now();
          e({
            status: "cancelled",
            pausedReason: null,
            items: n.map((a) =>
              a.status === "pending"
                ? { ...a, status: "cancelled", error: "CANCELLED", endedAt: r }
                : a,
            ),
          });
          const o = n.filter((a) => a.status === "running" && a.jobId !== null);
          for (const a of o)
            if (a.jobId)
              try {
                await zr(A.cancelJob(a.jobId), 1e4);
              } catch {
                D.warn(
                  pt()(
                    "后端取消请求未成功，已停止派发新任务，当前任务将在完成后收尾",
                    "The cancel request to the service failed. No new tasks will start; the current task will finish on its own.",
                  ),
                );
              }
        },
        cancelItem: async (n) => {
          const r = t().items.find((o) => o.id === n);
          if (!(!r || r.status !== "running" || !r.jobId))
            try {
              await zr(A.cancelJob(r.jobId), 1e4);
            } catch {
              D.warn(
                pt()(
                  "后端取消失败，当前任务将在完成后收尾",
                  "Cancel failed on the service. The current task will finish on its own.",
                ),
              );
            }
        },
        removeItem: async (n) => {
          const r = t().items.find((o) => o.id === n);
          if (r) {
            if (r.status === "running" && r.jobId)
              try {
                await zr(A.cancelJob(r.jobId), 1e4);
              } catch {
                D.warn(
                  pt()(
                    "已从列表移除，但后端取消失败",
                    "Removed from the list, but the service could not cancel it",
                  ),
                );
              }
            e({ items: t().items.filter((o) => o.id !== n) });
          }
        },
        clearAll: () => {
          t().items.some((r) => r.status === "running") ||
            e({
              inputText: "",
              parseSummary: null,
              items: [],
              status: "idle",
              recoveryStatus: "ready",
              summaryDismissed: !1,
              consecutiveErrorCount: 0,
              consecutiveErrorClass: null,
              pausedReason: null,
              expandedItemId: null,
              dispatchTick: 0,
            });
        },
        retryFailed: () => {
          (e({
            summaryDismissed: !0,
            ...va(t().pausedReason),
            dispatchTick: 0,
            items: t().items.map((n) =>
              n.status !== "failed" && n.status !== "cancelled"
                ? n
                : {
                    ...n,
                    status: "pending",
                    error: null,
                    jobId: null,
                    stats: null,
                    startedAt: null,
                    endedAt: null,
                    rawError: null,
                    failureReason: null,
                  },
            ),
          }),
            setTimeout(() => {
              t().startQueue();
            }, 0));
        },
        expandItem: (n) => {
          e({ expandedItemId: n });
        },
        dismissSummary: () => {
          e({ summaryDismissed: !0 });
        },
        _bumpDispatchTick: () => {
          e({ dispatchTick: t().dispatchTick + 1 });
        },
        _updateItem: (n, r) => {
          const o = t().items,
            a = o.findIndex((f) => f.id === n);
          if (a === -1) return;
          const i = o.slice();
          i[a] = { ...o[a], ...r };
          const l = i.some(
              (f) => f.status === "pending" || f.status === "running",
            ),
            c = t().status;
          let u = c;
          (l || ((c === "running" || c === "paused") && (u = "completed")),
            e({ items: i, status: u }));
        },
        _recordError: (n) => {
          const {
              consecutiveErrorClass: r,
              consecutiveErrorCount: o,
              status: a,
            } = t(),
            i = r === n ? o + 1 : 1,
            l = Xa(_.getState().batchAutoPauseThreshold),
            c = l > 0 && i >= l && a === "running";
          (e({
            consecutiveErrorClass: n,
            consecutiveErrorCount: i,
            ...(c
              ? { status: "paused", pausedReason: "consecutive_errors" }
              : {}),
          }),
            c &&
              D.warn(
                pt()(
                  `连续 ${i} 次同类错误，已自动暂停队列。请检查网络后点「继续」；暂停阈值可在 设置 · 网络 调整`,
                  `The queue paused automatically after ${i} similar ${Tt(i, "error")} in a row. Check your network, then click Resume. You can change the threshold in Settings · Network.`,
                ),
              ));
        },
      }),
      {
        name: "douyin.ui.batchStore.v1",
        storage: sr(() => localStorage),
        version: 3,
        partialize: (e) => ({
          params: e.params,
          inputText: e.inputText,
          items: e.items.map((t) => ({ ...t, rawError: null })),
          status: e.status,
        }),
        migrate: (e) => {
          const t = e ?? {};
          return { ...lu(t), params: wa(t.params) };
        },
        merge: (e, t) => ({
          ...t,
          ...lu(e),
          params: wa(e == null ? void 0 : e.params),
        }),
        onRehydrateStorage: () => (e) => {
          e && (e.params = wa(e.params));
        },
      },
    ),
  ),
  Jh = {
    douyin: {
      label: "抖音",
      accent: "magenta",
      heroTitle: "粘贴抖音链接，",
      heroTitleAccent: "马上开始。",
      placeholder:
        "https://www.douyin.com/video/... 或 https://v.douyin.com/...",
    },
    tiktok: {
      label: "TikTok",
      accent: "cyan",
      heroTitle: "粘贴 TikTok 链接，",
      heroTitleAccent: "Go.",
      heroTitleAccentEn: "go.",
      placeholder: "https://www.tiktok.com/@user/video/... 或 @user/photo/...",
    },
    youtube: {
      label: "YouTube",
      accent: "amber",
      heroTitle: "扫描 YouTube 频道，",
      heroTitleAccent: "开始处理。",
      placeholder: "https://www.youtube.com/@channel 或 /playlist?list=...",
    },
    telegram: {
      label: "Telegram",
      accent: "cyan",
      heroTitle: "粘贴 Telegram 链接，",
      heroTitleAccent: "浏览媒体。",
      placeholder: "https://t.me/channel 或 https://t.me/channel/123",
    },
    instagram: {
      label: "Instagram",
      accent: "magenta",
      heroTitle: "粘贴 Instagram 链接，",
      heroTitleAccent: "开始保存。",
      placeholder: "https://www.instagram.com/p/…/",
    },
    x: {
      label: "X",
      accent: "cyan",
      heroTitle: "粘贴 X 链接，",
      heroTitleAccent: "马上开始。",
      placeholder: "https://x.com/user/status/... 或 https://x.com/user/media",
    },
  },
  mi = /^https?:\/\/[^/]*douyin\.com\/user\/([^/?#]+)/i;
function p_(e, t) {
  if (t === null || t === "" || typeof e != "string") return !1;
  const n = mi.exec(e);
  return n === null ? !1 : n[1] === t;
}
const cu = "self";
function Kh(e, t) {
  if (typeof e != "string" || t === null || t === "") return e;
  const n = mi.exec(e);
  return n === null || n[1] !== cu
    ? e
    : e.replace(mi, (r) => r.slice(0, r.length - cu.length) + t);
}
const Qh = "douzy.product-events.v1",
  g_ = 500,
  y_ = 80,
  b_ = new Set(["entryPoint", "operation", "result", "errorCode"]),
  x_ = new Set(["durationMs", "count"]),
  v_ = /\b(?:https?|file):\/\/|(?:^|\s)www\./i,
  w_ = /^(?:\/|~\/|[A-Z]:[\\/]|\\\\)/i,
  k_ = /\bDYDL(?:-?[A-Z0-9]{4}){4}\b/i;
function S_(e) {
  if (typeof e != "string") return;
  const t = e.trim();
  if (t && !(v_.test(t) || w_.test(t) || k_.test(t))) return t.slice(0, y_);
}
function __(e) {
  const t = {};
  (["douyin", "tiktok", "youtube", "telegram", "x"].includes(
    String(e.platform),
  ) && (t.platform = e.platform),
    (e.edition === "standard" || e.edition === "beta") &&
      (t.edition = e.edition));
  for (const n of b_) {
    const r = S_(e[n]);
    r !== void 0 && (t[n] = r);
  }
  for (const n of x_) {
    const r = e[n];
    typeof r == "number" && Number.isFinite(r) && r >= 0 && (t[n] = r);
  }
  return t;
}
function T_(e) {
  if (!e) return [];
  try {
    const t = JSON.parse(e);
    return Array.isArray(t)
      ? t.filter(
          (n) =>
            n !== null &&
            typeof n == "object" &&
            typeof n.id == "string" &&
            typeof n.name == "string" &&
            n.schemaVersion === 1,
        )
      : [];
  } catch {
    return [];
  }
}
function C_() {
  try {
    return globalThis.crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}
function j_() {
  var e;
  try {
    return T_((e = globalThis.localStorage) == null ? void 0 : e.getItem(Qh));
  } catch {
    return [];
  }
}
function $t(e, t = {}) {
  var n;
  try {
    const r = j_();
    (r.push({
      id: C_(),
      schemaVersion: 1,
      name: e,
      occurredAt: new Date().toISOString(),
      properties: __(t),
    }),
      (n = globalThis.localStorage) == null ||
        n.setItem(Qh, JSON.stringify(r.slice(-g_))));
  } catch {}
}
const Zh = ["douyin", "tiktok", "youtube"];
function pi(e = "loading", t) {
  return {
    loadState: e,
    pluginStatus: "missing",
    manifest: null,
    panels: Object.fromEntries(Zh.map((n) => [n, { status: "closed" }])),
    ...(t ? { error: t } : {}),
  };
}
function Ge(e, t) {
  return (
    ze(t) &&
    e.loadState === "ready" &&
    e.pluginStatus === "ready" &&
    e.panels[t].status === "open"
  );
}
function Zn(e, t, n, r) {
  var o, a;
  if (e === "instagram")
    return {
      available: ((o = n.x) == null ? void 0 : o.available) === !0,
      source: "bundled-runtime",
      reason: ((a = n.x) == null ? void 0 : a.reason) ?? null,
    };
  if (e === "telegram")
    return {
      available: n.telegram.available,
      source: "runtime",
      reason: n.telegram.reason,
    };
  if (e === "x") {
    const i = n.x,
      l =
        (r == null ? void 0 : r.loadState) === "ready" &&
        r.panel.status === "open";
    return {
      available: l && (i == null ? void 0 : i.available) === !0,
      source: "bundled-runtime",
      reason: l
        ? ((i == null ? void 0 : i.reason) ?? null)
        : ((r == null ? void 0 : r.error) ?? "panel_closed"),
    };
  }
  return { available: Ge(t, e), source: "plugin", reason: t.error ?? null };
}
function em(e) {
  return Zh.some((t) => Ge(e, t));
}
function ss(e, t) {
  return `/plugins?focus=${e}&blocked=${encodeURIComponent(t)}`;
}
const gi = "douzy.plugin.pending-intent.v1";
function Ir(e) {
  const n = (e instanceof Error ? e.message : String(e)).replace(
    /^Error invoking remote method 'plugins:[^']+': Error: /,
    "",
  );
  return n === "plugin material request timed out"
    ? `下载插件超时。请检查网络后重试，或使用“手动导入插件”。${kn["zh-CN"]}`
    : n === "source archive checksum mismatch"
      ? "ZIP 不是 视频下载工具 当前支持的 yt-dlp 2026.10.26 版本。请使用上方“下载指定版本 ZIP”重新下载。"
      : n === "source archive is not a zip file"
        ? "选择的文件不是结构合法的 ZIP。请重新下载后再选择。"
        : n;
}
function E_() {
  try {
    const e = JSON.parse(localStorage.getItem(gi) ?? "null");
    if (!e || typeof e != "object") return null;
    const t = e;
    return !["douyin", "tiktok", "youtube"].includes(t.platform ?? "") ||
      typeof t.returnTo != "string"
      ? null
      : t;
  } catch {
    return null;
  }
}
function uu(e) {
  try {
    e
      ? localStorage.setItem(gi, JSON.stringify(e))
      : localStorage.removeItem(gi);
  } catch {}
}
const N_ = { snapshot: pi(), busy: !1, acquisitionPhase: null, error: null };
let On = null;
async function Co(e, t) {
  e({ busy: !0, acquisitionPhase: null, error: null });
  try {
    e({ snapshot: await t(), busy: !1, acquisitionPhase: null });
  } catch (n) {
    const r = Ir(n);
    throw (e({ busy: !1, acquisitionPhase: null, error: r }), new Error(r));
  }
}
const ct = Me((e) => ({
    ...N_,
    initialize: async () => {
      var o, a;
      try {
        e({ snapshot: await window.api.plugins.getSnapshot(), error: null });
      } catch (i) {
        const l = Ir(i);
        e({ snapshot: pi("error", l), error: l });
      }
      On == null || On();
      const t = window.api.plugins.onChanged((i) =>
          e({ snapshot: i, error: null }),
        ),
        n =
          ((a = (o = window.api.plugins).onProgress) == null
            ? void 0
            : a.call(o, (i) => e({ acquisitionPhase: i }))) ?? (() => {}),
        r = () => {
          (t(), n());
        };
      return (
        (On = r),
        () => {
          On === r && ((On = null), r());
        }
      );
    },
    refresh: async () => {
      try {
        e({ snapshot: await window.api.plugins.getSnapshot(), error: null });
      } catch (t) {
        const n = Ir(t);
        e({ snapshot: pi("error", n), error: n });
      }
    },
    acquire: () => Co(e, () => window.api.plugins.acquireYtDlp()),
    importMaterials: async () => {
      e({ busy: !0, acquisitionPhase: null, error: null });
      try {
        const t = await window.api.plugins.importYtDlp();
        return (
          e({ snapshot: t.snapshot, busy: !1, acquisitionPhase: null }),
          !t.canceled
        );
      } catch (t) {
        const n = Ir(t);
        throw (e({ busy: !1, acquisitionPhase: null, error: n }), new Error(n));
      }
    },
    setPanelOpen: (t, n) => Co(e, () => window.api.plugins.setPanelOpen(t, n)),
    disable: () => Co(e, () => window.api.plugins.disableYtDlp()),
    removeArtifacts: () =>
      Co(e, () => window.api.plugins.removeYtDlpArtifacts()),
    openDirectory: async () => {
      e({ error: null });
      try {
        const t = await window.api.plugins.openArtifactsDirectory();
        if (!t.ok) throw new Error(t.error ?? "open directory failed");
      } catch (t) {
        const n = Ir(t);
        throw (e({ error: n }), new Error(n));
      }
    },
    setPendingIntent: (t) => uu(t),
    consumePendingIntent: (t) => {
      const n = E_();
      return n && t && n.platform !== t ? null : (uu(null), n);
    },
  })),
  P_ = ["douyin", "tiktok", "youtube"];
function R_(e) {
  const t = e instanceof Error ? e.message : String(e),
    n = t.indexOf(tc);
  if (n < 0) return null;
  const r = t.slice(n + tc.length).split(/[^a-z]/, 1)[0];
  return P_.includes(r) ? r : null;
}
function fl(e, t, n) {
  if (!ze(t.platform)) return !1;
  const r = R_(e);
  if (!r) return !1;
  const o = { ...t, platform: r };
  return (ct.getState().setPendingIntent(o), n(ss(r, t.returnTo)), !0);
}
const A_ = new Set(qr.map((e) => e.key)),
  L_ = new Set(["post", "like", "mix"]),
  I_ = 200,
  Ae = () => Qt(_.getState().uiLanguage);
function D_(e) {
  return A_.has(e);
}
function M_(e, t, n, r, o = null, a = !1, i = (l) => l) {
  if (!n)
    return {
      dot: "amber",
      copy: i(
        "未识别到链接（请粘贴 douyin.com 或 tiktok.com 开头的作品或主页链接）",
        "No link found. Paste a post or profile link starting with douyin.com or tiktok.com.",
      ),
      showUrl: !1,
    };
  if (a) {
    if (o === "youtube")
      return {
        dot: "amber",
        copy: i(
          "已识别：YouTube Music · 暂不支持处理",
          "Detected: YouTube Music · Not supported yet",
        ),
        showUrl: !0,
      };
    if (o === "douyin")
      return {
        dot: "amber",
        copy: i(
          "已识别：抖音放映厅影视 · 版权内容不支持下载",
          "Detected: Douyin Cinema title · Copyrighted content is not supported",
        ),
        showUrl: !0,
      };
    const g = t === "music";
    return {
      dot: "amber",
      copy: i(
        `已识别：TikTok ${g ? "声音" : "直播"} · 暂不支持处理`,
        `Detected: TikTok ${g ? "sound" : "live"} · Not supported yet`,
      ),
      showUrl: !0,
    };
  }
  if (o === "youtube")
    return {
      dot: e === "single" ? "cyan" : "magenta",
      copy:
        e === "single"
          ? i(
              "已识别：YouTube 单个视频 · 切换后提交任务",
              "Detected: YouTube video · Switch platform to submit",
            )
          : i(
              "已识别：YouTube 频道 / 播放列表 · 切换后扫描",
              "Detected: YouTube channel / playlist · Switch platform to scan",
            ),
      showUrl: !0,
    };
  const l = o === "tiktok",
    c = l ? we.tiktok : "",
    u = i("需要启用内测版"),
    f = l ? "TikTok " : "",
    h = i("点击「提交任务」即可", "Click Submit task"),
    m = i("请在下方选择要处理的内容", "Choose what to process below");
  switch (t) {
    case "video":
    case "gallery":
    case "live_replay": {
      const g = t === "live_replay";
      return {
        dot: "cyan",
        copy: i(
          `已识别：${c}${g ? "直播回放" : "单个作品"} · 点击「提交任务」即可`,
          `Detected: ${f}${g ? "live replay" : "single post"} · ${h}`,
        ),
        showUrl: !0,
      };
    }
    case "music":
      return {
        dot: "cyan",
        copy: r
          ? i(
              "已识别：音乐原声 · 点击「提交任务」即可",
              `Detected: Sound · ${h}`,
            )
          : i(`已识别：音乐原声 · ${u}`, `Detected: Sound · ${u}`),
        showUrl: !0,
      };
    case "live":
      return {
        dot: "cyan",
        copy: r
          ? i(
              "已识别：直播 · 点击「录制直播」",
              "Detected: Live · Click Record live",
            )
          : i(`已识别：直播 · ${u}`, `Detected: Live · ${u}`),
        showUrl: !0,
      };
    case "user":
      return {
        dot: "magenta",
        copy: r
          ? i(
              `已识别：${c}博主主页 · ${l ? "点击「提交任务」即可" : "请在下方选择要处理的内容"}`,
              `Detected: ${f}creator profile · ${l ? h : m}`,
            )
          : i(
              `已识别：${c}博主主页 · ${u}`,
              `Detected: ${f}creator profile · ${u}`,
            ),
        showUrl: !0,
      };
    case "collection":
      return {
        dot: "magenta",
        copy: r
          ? i(
              `已识别：${c}合集 · 将处理该合集的全部作品`,
              `Detected: ${f}collection · All posts in it will be processed`,
            )
          : i(`已识别：${c}合集 · ${u}`, `Detected: ${f}collection · ${u}`),
        showUrl: !0,
      };
  }
  switch (e) {
    case "single":
      return {
        dot: "cyan",
        copy: i(
          `已识别：${c}单个作品 · 点击「提交任务」即可`,
          `Detected: ${f}single post · ${h}`,
        ),
        showUrl: !0,
      };
    case "short":
      return {
        dot: "cyan",
        copy: l
          ? i(
              "已识别：TikTok 短链 · 点击「检测链接」查看目标",
              "Detected: TikTok short link · Click Check link to see the target",
            )
          : i(
              "已识别：抖音短链 · 点击「检测链接」查看目标",
              "Detected: Douyin short link · Click Check link to see the target",
            ),
        showUrl: !0,
      };
    case "batch":
      return {
        dot: "magenta",
        copy: r
          ? i(
              `已识别：${c}博主主页 / 合集 · ${l ? "点击「提交任务」即可" : "请在下方选择要处理的内容"}`,
              `Detected: ${f}creator profile / collection · ${l ? h : m}`,
            )
          : i(
              `已识别：${c}博主主页 / 合集 · ${u}`,
              `Detected: ${f}creator profile / collection · ${u}`,
            ),
        showUrl: !0,
      };
    case "unknown":
      return {
        dot: "amber",
        copy: i(
          "未识别到链接（请粘贴 douyin.com 或 tiktok.com 开头的作品或主页链接）",
          "No link found. Paste a post or profile link starting with douyin.com or tiktok.com.",
        ),
        showUrl: !1,
      };
  }
}
const O_ = { cyan: "bg-p", magenta: "bg-pink", amber: "bg-lemon" },
  $_ = {
    douyin: [
      {
        label: "单作品",
        url: "https://v.douyin.com/f-sbwVtI4vg/",
        kind: "single",
      },
      {
        label: "博主主页",
        url: "https://v.douyin.com/YFVhpjYt32o/",
        kind: "batch",
      },
    ],
    tiktok: [
      {
        label: "单作品",
        url: "https://www.tiktok.com/@zachking/video/7657942985891433742",
        kind: "single",
      },
      {
        label: "博主主页",
        url: "https://www.tiktok.com/@zachking",
        kind: "batch",
      },
    ],
    youtube: [
      {
        label: "频道",
        url: "https://www.youtube.com/@YouTube/videos",
        kind: "batch",
      },
      {
        label: "单视频",
        url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        kind: "single",
      },
    ],
    instagram: [],
    telegram: [],
    x: [],
  },
  U_ = { 继续: "continue", 提交任务: "submit", 扫描: "scan", 检测: "check" },
  F_ = { single: "cyan", batch: "magenta" };
function z_() {
  const e = F(),
    t = Ld(),
    [n, r] = d.useState(!1),
    [o, a] = d.useState(!1),
    i = d.useRef(0),
    l = d.useRef(null),
    c = _((S) => S.homeResolvedKind),
    u = _((S) => S.setHomeResolvedKind),
    f = _((S) => S.homeResolvedUrlType),
    h = _((S) => S.setHomeResolvedUrlType),
    m = _((S) => S.currentPlatform),
    g = _((S) => S.setCurrentPlatform),
    b = ct((S) => S.snapshot),
    p = ct((S) => S.setPendingIntent),
    y = Jh[m],
    x = $_[m],
    w = d.useRef(null),
    k = d.useRef(new Set()),
    v = _((S) => S.homeSelectedModes),
    T = _((S) => S.setHomeSelectedModes),
    C = d.useMemo(() => new Set(v), [v]),
    j = _((S) => S.homeLimits),
    M = _((S) => S.setHomeLimits),
    Y = _((S) => S.homeStartTime),
    $ = _((S) => S.setHomeStartTime),
    V = _((S) => S.homeEndTime),
    P = _((S) => S.setHomeEndTime),
    z = _((S) => S.homeIncrement),
    J = _((S) => S.setHomeIncrement),
    te = _((S) => S.homeMediaTypes),
    I = _((S) => S.setHomeMediaTypes),
    oe = _((S) => S.selfSecUid),
    O = Je(),
    U = Vh(),
    ae = ne((S) => S.status),
    q = ne(or),
    _e = _((S) => S.loggedIn),
    ge = _((S) => S.activeJobId),
    Be = _((S) => S.setActiveJobId),
    Te = _((S) => S.setActiveJobSummary),
    et = _((S) => S.homeUrl),
    We = _((S) => S.setHomeUrl),
    tt = _((S) => S.homeJobId),
    tn = _((S) => S.setHomeJobId),
    nn = _((S) => S.homeOriginalBody),
    R = _((S) => S.setHomeOriginalBody),
    He = _((S) => S.setHomeJobEvents),
    Et = _((S) => S.clearHomeJobEvents),
    [Ce, Nt] = d.useState({}),
    je = Ce.video === !1 && Ce.music === !1 && Ce.cover === !1;
  d.useEffect(() => {
    Nt({});
  }, [m]);
  const [Re, so] = d.useState(""),
    [Pt, Os] = d.useState(void 0),
    rn =
      Re !== "" &&
      (!Number.isInteger(Number(Re)) || Number(Re) < 0 || Number(Re) > 1e4),
    [re, sp] = d.useState(et),
    [Rn, ap] = d.useState(tt),
    [Rt, ip] = d.useState(nn),
    [At, $s] = d.useState(null),
    [on, hr] = d.useState(new Set()),
    [mr, ao] = d.useState(!1),
    [lp, io] = d.useState(null),
    sn = d.useCallback(
      (S) => {
        (sp(S), We(S));
      },
      [We],
    ),
    lo = d.useCallback(
      (S) => {
        (ap(S), tn(S));
      },
      [tn],
    ),
    Us = d.useCallback(
      (S) => {
        (ip(S), R(S));
      },
      [R],
    ),
    pr = d.useMemo(() => Ha(re), [re]),
    co = re.trim(),
    an = d.useMemo(
      () => (pr.url === null && co !== "" ? ea(co) : null),
      [pr.url, co],
    ),
    jl = pr.url ?? (an != null && an.platform ? co : null),
    B = jl === null ? null : Kh(jl, oe),
    Fs =
      pr.url !== null
        ? pr.kind
        : an != null && an.platform
          ? an.kind
          : "unknown",
    Z = d.useMemo(() => (B ? xe(B) : null), [B]);
  d.useEffect(() => {
    B === null ||
      Z === null ||
      k.current.has(B) ||
      (k.current.add(B),
      $t("link_detected", { platform: Z, entryPoint: "home" }));
  }, [B, Z]);
  const nt = Z === "tiktok",
    Ye = c === "single" ? "single" : c === "batch" ? "batch" : Fs,
    cp = d.useMemo(() => {
      if (!B) return null;
      const S = Ht(B);
      return S != null && S.startsWith("x_") ? null : S;
    }, [B]),
    Ee = f ?? cp,
    zs = Lo(Z, Ee),
    uo = d.useMemo(() => new Set(ky(re)).size, [re]),
    up = Ee === "video" || Ee === "gallery" || Ee === "live_replay",
    dp = Ee === "music" && !nt,
    fp = Ee === "live" && !nt,
    gr = Ee === "user" && !nt,
    Bs = Ee === "collection" && !nt,
    El = d.useMemo(() => {
      if (!B) return !1;
      try {
        return new URL(B).searchParams.get("showSubTab") === "compilation";
      } catch {
        return !1;
      }
    }, [B]),
    hp = re.trim() !== "",
    yr = Ye === "batch" && !q && !zs,
    Ws = p_(B ?? re, oe),
    br = d.useMemo(() => (nt ? [] : ub(Ee, Ws)), [Ee, Ws, nt]),
    Nl = m === "douyin" && Z === "douyin",
    Hs = Nl && gr && q,
    Pl = Nl && Bs && q,
    ln = Hs && C.size === 1 && C.has("mix"),
    Ys = Hs || Pl,
    fo = hp ? M_(Ye, Ee, B !== null, q, Z, zs, e) : null;
  d.useEffect(() => {
    if (br.length === 0) return;
    const S = v.filter((L) => br.includes(L));
    S.length !== v.length && (S.length > 0 ? T(S) : T([br[0]]));
  }, [br, v, T]);
  const Rl = d.useRef(!0);
  (d.useEffect(() => {
    if (Rl.current) {
      Rl.current = !1;
      return;
    }
    (w.current !== null && re === w.current) ||
      ((c !== null || f !== null) && (u(null), h(null)),
      $s(null),
      hr(new Set()),
      io(null),
      ao(!1),
      (i.current += 1),
      (l.current = null),
      (w.current = null),
      Rn !== null && ge === null && (lo(null), Us(null)));
  }, [re]),
    d.useEffect(() => {
      if (c !== "batch" || !f) return;
      const S = f === "user" ? "post" : f === "music" ? "music" : null;
      S && T([S]);
    }, [c, f, T]),
    d.useEffect(() => {
      !gr ||
        !q ||
        !El ||
        !B ||
        (l.current !== B && ((l.current = B), T(["mix"])));
    }, [q, gr, B, T, El]),
    d.useEffect(() => {
      ln || ($s(null), hr(new Set()), io(null), ao(!1), (i.current += 1));
    }, [ln]));
  const [Al, ho] = d.useState(null);
  d.useEffect(() => {
    if (Fs !== "single" || B === null) {
      ho(null);
      return;
    }
    const S = B,
      L = new AbortController(),
      W = setTimeout(() => {
        A.previewUrl(S, { signal: L.signal })
          .then((ve) => {
            var Q;
            L.signal.aborted ||
              (ve.kind === "single" &&
              (ve.title ||
                (((Q = ve.cover_urls) == null ? void 0 : Q.length) ?? 0) > 0)
                ? ho(ve)
                : ho(null));
          })
          .catch(() => {
            ho(null);
          });
      }, 600);
    return () => {
      (clearTimeout(W), L.abort());
    };
  }, [B, Fs]);
  const Vs = d.useRef(null),
    qs = d.useRef(!1);
  d.useEffect(() => {
    Ys && !qs.current
      ? ((qs.current = !0),
        requestAnimationFrame(() => {
          var S;
          (S = Vs.current) == null ||
            S.scrollIntoView({ behavior: "smooth", block: "start" });
        }))
      : Ys || (qs.current = !1);
  }, [Ys]);
  const Ll = s_({ input: re, setInput: sn });
  function mp(S) {
    const L = new Set(v);
    (L.has(S) ? L.delete(S) : L.add(S),
      T(Array.from(L)),
      $t("content_selected", {
        platform: "douyin",
        entryPoint: "home-user-modes",
        count: L.size,
      }));
  }
  function pp() {
    const L = v.length === qr.length ? [] : qr.map((W) => W.key);
    (T(L),
      $t("content_selected", {
        platform: "douyin",
        entryPoint: "home-user-modes",
        count: L.length,
      }));
  }
  function gp(S) {
    const L = new Set(on);
    (L.has(S) ? L.delete(S) : L.add(S),
      hr(L),
      $t("content_selected", {
        platform: "douyin",
        entryPoint: "home-user-mixes",
        count: L.size,
      }));
  }
  function yp(S) {
    if (!At) return;
    const L = S ? new Set(At.mixes.map((W) => W.mix_id)) : new Set();
    (hr(L),
      $t("content_selected", {
        platform: "douyin",
        entryPoint: "home-user-mixes",
        count: L.size,
      }));
  }
  const mo = d.useCallback((S, L) => {
      L();
    }, []),
    Il = d.useCallback(async () => {
      const S = B ?? re;
      if (!S || mr) return;
      const L = i.current + 1;
      ((i.current = L), ao(!0), io(null));
      try {
        const W = await A.scanDouyinUserMixes({ url: S, limit: I_ });
        if (L !== i.current) return;
        ($s(W),
          hr(new Set(W.mixes.map((ve) => ve.mix_id))),
          W.mixes.length === 0 &&
            D.warn(
              Ae()(
                "未发现该作者的公开合集",
                "No public collections found for this creator",
              ),
            ));
      } catch (W) {
        if (L !== i.current) return;
        (io("扫描失败，请重试或重新登录抖音"), D.errorFrom(W));
      } finally {
        L === i.current && ao(!1);
      }
    }, [B, re, mr]),
    Xs = d.useCallback((S) => {
      const L = ie.getState();
      return L.status === "running" ||
        L.status === "paused" ||
        L.recoveryStatus !== "ready"
        ? (D.warn(
            Ae()(
              "请先完成或取消当前批量队列",
              "Finish or cancel the current batch queue first",
            ),
          ),
          !1)
        : (L.setInputText(S), !0);
    }, []),
    Dl = d.useCallback(() => {
      if (!At || on.size === 0 || je) return;
      const S = At.mixes.filter((X) => on.has(X.mix_id)),
        L = Number(j.mix),
        W = Number.isFinite(L) && L > 0 ? { mix: L } : {},
        ve = S.map((X) => `https://www.douyin.com/collection/${X.mix_id}`);
      if (
        !Xs(
          ve.join(`
`),
        )
      )
        return;
      const Q = ie.getState();
      (Q.setParams({
        mode: ["mix"],
        number: W,
        startTime: "",
        endTime: "",
        increment: !0,
      }),
        Q.parseText(Ce),
        Q.startQueue(),
        O("/batch-download"));
    }, [j.mix, O, je, Xs, Ce, At, on]),
    bp = d.useCallback(() => {
      const S = B ?? re;
      !S ||
        !At ||
        on.size === 0 ||
        mo(S, () => {
          Dl();
        });
    }, [Dl, B, mo, re, At, on.size]),
    Ml = d.useCallback(
      async (S) => {
        const L = S.trim();
        if (L === "" || L.length > 2048) return;
        const { platform: W, kind: ve } = ea(L),
          Q =
            (() => {
              const ee = Ht(L);
              return ee != null && ee.startsWith("x_") ? null : ee;
            })() ?? f;
        if (Lo(W, Q)) {
          D.warn(
            W === "douyin"
              ? Ae()(
                  "抖音放映厅影视为版权内容，不支持下载",
                  "Douyin Cinema titles are copyrighted and cannot be saved",
                )
              : Ae()(
                  "暂不支持该类型的 TikTok 链接",
                  "This type of TikTok link is not supported yet",
                ),
          );
          return;
        }
        if (ve === "unknown") {
          D.warn(Ae()("无法识别该链接", "Could not recognize this link"));
          return;
        }
        if (W && ze(W) && !Ge(b, W)) {
          (p({ platform: W, url: L, returnTo: "/" }),
            O(`/plugins?focus=${W}&blocked=%2F`));
          return;
        }
        if (ve === "batch" && !q) return;
        if (ge) {
          D.warn(
            t
              ? Ae()(
                  `${we[t]}有任务正在进行，标准版同时只能进行一个任务`,
                  `${Ae()(we[t])} has an active task. Standard supports one task at a time.`,
                )
              : Ae()(
                  "该链接的任务仍在进行中",
                  "A task for this link is still running",
                ),
          );
          return;
        }
        if (
          (W === "douyin" &&
            Q === "user" &&
            !z &&
            !window.confirm(
              Ae()(
                "已关闭增量下载，将重新下载并覆盖当前范围内的全部作品。是否继续？",
                "Incremental mode is off. All works in this range will be downloaded again and overwritten. Continue?",
              ),
            )) ||
          (W === "tiktok" && (Q === "user" || Q === "collection") && rn) ||
          (W === m && je)
        )
          return;
        const X = { url: L },
          ye = B1(
            W === "tiktok" ? "tiktok" : "douyin",
            { batch: Q === "user" || Q === "collection" },
            { loggedIn: _e, isPro: q, busyPlatform: t },
            Ae(),
          );
        if (!ye.allowed) {
          D.warn(ye.message);
          return;
        }
        if ((W === m && Object.assign(X, Ce), W === "tiktok"))
          (Pt !== void 0 && (X.increment = Pt),
            (Q === "user" || Q === "collection") &&
              ((Pt !== void 0 || Re !== "") &&
                (X.mode = [Q === "collection" ? "mix" : "post"]),
              Re !== "" &&
                (X.number = {
                  [Q === "collection" ? "mix" : "post"]: Number(Re),
                })));
        else if (
          (Q === "video" || Q === "gallery" || Q === "live_replay"
            ? (X.scope = "single")
            : (Q === "user" || Q === "collection") && (X.scope = "batch"),
          Q === "user")
        ) {
          if (C.size === 0) return;
          ((X.mode = Array.from(C)),
            (X.increment = z),
            te.length === 1 &&
              Array.from(C).some((Ve) => L_.has(Ve)) &&
              (X.media_types = [...te]),
            Y && (X.start_time = Y),
            V && (X.end_time = V));
          const ee = {};
          for (const Ve of C) {
            const Lt = Number(j[Ve]);
            Number.isFinite(Lt) && Lt > 0 && (ee[Ve] = Lt);
          }
          Object.keys(ee).length > 0 && (X.number = ee);
        } else if (Q === "collection") {
          const ee = Number(j.mix);
          Number.isFinite(ee) && ee > 0 && (X.number = { mix: ee });
        }
        r(!0);
        try {
          const ee = await A.submitDownload(X);
          (Nt({}),
            lo(ee.job_id),
            Us(X),
            Be(ee.job_id),
            Et(),
            Te({ jobId: ee.job_id, url: L, source: "home", platform: W ?? m }),
            $t("job_accepted", { platform: W ?? m, entryPoint: "home" }),
            sn(""));
        } catch (ee) {
          if (fl(ee, { platform: W ?? m, url: L, returnTo: "/" }, O)) return;
          D.errorFrom(ee);
        } finally {
          r(!1);
        }
      },
      [
        ge,
        t,
        Et,
        m,
        V,
        z,
        q,
        _e,
        je,
        Ce,
        Re,
        rn,
        Pt,
        j,
        te,
        O,
        b,
        f,
        C,
        Be,
        Te,
        p,
        Y,
      ],
    ),
    cn = d.useCallback(
      (S) => {
        mo(S, () => {
          Ml(S);
        });
      },
      [mo, Ml],
    ),
    An = d.useRef(null);
  d.useLayoutEffect(
    () => (
      (An.current = cn),
      () => {
        An.current = null;
      }
    ),
    [cn],
  );
  const po = d.useCallback(() => {
      cn(B ?? re);
    }, [B, cn, re]),
    xr = d.useCallback(
      async (S) => {
        const L = (S ?? B ?? re).trim();
        if (L === "" || o) return;
        const W = xe(L);
        if (W && ze(W) && !Ge(b, W)) {
          (p({ platform: W, url: L, returnTo: "/" }),
            O(`/plugins?focus=${W}&blocked=%2F`));
          return;
        }
        const { homeUrl: ve, currentPlatform: Q } = _.getState();
        a(!0);
        try {
          const X = await A.resolveUrl(L),
            ye = _.getState();
          if (!An.current || ye.homeUrl !== ve || ye.currentPlatform !== Q)
            return;
          if (X.kind === "unsupported") {
            const ee = X.platform ?? xe(X.resolved_url || L);
            D.warn(
              ee === "douyin" && Lo(ee, X.url_type)
                ? Ae()(
                    "抖音放映厅影视为版权内容，不支持下载",
                    "Douyin Cinema titles are copyrighted and cannot be saved",
                  )
                : X.url_type
                  ? Ae()(
                      "暂不支持该类型的链接",
                      "This type of link is not supported yet",
                    )
                  : Ae()("无法识别该链接", "Could not recognize this link"),
            );
            return;
          }
          ((w.current = X.resolved_url),
            sn(X.resolved_url),
            u(X.kind),
            h(X.url_type),
            X.kind === "single"
              ? setTimeout(() => {
                  var Ve;
                  const ee = _.getState();
                  ee.homeUrl === X.resolved_url &&
                    ee.currentPlatform === Q &&
                    ((Ve = An.current) == null || Ve.call(An, X.resolved_url));
                }, 0)
              : X.kind);
        } catch (X) {
          D.errorFrom(X);
        } finally {
          a(!1);
        }
      },
      [q, O, B, b, o, p, sn, re],
    ),
    [vr, Ol] = Bg(),
    $l = d.useRef(!1);
  d.useEffect(() => {
    if ($l.current) return;
    const S = vr.get("prefill"),
      L = vr.get("mode"),
      W = vr.get("autoMode"),
      ve = vr.get("autoSubmit");
    if (S === null || S === "") return;
    (($l.current = !0),
      sn(S),
      L && D_(L) && T([L]),
      W === "post" && T(["post"]),
      Ol({}, { replace: !0 }));
    const Q = Ha(S),
      X = S.trim(),
      ye = Q.url === null ? ea(X) : null,
      ee =
        Q.url ?? ((ye == null ? void 0 : ye.platform) === "tiktok" ? X : null),
      Ve =
        Q.url !== null
          ? Q.kind
          : (ye == null ? void 0 : ye.platform) === "tiktok"
            ? ye.kind
            : "unknown";
    if (W === "post" && Q.url !== null) {
      const Lt = Q.url;
      setTimeout(() => {
        xr(Lt);
      }, 100);
      return;
    }
    if (ve === "1") {
      const Lt = xe(S);
      if (Lt !== null && Lt !== m) return;
      ee !== null &&
        (Ve === "single"
          ? setTimeout(() => {
              cn(ee);
            }, 200)
          : Ve === "batch" && (ye == null ? void 0 : ye.platform) === "tiktok"
            ? setTimeout(() => {
                cn(ee);
              }, 200)
            : Ve === "short" &&
              setTimeout(() => {
                xr(ee);
              }, 200));
    }
  }, [vr, Ol, cn, xr, m]);
  const Ue = ge !== null,
    go = Ue || n || o || t !== null;
  let ue;
  B === null || (Z !== null && Z !== m) || zs
    ? (ue = "none")
    : nt && (Ee === "user" || Ee === "collection")
      ? (ue = yr ? "none" : "submit-tiktok-batch")
      : gr || Bs
        ? (ue = "panel")
        : up
          ? (ue = "submit-single")
          : dp
            ? (ue = yr ? "none" : "submit-single")
            : fp
              ? (ue = yr ? "none" : "submit-live")
              : Ye === "short"
                ? (ue = "resolve")
                : (ue = "none");
  const xp = ue !== "panel",
    wr =
      ue === "submit-single" ||
      ue === "submit-live" ||
      ue === "submit-tiktok-batch"
        ? "submit"
        : ue === "resolve"
          ? "resolve"
          : "none",
    vp = go || wr === "none" || (nt && Ye === "batch" && rn) || je,
    wp = o
      ? e("检测中…", "Checking…")
      : n
        ? e("提交中…", "Submitting…")
        : ue === "submit-single" || ue === "submit-tiktok-batch"
          ? e("提交任务")
          : ue === "submit-live"
            ? e("录制直播", "Record live")
            : e("检测链接", "Check link"),
    kp =
      ue === "resolve"
        ? s.jsx(jv, { size: 16, strokeWidth: 1.5 })
        : s.jsx(ir, { size: 16, strokeWidth: 1.5 }),
    Sp = !go && !je && B !== null && gr && q && C.size > 0,
    _p = !go && !je && B !== null && Bs && q,
    Ul = Rt != null && Rt.url ? xe(Rt.url) : null,
    Tp = Rn !== null && (Ul === null || Ul === m),
    Gs = Z === "youtube" && B ? Ht(B) : null,
    Fl = Gs === "video" || Gs === "short",
    zl = Gs === "unsupported_music",
    Cp = q || ae === null,
    Js = Z === "douyin" && uo >= 2,
    Ks = Js
      ? "继续"
      : Z === "youtube"
        ? zl
          ? "继续"
          : Fl
            ? "提交任务"
            : q
              ? "扫描"
              : "继续"
        : Ye === "short"
          ? "检测"
          : Ye === "batch" && (Z === "douyin" || !q)
            ? "继续"
            : "提交任务";
  function jp() {
    if (Z === null || B === null) return;
    if (ze(Z) && !Ge(b, Z)) {
      (p({ platform: Z, url: B, returnTo: "/" }),
        O(`/plugins?focus=${Z}&blocked=%2F`));
      return;
    }
    ($t("platform_switched", { platform: Z, entryPoint: "home-mismatch" }),
      g(Z));
    const S = new URLSearchParams({ prefill: Js ? re : B });
    (Z === "youtube" && !zl
      ? Fl
        ? S.set("autoStart", "1")
        : Cp && S.set("autoScan", "1")
      : !Js &&
        (Ye === "single" ||
          Ye === "short" ||
          (Ye === "batch" && Z === "tiktok" && q)) &&
        S.set("autoSubmit", "1"),
      O(
        `${Z === "youtube" ? "/youtube" : Z === "telegram" ? "/telegram" : "/"}?${S.toString()}`,
      ));
  }
  return s.jsxs("div", {
    className: "space-y-6",
    children: [
      s.jsxs(e_, {
        children: [
          s.jsx(QS, {
            accent: y.accent,
            title: e(y.heroTitle),
            titleAccent: e(y.heroTitleAccent, y.heroTitleAccentEn),
          }),
          s.jsx(ZS, {
            accent: y.accent,
            children: s.jsxs("div", {
              className: "space-y-3",
              children: [
                s.jsxs("div", {
                  className: "flex gap-3",
                  children: [
                    s.jsxs("div", {
                      className: "wb-url",
                      children: [
                        s.jsx(Kx, {
                          className: "wb-url-icon",
                          size: 16,
                          "aria-hidden": !0,
                        }),
                        s.jsx("input", {
                          className:
                            "ui-input ui-input-lg w-full " +
                            (Ue ? "cursor-not-allowed opacity-60" : ""),
                          placeholder: Ue
                            ? e(
                                "任务进行中，请等待任务结束后再粘贴新链接",
                                "Task in progress. Wait for it to finish before pasting a new link.",
                              )
                            : e(y.placeholder),
                          value: re,
                          readOnly: Ue,
                          "aria-label": e("链接任务", "Link task"),
                          "aria-disabled": Ue,
                          onChange: (S) => {
                            Ue || sn(S.target.value);
                          },
                          onKeyDown: (S) => {
                            S.key !== "Enter" ||
                              Ue ||
                              (wr === "submit"
                                ? po()
                                : wr === "resolve" && xr());
                          },
                        }),
                      ],
                    }),
                    xp &&
                      s.jsx(ke, {
                        variant: "primary",
                        accent: "cyan",
                        size: "lg",
                        onClick:
                          wr === "submit"
                            ? po
                            : wr === "resolve"
                              ? () => void xr()
                              : void 0,
                        disabled: vp,
                        "aria-label": yr
                          ? e("需要启用内测", "Beta required")
                          : void 0,
                        leading: kp,
                        children: wp,
                      }),
                  ],
                }),
                s.jsxs("div", {
                  className: "wb-under",
                  children: [
                    U
                      ? s.jsx(Z2, {})
                      : !Ue &&
                        re.trim() === "" &&
                        x.length > 0 &&
                        s.jsxs("div", {
                          className: "wb-examples",
                          children: [
                            s.jsx("span", {
                              className: "text-muted",
                              children: e("试试示例：", "Try an example:"),
                            }),
                            x.map((S) => {
                              const W =
                                F_[S.kind] === "magenta"
                                  ? "border-pink-m text-pink-d hover:border-pink-d hover:bg-pink-s"
                                  : "border-p-m text-p-d hover:border-p-d hover:bg-p-s";
                              return s.jsx(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => sn(S.url),
                                  title: S.url,
                                  className:
                                    "rounded-full border px-3 py-1 transition-colors " +
                                    W,
                                  children: e(S.label),
                                },
                                S.url,
                              );
                            }),
                          ],
                        }),
                    s.jsx("div", {
                      className: "wb-under-end",
                      children: s.jsx(z1, {
                        platform: m === "tiktok" ? "tiktok" : "douyin",
                        value: Ce,
                        onChange: Nt,
                        disabled: Ue || n,
                      }),
                    }),
                  ],
                }),
                nt &&
                  s.jsxs("div", {
                    className: "flex flex-wrap items-center gap-3",
                    children: [
                      s.jsxs("label", {
                        className: "flex items-center gap-2 text-xs",
                        children: [
                          e("增量处理", "Incremental"),
                          s.jsxs("select", {
                            className: "ui-input ui-input-sm",
                            "aria-label": e(
                              "TikTok 增量处理",
                              "TikTok incremental mode",
                            ),
                            value: Pt === void 0 ? "" : String(Pt),
                            disabled: Ue,
                            onChange: (S) =>
                              Os(
                                S.target.value === ""
                                  ? void 0
                                  : S.target.value === "true",
                              ),
                            children: [
                              s.jsx("option", {
                                value: "",
                                children: e("跟随全局"),
                              }),
                              s.jsx("option", {
                                value: "true",
                                children: e("增量处理", "Incremental"),
                              }),
                              s.jsx("option", {
                                value: "false",
                                children: e("强制重新处理", "Process again"),
                              }),
                            ],
                          }),
                        ],
                      }),
                      Ye === "batch" &&
                        s.jsx(Id, {
                          values: [Re],
                          onChange: so,
                          disabled: Ue,
                          inherit: !0,
                        }),
                      Ye === "batch" &&
                        s.jsxs("label", {
                          className: "flex items-center gap-2 text-xs",
                          children: [
                            e("数量上限", "Item limit"),
                            s.jsx("input", {
                              "aria-label": e(
                                "TikTok 数量上限",
                                "TikTok item limit",
                              ),
                              "aria-invalid": rn,
                              type: "number",
                              min: "0",
                              max: "10000",
                              className: "ui-input ui-input-sm w-24",
                              value: Re,
                              disabled: Ue,
                              placeholder: e("跟随全局"),
                              onChange: (S) => so(S.target.value),
                            }),
                          ],
                        }),
                    ],
                  }),
                nt &&
                  rn &&
                  s.jsx("p", {
                    className: "text-xs text-bad",
                    children: e(
                      "数量上限请输入 0 到 10000 的整数，0 表示全部。",
                      "Enter an integer from 0 to 10000; 0 means all.",
                    ),
                  }),
                je &&
                  s.jsx("p", {
                    className: "text-xs text-bad",
                    children: e(
                      "请至少保留一种保存内容。",
                      "Keep at least one content type enabled.",
                    ),
                  }),
                fo &&
                  s.jsxs("div", {
                    className:
                      "flex flex-wrap items-center gap-2 text-xs text-muted",
                    children: [
                      s.jsx("span", {
                        className: `inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full ${O_[fo.dot]}`,
                        "aria-hidden": !0,
                      }),
                      s.jsx("span", { children: fo.copy }),
                      fo.showUrl &&
                        B &&
                        s.jsx("code", {
                          className: "break-all font-mono text-2xs text-fg2",
                          children: B,
                        }),
                    ],
                  }),
                Z !== null &&
                  Z !== m &&
                  s.jsxs("div", {
                    className:
                      "flex flex-wrap items-center gap-2 text-xs text-warn",
                    "data-testid": "platform-mismatch-nudge",
                    children: [
                      s.jsx("span", {
                        children: e(
                          `检测到 ${we[Z]} 链接，当前为 ${we[m]} 门户`,
                          `Detected a ${e(we[Z])} link, but you are in the ${e(we[m])} workbench`,
                        ),
                      }),
                      s.jsx("button", {
                        type: "button",
                        className:
                          "app-no-drag rounded-md border border-warn px-2 py-0.5 text-warn transition-colors hover:bg-warn-bg",
                        onClick: jp,
                        "data-testid": "platform-mismatch-switch",
                        children: e(
                          `切换到 ${we[Z]} 并${Ks}`,
                          `Switch to ${e(we[Z])} and ${U_[Ks] ?? Ks}`,
                        ),
                      }),
                    ],
                  }),
                Al && s.jsx(Ik, { preview: Al }),
                m === "douyin" &&
                  uo >= 2 &&
                  s.jsxs("div", {
                    className:
                      "flex flex-wrap items-center gap-3 text-xs text-warn",
                    "data-testid": "home-multi-link-hint",
                    children: [
                      s.jsx("span", {
                        children: e(
                          `检测到 ${uo} 条链接`,
                          `Detected ${uo} links`,
                        ),
                      }),
                      s.jsx(ke, {
                        variant: "ghost",
                        accent: "amber",
                        size: "sm",
                        disabled: je,
                        onClick: () => {
                          Xs(re) &&
                            (Object.values(Ce).some((S) => S !== void 0) &&
                              ie.getState().parseText(Ce),
                            O("/batch-download"));
                        },
                        children: e(
                          "转到多链接队列 →",
                          "Go to Multi-link Queue →",
                        ),
                      }),
                    ],
                  }),
                Ll.filled &&
                  s.jsxs("div", {
                    className: "flex items-center gap-3 text-xs text-muted",
                    children: [
                      s.jsx("span", {
                        children: e(
                          "已自动填入剪贴板链接",
                          "Clipboard link filled in automatically",
                        ),
                      }),
                      s.jsx("button", {
                        type: "button",
                        className: "underline hover:text-fg2",
                        onClick: Ll.dismissAndClear,
                        children: e("清除", "Clear"),
                      }),
                    ],
                  }),
              ],
            }),
          }),
        ],
      }),
      m === "douyin" && !_e && s.jsx(B_, {}),
      yr && s.jsx(XS, { reason: "batch" }),
      Hs &&
        s.jsxs("div", {
          ref: Vs,
          className: "space-y-4",
          children: [
            Ee === "user" &&
              Ws &&
              s.jsx(W_, { onNavigate: () => O("/my-content/collects") }),
            s.jsx(X_, {
              selected: C,
              onToggle: mp,
              onSelectAll: pp,
              limits: j,
              setLimits: M,
              startTime: Y,
              endTime: V,
              setStartTime: $,
              setEndTime: P,
              increment: z,
              setIncrement: J,
              mediaTypes: te,
              setMediaTypes: I,
              onSubmit: ln ? () => void Il() : po,
              submitEnabled: ln ? !go && !mr && B !== null : Sp,
              submitting: ln ? mr : n,
              submitLabel: ln ? "扫描合集" : void 0,
              availableModes: br,
            }),
            ln &&
              s.jsx(H_, {
                scan: At,
                selectedIds: on,
                scanning: mr,
                error: lp,
                downloading: n,
                contentDisabled: je,
                onScan: () => void Il(),
                onToggle: gp,
                onSelectAll: yp,
                onDownload: bp,
              }),
          ],
        }),
      Pl &&
        s.jsx("div", {
          ref: Vs,
          children: s.jsx(q_, {
            limit: j.mix,
            setLimit: (S) => M({ ...j, mix: S }),
            onSubmit: po,
            submitEnabled: _p,
            submitting: n,
          }),
        }),
      Tp &&
        Rn !== null &&
        s.jsx("div", {
          id: `job-progress-${Rn}`,
          children: s.jsx(
            yh,
            {
              jobId: Rn,
              platform: m,
              originalBody: Rt ?? void 0,
              persistedEvents: _.getState().homeJobEvents,
              onEventsChange: He,
              onTerminal: () => {
                (Be(null), Te(null));
              },
              onJobReplace: (S) => {
                (lo(S),
                  Be(S),
                  Et(),
                  Te({
                    jobId: S,
                    url: (Rt == null ? void 0 : Rt.url) ?? "",
                    source: "home",
                    platform: m,
                  }));
              },
              onReset: () => {
                (lo(null), Us(null), Be(null), Te(null), Et());
              },
            },
            Rn,
          ),
        }),
      s.jsx(KS, {}),
    ],
  });
}
function B_() {
  const e = F();
  return s.jsx(Xr, {
    actions: s.jsx("button", {
      type: "button",
      className: "ui-button ui-button-secondary ui-button-sm",
      onClick: () => void window.api.openLoginWindow(),
      children: e("登录抖音"),
    }),
    children: e(
      "公开的单个作品可直接提交，账号内容需先登录抖音。",
      "Public single posts can be submitted directly. Sign in to Douyin for account content.",
    ),
  });
}
function W_({ onNavigate: e }) {
  const t = F();
  return s.jsx(Ut, {
    accent: "cyan",
    compact: !0,
    children: s.jsxs("div", {
      className:
        "flex flex-wrap items-center justify-between gap-3 text-sm text-fg2",
      children: [
        s.jsx("span", {
          children: t(
            "这是你自己的主页 · 收藏 / 喜欢 已迁至「收藏与喜欢」",
            'This is your own profile · Saved and Likes have moved to "Saved & Liked"',
          ),
        }),
        s.jsx("button", {
          type: "button",
          onClick: e,
          className:
            "rounded-md border border-p-d px-3 py-1 text-xs text-p-d transition-colors hover:bg-p-s",
          children: t("前往「收藏与喜欢」", 'Go to "Saved & Liked"'),
        }),
      ],
    }),
  });
}
function H_(e) {
  var a;
  const t = F(),
    n = e.selectedIds.size,
    r = ((a = e.scan) == null ? void 0 : a.mixes.length) ?? 0,
    o = e.scan !== null;
  return s.jsx("div", {
    "data-testid": "user-mix-scan-panel",
    children: s.jsxs(Ut, {
      accent: "violet",
      title: t("作者合集", "Creator collections"),
      children: [
        s.jsxs("div", {
          className: "flex flex-wrap items-start justify-between gap-3",
          children: [
            s.jsx("p", {
              className: "max-w-2xl text-sm leading-relaxed text-fg2",
              children: t(
                "先扫描该作者公开合集，扫描不会提交任务。扫描后默认全选，你可以取消不需要的合集。",
                "Scan the creator's public collections first. Scanning does not submit a task. All are selected by default; deselect any you do not need.",
              ),
            }),
            s.jsx(ke, {
              variant: "ghost",
              accent: "violet",
              size: "sm",
              onClick: e.onScan,
              disabled: e.scanning,
              "data-testid": "user-mix-scan-button",
              children: e.scanning
                ? t("扫描中…", "Scanning…")
                : o
                  ? t("重新扫描", "Scan again")
                  : t("扫描合集", "Scan collections"),
            }),
          ],
        }),
        e.error &&
          s.jsx("p", {
            className: "mt-3 text-sm text-bad",
            children: t(
              e.error,
              "Scan failed. Retry or sign in to Douyin again.",
            ),
          }),
        o &&
          s.jsxs("div", {
            className: "mt-5 space-y-4",
            children: [
              s.jsx(Y_, {
                mixCount: r,
                selectedCount: n,
                truncated: e.scan.truncated,
                onSelectAll: e.onSelectAll,
              }),
              r === 0
                ? s.jsx("p", {
                    className:
                      "rounded-lg border border-transparent bg-card2 p-4 text-sm text-muted",
                    children: t(
                      "未发现该作者的公开合集",
                      "No public collections found for this creator",
                    ),
                  })
                : s.jsx("div", {
                    className: "grid grid-cols-1 gap-3 md:grid-cols-2",
                    children: e.scan.mixes.map((i) =>
                      s.jsx(
                        V_,
                        {
                          mix: i,
                          selected: e.selectedIds.has(i.mix_id),
                          onToggle: e.onToggle,
                        },
                        i.mix_id,
                      ),
                    ),
                  }),
              s.jsx("div", {
                className: "flex justify-end pt-1",
                children: s.jsx(ke, {
                  variant: "primary",
                  accent: "violet",
                  size: "md",
                  leading: s.jsx(ir, { size: 16, strokeWidth: 1.5 }),
                  onClick: e.onDownload,
                  disabled: n === 0 || e.downloading || e.contentDisabled,
                  "data-testid": "user-mix-download-selected",
                  children: e.downloading
                    ? t("提交中…", "Submitting…")
                    : t(
                        `提交已选 ${n} 个合集任务`,
                        `Submit ${n} selected collection ${Tt(n, "task")}`,
                      ),
                }),
              }),
            ],
          }),
      ],
    }),
  });
}
function Y_({ mixCount: e, selectedCount: t, truncated: n, onSelectAll: r }) {
  const o = F();
  return s.jsxs("div", {
    className: "flex flex-wrap items-center justify-between gap-3 text-sm",
    children: [
      s.jsxs("span", {
        className: "text-muted",
        children: [
          o(
            `已发现 ${e} 个合集 · 已选 ${t} 个`,
            `${e} ${Tt(e, "collection")} found · ${t} selected`,
          ),
          n ? o(" · 仅显示前 200 个", " · Showing first 200") : "",
        ],
      }),
      s.jsxs("div", {
        className: "flex gap-2",
        children: [
          s.jsx("button", {
            type: "button",
            onClick: () => r(!0),
            disabled: e === 0 || t === e,
            className:
              "rounded-md border border-line px-3 py-1 text-xs text-fg2 transition-colors hover:border-lilac-d hover:text-lilac-d disabled:cursor-not-allowed disabled:opacity-40",
            children: o("全选", "Select all"),
          }),
          s.jsx("button", {
            type: "button",
            onClick: () => r(!1),
            disabled: t === 0,
            className:
              "rounded-md border border-line px-3 py-1 text-xs text-fg2 transition-colors hover:border-lilac-d hover:text-lilac-d disabled:cursor-not-allowed disabled:opacity-40",
            children: o("清空", "Clear"),
          }),
        ],
      }),
    ],
  });
}
function V_({ mix: e, selected: t, onToggle: n }) {
  const r = F(),
    o = e.title || e.mix_id;
  return s.jsxs("button", {
    type: "button",
    role: "checkbox",
    "aria-checked": t,
    "aria-label": r(
      `${t ? "取消选择" : "选择"} ${o}`,
      `${t ? "Deselect" : "Select"} ${o}`,
    ),
    onClick: () => n(e.mix_id),
    className:
      "rounded-xl border p-4 text-left transition-colors " +
      (t
        ? "border-lilac-d bg-lilac-s text-fg "
        : "border-line bg-card2 text-fg2 hover:border-lilac-d hover:text-fg"),
    children: [
      s.jsx("span", {
        className: "block text-base font-semibold",
        children: o,
      }),
      s.jsxs("span", {
        className: "mt-1 block text-xs text-muted",
        children: [
          r(
            `共 ${e.item_count} 项`,
            `${e.item_count} ${Tt(e.item_count, "item")}`,
          ),
          e.owner_nickname ? ` · ${e.owner_nickname}` : "",
        ],
      }),
    ],
  });
}
function q_(e) {
  const t = F();
  return s.jsxs("div", {
    className: "space-y-4",
    children: [
      s.jsxs(Ut, {
        accent: "magenta",
        title: t("合集任务", "Collection task"),
        children: [
          s.jsx("p", {
            className: "text-sm leading-relaxed text-fg2",
            children: t(
              "将处理该合集的全部作品。",
              "All posts in this collection will be processed.",
            ),
          }),
          s.jsxs("label", {
            className: "mt-4 block text-sm",
            children: [
              s.jsx("span", {
                className: "mb-1 block text-muted",
                children: t("数量上限（可选）", "Item limit (optional)"),
              }),
              s.jsx("input", {
                type: "number",
                min: 1,
                max: 1e4,
                className: "ui-input w-full md:w-56",
                placeholder: t("留空 = 全部", "Leave blank for all"),
                value: e.limit,
                onChange: (n) => e.setLimit(n.target.value),
              }),
            ],
          }),
        ],
      }),
      s.jsx("div", {
        className: "flex justify-end pt-2",
        children: s.jsx(ke, {
          variant: "primary",
          accent: "magenta",
          size: "lg",
          leading: s.jsx(Wd, { size: 16, strokeWidth: 1.5 }),
          onClick: e.onSubmit,
          disabled: !e.submitEnabled,
          children: e.submitting
            ? t("提交中…", "Submitting…")
            : t("提交合集任务", "Submit collection task"),
        }),
      }),
    ],
  });
}
function X_(e) {
  const t = F();
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx(X1, {
        selected: e.selected,
        onToggle: e.onToggle,
        onSelectAll: e.onSelectAll,
        limits: e.limits,
        setLimits: e.setLimits,
        startTime: e.startTime,
        endTime: e.endTime,
        setStartTime: e.setStartTime,
        setEndTime: e.setEndTime,
        increment: e.increment,
        setIncrement: e.setIncrement,
        mediaTypes: e.mediaTypes,
        setMediaTypes: e.setMediaTypes,
        availableModes: e.availableModes,
      }),
      s.jsx("div", {
        className: "flex justify-end pt-2",
        children: s.jsx(ke, {
          variant: "primary",
          accent: "magenta",
          size: "lg",
          leading: s.jsx(Wd, { size: 16, strokeWidth: 1.5 }),
          onClick: e.onSubmit,
          disabled: !e.submitEnabled,
          children: e.submitting
            ? t("提交中…", "Submitting…")
            : t(
                e.submitLabel ?? "提交批量任务",
                e.submitLabel ? void 0 : "Submit batch task",
              ),
        }),
      }),
    ],
  });
}
const G_ = /^[0-9a-f]{32}$/,
  J_ = "https://my.telegram.org/apps";
function K_(e, t, n) {
  return !e || !t
    ? n.errPair
    : !/^\d+$/.test(e) || Number(e) <= 0
      ? n.errNumeric
      : G_.test(t)
        ? null
        : n.errHash;
}
function Q_(e, t) {
  const [n, r] = d.useState(""),
    [o, a] = d.useState(""),
    [i, l] = d.useState(!1),
    [c, u] = d.useState(!1),
    [f, h] = d.useState(null);
  d.useEffect(() => {
    let g = !0;
    return (
      A.getSettings()
        .then((b) => {
          var p, y;
          g &&
            (r(((p = b.telegram) == null ? void 0 : p.api_id) ?? ""),
            l(!!((y = b.telegram) != null && y.configured)));
        })
        .catch(() => {}),
      () => {
        g = !1;
      }
    );
  }, []);
  async function m() {
    const g = n.trim(),
      b = o.trim().toLowerCase(),
      p = K_(g, b, e);
    if (p) {
      h(p);
      return;
    }
    (h(null), u(!0));
    try {
      (await A.patchSettings({ telegram: { api_id: g, api_hash: b } }),
        l(!0),
        a(""),
        D.success(e.savedHint),
        t == null || t());
    } catch (y) {
      D.errorFrom(y);
    } finally {
      u(!1);
    }
  }
  return {
    apiId: n,
    setApiId: r,
    apiHash: o,
    setApiHash: a,
    configured: i,
    busy: c,
    error: f,
    save: m,
  };
}
const Z_ = {
  "zh-CN": {
    title: "Telegram 应用凭据",
    intro:
      "Telegram 走官方 MTProto 协议，需要一副你自己的应用凭据。每位用户各自申请，互不影响。",
    steps: [
      "打开 my.telegram.org，用你的 Telegram 手机号登录（验证码会发到 Telegram 客户端里，不是短信）。",
      "进入 API development tools，填写任意应用名称与简称并创建。",
      "把页面上的 api_id 和 api_hash 复制到下面两个输入框。",
    ],
    open: "打开 my.telegram.org",
    apiId: "api_id",
    apiHash: "api_hash",
    apiIdHint: "一串数字，例如 2040",
    apiHashHint: "32 位十六进制字符",
    save: "保存并启用",
    saving: "保存中…",
    configured: "已配置",
    missing: "未配置",
    savedHint: "已保存。api_hash 只保存在本机配置里，界面不会回显。",
    hashPlaceholder: "已保存，留空表示不修改",
    errNumeric: "api_id 必须是数字",
    errHash: "api_hash 必须是 32 位十六进制字符",
    errPair: "两项都要填写",
    privacy: "凭据只写入本机配置文件，不会上传到 视频下载工具 服务器。",
  },
  "en-US": {
    title: "Telegram app credentials",
    intro:
      "Telegram uses the official MTProto protocol, which needs your own app credentials. Each user registers their own pair.",
    steps: [
      "Open my.telegram.org and sign in with your Telegram phone number (the code arrives in the Telegram app, not by SMS).",
      "Go to API development tools, fill in any app title and short name, then create it.",
      "Copy the api_id and api_hash shown on that page into the two fields below.",
    ],
    open: "Open my.telegram.org",
    apiId: "api_id",
    apiHash: "api_hash",
    apiIdHint: "A number, for example 2040",
    apiHashHint: "32 hexadecimal characters",
    save: "Save and enable",
    saving: "Saving…",
    configured: "Configured",
    missing: "Not configured",
    savedHint:
      "Saved. The api_hash stays in the local config and is never echoed back.",
    hashPlaceholder: "Saved — leave blank to keep it",
    errNumeric: "api_id must be numeric",
    errHash: "api_hash must be 32 hexadecimal characters",
    errPair: "Both fields are required",
    privacy:
      "Credentials are written to the local config file only, never uploaded to 视频下载工具 servers.",
  },
};
function eT({ steps: e, open: t }) {
  return s.jsxs("ol", {
    className: "space-y-2 text-sm text-muted",
    children: [
      e.map((n, r) =>
        s.jsxs(
          "li",
          {
            className: "flex gap-2",
            children: [
              s.jsx("span", {
                className:
                  "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-p-s text-xs text-p-d",
                children: r + 1,
              }),
              s.jsx("span", { children: n }),
            ],
          },
          n,
        ),
      ),
      s.jsx("li", {
        children: s.jsx(ke, {
          variant: "ghost",
          size: "sm",
          leading: s.jsx($d, { size: 14 }),
          onClick: () => void window.api.openExternal(J_),
          children: t,
        }),
      }),
    ],
  });
}
function tT({ onSaved: e }) {
  const t = _((h) => h.uiLanguage),
    n = Z_[t],
    {
      apiId: r,
      setApiId: o,
      apiHash: a,
      setApiHash: i,
      configured: l,
      busy: c,
      error: u,
      save: f,
    } = Q_(n, e);
  return s.jsxs("div", {
    className: "space-y-4 rounded-xl border border-line2 bg-card p-4",
    children: [
      s.jsxs("div", {
        className: "flex items-center gap-2",
        children: [
          s.jsx(Di, { className: "text-p-d", size: 18 }),
          s.jsx("h3", {
            className: "text-sm font-bold text-fg",
            children: n.title,
          }),
          s.jsx("span", {
            className: `ml-auto rounded-full px-2 py-0.5 text-xs ${l ? "bg-p-s text-p-d" : "bg-warn-bg text-warn"}`,
            children: l ? n.configured : n.missing,
          }),
        ],
      }),
      s.jsx("p", { className: "text-sm text-muted", children: n.intro }),
      s.jsx(eT, { steps: n.steps, open: n.open }),
      s.jsxs("div", {
        className: "grid gap-3 sm:grid-cols-2",
        children: [
          s.jsxs("label", {
            className: "text-xs text-muted",
            children: [
              n.apiId,
              s.jsx("input", {
                "aria-label": n.apiId,
                value: r,
                inputMode: "numeric",
                placeholder: n.apiIdHint,
                onChange: (h) => o(h.target.value),
                className: "ui-input mt-1 w-full font-mono",
              }),
            ],
          }),
          s.jsxs("label", {
            className: "text-xs text-muted",
            children: [
              n.apiHash,
              s.jsx("input", {
                "aria-label": n.apiHash,
                value: a,
                type: "password",
                autoComplete: "off",
                spellCheck: !1,
                placeholder: l ? n.hashPlaceholder : n.apiHashHint,
                onChange: (h) => i(h.target.value),
                className: "ui-input mt-1 w-full font-mono",
              }),
            ],
          }),
        ],
      }),
      u && s.jsx("p", { className: "text-xs text-warn", children: u }),
      s.jsxs("div", {
        className: "flex flex-wrap items-center gap-3",
        children: [
          s.jsx(ke, {
            variant: "primary",
            accent: "cyan",
            disabled: c,
            onClick: () => void f(),
            children: c ? n.saving : n.save,
          }),
          s.jsx("span", {
            className: "text-xs text-muted",
            children: n.privacy,
          }),
        ],
      }),
    ],
  });
}
const hl = "douzy.tasksCenter.capabilities.v1",
  er = {
    jobs_query_v2: !1,
    failure_counts: !1,
    job_delete: !1,
    summary_v2: !1,
    telegram: {
      available: !1,
      tdlib_version: null,
      auth_supported: !1,
      reason: "capability_unavailable",
    },
    x: {
      available: !1,
      version: null,
      dependency_identity: null,
      auth_supported: !1,
      reason: "capability_unavailable",
    },
  };
function tm(e) {
  if (!e || typeof e != "object") return er.telegram;
  const t = e;
  return {
    available: t.available === !0,
    tdlib_version: typeof t.tdlib_version == "string" ? t.tdlib_version : null,
    auth_supported: t.auth_supported === !0,
    reason: typeof t.reason == "string" ? t.reason : null,
  };
}
function nm(e) {
  if (!e || typeof e != "object") return er.x;
  const t = e;
  return {
    available: t.available === !0,
    version: typeof t.version == "string" ? t.version : null,
    dependency_identity:
      typeof t.dependency_identity == "string" ? t.dependency_identity : null,
    auth_supported: t.auth_supported === !0,
    reason: typeof t.reason == "string" ? t.reason : null,
  };
}
function ml() {
  try {
    const e = sessionStorage.getItem(hl);
    if (!e) return null;
    const t = JSON.parse(e);
    return typeof t != "object" ||
      t === null ||
      !t.telegram ||
      typeof t.telegram != "object" ||
      !t.x ||
      typeof t.x != "object"
      ? null
      : {
          jobs_query_v2: !!t.jobs_query_v2,
          failure_counts: !!t.failure_counts,
          job_delete: !!t.job_delete,
          summary_v2: !!t.summary_v2,
          telegram: tm(t.telegram),
          x: nm(t.x),
        };
  } catch {
    return null;
  }
}
function nT(e) {
  try {
    sessionStorage.setItem(hl, JSON.stringify(e));
  } catch {}
}
function rm() {
  try {
    sessionStorage.removeItem(hl);
  } catch {}
}
async function rT() {
  try {
    const e = await A.capabilities();
    return {
      jobs_query_v2: !!e.jobs_query_v2,
      failure_counts: !!e.failure_counts,
      job_delete: !!e.job_delete,
      summary_v2: !!e.summary_v2,
      telegram: tm(e.telegram),
      x: nm(e.x),
    };
  } catch {
    return null;
  }
}
const Wn = new Set();
let Ft = null,
  jo;
function pl() {
  if (Ft) return Ft;
  const e = { capabilities: ml() ?? er, loading: !0 },
    t = rT().then((n) => {
      if (Ft !== t) return;
      ((Ft = null), n ? nT(n) : rm());
      const r = { capabilities: n ?? er, loading: !1 };
      Wn.forEach((o) => o(r));
    });
  return ((Ft = t), Wn.forEach((n) => n(e)), t);
}
function du() {
  ((Ft = null), rm(), pl());
}
function oT(e) {
  var n, r, o, a, i;
  if ((Wn.add(e), Wn.size === 1)) {
    const l =
        (o =
          (r = (n = window.api) == null ? void 0 : n.runtime) == null
            ? void 0
            : r.onProUnavailable) == null
          ? void 0
          : o.call(r, du),
      c =
        (i = (a = window.api) == null ? void 0 : a.onSidecarChanged) == null
          ? void 0
          : i.call(a, du);
    jo = () => {
      (l == null || l(), c == null || c());
    };
  }
  const t = ml();
  return (
    e({ capabilities: t ?? er, loading: Ft !== null }),
    t || pl(),
    () => {
      (Wn.delete(e), Wn.size || jo == null || jo());
    }
  );
}
function gl() {
  const [e, t] = d.useState(() => ({
    capabilities: ml() ?? er,
    loading: Ft !== null,
  }));
  return (d.useEffect(() => oT(t), []), { ...e, reprobe: pl });
}
const sT = (e) => e;
function aT() {
  return Qt(_.getState().uiLanguage);
}
const om = [
    "无法读取 Telegram 密钥。请完全退出并重新打开 视频下载工具。如果系统询问，请允许访问密钥。",
    "视频下载工具 could not read the Telegram key. Quit and reopen 视频下载工具, then allow access if prompted.",
  ],
  iT = {
    auth_required: "Telegram 尚未登录，请先在本页完成登录",
    auth_expired: "Telegram 会话已失效，请重新登录 Telegram",
    source_inaccessible:
      "无法访问该频道 / 群组，请确认当前账号已加入且链接有效",
    content_protected: "该来源开启了内容保护，Telegram 不允许下载其中的媒体",
    paid_media_locked: "该媒体需先用 Stars 解锁，解锁后重新解析即可下载",
    message_deleted: "该消息已被删除，刷新来源后目录会同步移除",
    sync_conflict: "该来源正在同步，请等待本次同步结束后再试",
    source_has_resumable_batches:
      "该来源还有可继续的下载批次，请先在任务中心丢弃后再删除",
    selection_stale: "目录已更新，请重新选择后再提交",
    invalid_cursor: "目录已更新，请重新加载本页",
    selection_too_large: "一次选择的条目过多，请分批下载",
    account_mismatch: "该批次属于另一个 Telegram 账号",
    resume_unavailable: "该批次已无法继续，请重新发起下载",
    tdlib_unavailable: "Telegram 组件暂时不可用，请稍后再试",
    file_reference_expired: "媒体地址已过期，请刷新来源后重试",
    disk_full: "磁盘空间不足，请清理后重试",
    sync_lost: "同步任务已中断，请重新点击「刷新」重试",
  },
  lT = {
    unsafe_path: "保存路径不安全，已拒绝写入该文件",
    internal_error: "下载该媒体时出错，可在 设置 · 诊断 查看日志",
    invalid_request: "Telegram 拒绝了该媒体的下载请求，请刷新来源后重试",
    license_required: "该功能需要先启用 视频下载工具",
  },
  cT = "Telegram 媒体下载失败（详见后台日志）",
  uT = "flood_wait";
function dT(e, t) {
  return e === null
    ? t(
        "Telegram 限流中，请稍后再试",
        "Telegram is rate-limited. Try again later.",
      )
    : t(
        `Telegram 限流中，请约 ${e} 秒后再试`,
        `Telegram is rate-limited. Try again in about ${e} ${Tt(e, "second")}.`,
      );
}
function fT(e, t, n = aT()) {
  if (e === "runtime_key_unavailable") return n(...om);
  if (e === uT) return dT(t, n);
  const r = e ? iT[e] : void 0;
  return r === void 0 ? void 0 : n(r);
}
function pA(e, t = sT) {
  if (!e) return;
  const n = lT[e.code];
  return n !== void 0 ? t(n) : (fT(e.code, null, t) ?? t(cT));
}
const hT = {
    version: "1.32.22",
    sourceUrl: "https://codeberg.org/mikf/gallery-dl/archive/v1.32.22.tar.gz",
    sourceSha256:
      "887dea2301ae1df3e730bcf54730fdecc754f0892f36516198bd8c0d60312bfd",
    license: "GPL-2.0-only",
    dependencyIdentity:
      "2423149acb79456b5ef3007349ff44ba7059eda9b7d8c8dbd5e42149424caf58",
  },
  mT = "X_ACCESS_REQUIRED:",
  pT = {
    schemaVersion: 1,
    handle: "",
    auth: null,
    mediaFilter: "all",
    increment: !0,
  };
function sm(e) {
  return {
    loadState: e ? "error" : "ready",
    panel: { status: "closed" },
    runtime: hT,
    ...(e ? { error: e } : {}),
  };
}
const gT = {
  handleDraft: null,
  browserDraft: null,
  settingsDraft: {},
  settingsSaveState: { pending: 0, saving: !1, error: null },
  snapshot: sm(),
  settings: pT,
  busy: !1,
  loaded: !1,
  authStatus: "checking",
  error: null,
};
let $n = null,
  yi = !1;
function As(e) {
  return e instanceof Error ? e.message : String(e);
}
async function am(e) {
  if (!e.auth) return "unconfigured";
  try {
    return (await A.xValidateAuth(e.auth)).valid ? "connected" : "expired";
  } catch (t) {
    return (t == null ? void 0 : t.status) === 401 ? "expired" : "failed";
  }
}
async function yT() {
  if (!window.api.x) throw new Error("X bridge is unavailable");
  const [e, t] = await Promise.all([
    window.api.x.getSnapshot(),
    window.api.x.getSettings(),
  ]);
  return { snapshot: e, settings: t };
}
function bT(e) {
  return (e == null ? void 0 : e.status) === 401 ? "expired" : "failed";
}
async function xT(e) {
  try {
    return (await A.xValidateAuth({ kind: "browser", value: e })).valid;
  } catch {
    return !1;
  }
}
async function vT(e) {
  var r, o, a;
  const t =
      ((r = e.auth) == null ? void 0 : r.kind) === "browser"
        ? e.auth.value
        : "",
    n =
      (await ((a = (o = window.api.x).listBrowserCandidates) == null
        ? void 0
        : a.call(o))) ?? [];
  return [...new Set([t, ...n.map((i) => i.descriptor)].filter(Boolean))];
}
function wT(e, t) {
  return async (n = !1) => {
    var o, a;
    const r = t();
    if (
      !(
        r.authStatus === "connected" ||
        ((o = r.settings.auth) == null ? void 0 : o.kind) === "file"
      ) &&
      !(!n && yi)
    ) {
      ((yi = !0), e({ authStatus: "checking", error: null }));
      try {
        for (const i of await vT(r.settings)) {
          if (!(await xT(i))) continue;
          if (
            ((a = r.settings.auth) == null ? void 0 : a.kind) === "browser" &&
            r.settings.auth.value === i
          ) {
            e({ authStatus: "connected" });
            return;
          }
          const l = await window.api.x.updateSettings({
            auth: { kind: "browser", value: i },
          });
          e({ settings: l, authStatus: "connected" });
          return;
        }
        e({ authStatus: r.settings.auth ? "failed" : "unconfigured" });
      } catch (i) {
        e({ authStatus: bT(i), error: As(i) });
      }
    }
  };
}
async function im(e) {
  try {
    const t = await yT();
    (e({ ...t, loaded: !0, authStatus: "checking", error: null }),
      e({ authStatus: await am(t.settings) }));
  } catch (t) {
    const n = As(t);
    e({ snapshot: sm(n), loaded: !0, authStatus: "failed", error: n });
  }
}
function kT(e) {
  return async () => {
    var n;
    (await im(e), $n == null || $n());
    const t =
      ((n = window.api.x) == null
        ? void 0
        : n.onChanged((r) => e({ snapshot: r, error: null }))) ?? (() => {});
    return (
      ($n = t),
      () => {
        $n === t && (($n = null), t());
      }
    );
  };
}
function ST(e) {
  return async (t) => {
    e({ busy: !0, error: null });
    try {
      e({ snapshot: await window.api.x.setPanelOpen(t), busy: !1 });
    } catch (n) {
      const r = As(n);
      throw (e({ busy: !1, error: r }), new Error(r));
    }
  };
}
function _T(e) {
  return async (t) => {
    e({ busy: !0, error: null });
    try {
      const n = await window.api.x.updateSettings(t);
      return (
        t.auth === null && (yi = !0),
        e({ settings: n, busy: !1, authStatus: "checking" }),
        e({ authStatus: await am(n) }),
        n
      );
    } catch (n) {
      const r = As(n);
      throw (e({ busy: !1, error: r }), new Error(r));
    }
  };
}
const Jt = Me((e, t) => ({
  ...gT,
  initialize: kT(e),
  refresh: () => im(e),
  setPanelOpen: ST(e),
  updateSettings: _T(e),
  discoverAuth: wT(e, t),
}));
function TT({ onSaved: e }) {
  const t = _((n) => n.uiLanguage) === "en-US";
  return s.jsxs("section", {
    className: "mx-auto mt-12 max-w-2xl",
    children: [
      s.jsx("h1", {
        className: "text-lg font-bold text-fg",
        children: t ? "Set up Telegram" : "启用 Telegram",
      }),
      s.jsx("p", {
        className: "mt-2 mb-4 text-sm text-muted",
        children: t
          ? "One-time setup: Telegram needs your own app credentials before the library can open."
          : "只需配置一次：Telegram 需要一副你自己的应用凭据，配置后即可打开媒体库。",
      }),
      s.jsx(tT, { onSaved: e }),
    ],
  });
}
function Br({ platform: e, hint: t }) {
  const r = _((o) => o.uiLanguage) === "en-US";
  return s.jsxs("section", {
    className:
      "mx-auto mt-12 max-w-lg rounded-2xl border border-line2 bg-card p-6",
    children: [
      s.jsx("h1", {
        className: "text-lg font-bold text-fg",
        children: r ? `${e} runtime unavailable` : `${e} 运行时不可用`,
      }),
      s.jsx("p", {
        className: "mt-2 text-sm text-muted",
        children:
          t ??
          (r
            ? `${e} stays visible, but its bundled runtime is not ready.`
            : `${e} 入口会继续显示，但本地运行时尚未就绪。`),
      }),
      s.jsx(Kt, {
        to: "/settings?section=diagnostics",
        className:
          "mt-5 inline-flex rounded-lg border border-p-m px-3 py-2 text-sm text-p-d",
        children: r ? "View runtime diagnostics" : "查看运行时诊断",
      }),
    ],
  });
}
function lm() {
  const e = _((t) => t.uiLanguage) === "en-US";
  return s.jsx("div", {
    role: "status",
    children: e
      ? "Checking the Telegram runtime…"
      : "正在检测 Telegram 运行时…",
  });
}
function bi({ platform: e }) {
  const t = _((n) => n.uiLanguage) === "en-US";
  return s.jsx("div", {
    role: "status",
    children: t ? `Checking the ${e} runtime…` : `正在检测 ${e} 运行时…`,
  });
}
function qt({ platform: e, children: t }) {
  var h;
  const n = ct((m) => m.snapshot),
    r = Jt((m) => m.snapshot),
    o = Jt((m) => m.loaded),
    a = _((m) => m.currentPlatform),
    { capabilities: i, loading: l, reprobe: c } = gl(),
    u = De(),
    f = F();
  if (e === "instagram")
    return l
      ? s.jsx(bi, { platform: "Instagram" })
      : (h = i.x) != null && h.available
        ? s.jsx(s.Fragment, { children: t })
        : s.jsx(Br, { platform: "Instagram" });
  if (e === "telegram") {
    if (l) return s.jsx(lm, {});
    const m = Zn(e, n, i);
    if (m.available) return s.jsx(s.Fragment, { children: t });
    if (m.reason === "api_credentials_missing")
      return s.jsx(TT, { onSaved: () => void c() });
    const g = m.reason === "bootstrap_key_missing" ? f(...om) : void 0;
    return s.jsx(Br, { platform: "Telegram", hint: g });
  }
  if (e === "x") {
    if (!o || l) return s.jsx(bi, { platform: "X" });
    const m = Zn(e, n, i, r);
    if (r.panel.status !== "open") {
      const g = `${u.pathname}${u.search}${u.hash}`;
      return s.jsx(be, { to: ss("x", g), replace: !0 });
    }
    return m.available
      ? s.jsx(s.Fragment, { children: t })
      : s.jsx(Br, { platform: "X" });
  }
  if (n.loadState === "loading")
    return s.jsx("div", {
      role: "status",
      "aria-live": "polite",
      className: "flex min-h-48 items-center justify-center text-sm text-muted",
      children: f("正在确认平台面板状态…"),
    });
  if (!ze(a)) return s.jsx(be, { to: "/telegram", replace: !0 });
  if (!Ge(n, e)) {
    const m = `${u.pathname}${u.search}${u.hash}`;
    return s.jsx(be, { to: ss(e, m), replace: !0 });
  }
  return s.jsx(s.Fragment, { children: t });
}
function fu({ children: e }) {
  const t = ct((u) => u.snapshot),
    n = Jt((u) => u.snapshot),
    r = Jt((u) => u.loaded),
    o = _((u) => u.currentPlatform),
    { capabilities: a, loading: i } = gl(),
    l = De(),
    c = F();
  if (o === "instagram") return s.jsx(s.Fragment, { children: e });
  if (o === "telegram")
    return i
      ? s.jsx(lm, {})
      : Zn(o, t, a).available
        ? s.jsx(s.Fragment, { children: e })
        : s.jsx(Br, { platform: "Telegram" });
  if (o === "x") {
    if (!r || i) return s.jsx(bi, { platform: "X" });
    const u = Zn("x", t, a, n);
    if (n.panel.status !== "open") {
      const f = `${l.pathname}${l.search}${l.hash}`;
      return s.jsx(be, { to: ss("x", f), replace: !0 });
    }
    return u.available
      ? s.jsx(s.Fragment, { children: e })
      : s.jsx(Br, { platform: "X" });
  }
  return t.loadState === "loading"
    ? s.jsx("div", {
        role: "status",
        "aria-live": "polite",
        className:
          "flex min-h-48 items-center justify-center text-sm text-muted",
        children: c("正在确认平台面板状态…"),
      })
    : em(t)
      ? s.jsx(s.Fragment, { children: e })
      : s.jsx(be, { to: "/plugins", replace: !0 });
}
const hu = ["lilac", Md, "作品档案", "/history"],
  mu = {
    douyin: [
      ["pink", Xd, "关注", "/following"],
      ["lemon", sx, "订阅", "/subscriptions"],
      ["aqua", Ja, "收藏与喜欢", "/my-content"],
    ],
    telegram: [
      ["sky", Bd, "已保存来源", "/telegram"],
      ["aqua", hc, "账号设置", "/settings?section=telegram-account"],
      hu,
    ],
    x: [
      [
        "lilac",
        Ja,
        "我的书签",
        "/x?prefill=https%3A%2F%2Fx.com%2Fi%2Fbookmarks",
      ],
      ["aqua", hc, "账号设置", "/settings?section=x-account"],
      ["pink", Md, "作品档案", "/history"],
    ],
    other: [
      ["aqua", Yd, "任务默认值", "/settings?sec=platform"],
      ["lemon", bv, "平台与插件", "/plugins"],
      hu,
    ],
  };
function CT(e) {
  return e === "douyin" || e === "telegram" || e === "x" ? mu[e] : mu.other;
}
function jT({ platform: e }) {
  const t = F();
  return s.jsxs("aside", {
    className: "workbench-entrypoints workbench-card",
    children: [
      s.jsx("h2", { children: t(e === "douyin" ? "账号内容" : "平台入口") }),
      s.jsx("div", {
        className: "wb-tiles",
        children: CT(e).map(([n, r, o, a]) =>
          s.jsxs(
            Kt,
            {
              to: a,
              className: `wb-tile k-${n}`,
              children: [
                s.jsx("span", {
                  className: "wb-tile-icon",
                  children: s.jsx(r, { size: 16, "aria-hidden": !0 }),
                }),
                s.jsx("b", { className: "truncate", children: t(o) }),
                s.jsx(Li, { size: 16, "aria-hidden": !0 }),
              ],
            },
            o,
          ),
        ),
      }),
    ],
  });
}
function ET(e) {
  const [t, n] = d.useState({}),
    r = JSON.stringify(e);
  return (
    d.useEffect(() => {
      var i;
      let o = !0;
      n({});
      const a = (i = window.api) == null ? void 0 : i.statMediaFiles;
      if (a)
        return (
          a(JSON.parse(r))
            .then((l) => {
              o && n(Object.fromEntries(l.map((c) => [c.path, c])));
            })
            .catch(() => {}),
          () => {
            o = !1;
          }
        );
    }, [r]),
    t
  );
}
const pu = ["pink", "aqua", "lemon", "lilac", "coral", "sky", "mint"],
  cm = 1024,
  xi = cm * 1024,
  gu = xi * 1024,
  NT = 864e5;
function um(e) {
  let t = 0;
  for (const n of e) t += n.codePointAt(0) ?? 0;
  return pu[t % pu.length];
}
function gA(e) {
  const t = e.split(/[\\/]+/).filter(Boolean);
  return t.length >= 2 ? t[t.length - 2] : "";
}
function PT(e) {
  if (!(e != null && e.exists) || e.isDirectory || e.size == null) return "—";
  const { size: t } = e;
  return t >= gu
    ? `${(t / gu).toFixed(2)} GB`
    : t >= xi
      ? `${(t / xi).toFixed(1)} MB`
      : `${Math.max(1, Math.round(t / cm))} KB`;
}
const as = (e) => String(e).padStart(2, "0"),
  yu = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
function dm(e, t = new Date()) {
  const n = new Date(e * 1e3),
    r = `${as(n.getMonth() + 1)}-${as(n.getDate())}`;
  return n.getFullYear() === t.getFullYear() ? r : `${n.getFullYear()}-${r}`;
}
function RT(e, t, n = new Date()) {
  const r = new Date(e * 1e3),
    o = `${as(r.getHours())}:${as(r.getMinutes())}`,
    a = Math.round((yu(n) - yu(r)) / NT);
  return a === 0
    ? t
      ? `Today ${o}`
      : `今天 ${o}`
    : a === 1
      ? t
        ? `Yesterday ${o}`
        : `昨天 ${o}`
      : dm(e, n);
}
const bu = {
    video: "视频",
    gallery: "图文",
    music: "音乐",
    youtube_video: "YouTube 视频",
    youtube_short: "YouTube Shorts",
    youtube_audio: "YouTube MP3",
    youtube_subtitles: "YouTube 字幕",
    photo: "图片",
    animation: "动画 / GIF",
    audio: "音频",
    voice: "语音",
    video_note: "视频消息",
    document: "文档",
    instagram_post: "Instagram Post",
    x_post: "X Post",
  },
  AT = [
    { value: "video", label: "视频" },
    { value: "gallery", label: "图文" },
    { value: "music", label: "音乐" },
  ],
  LT = [
    { value: "youtube_video", label: "YouTube 视频" },
    { value: "youtube_short", label: "YouTube Shorts" },
    { value: "youtube_audio", label: "YouTube MP3" },
    { value: "youtube_subtitles", label: "YouTube 字幕" },
  ],
  IT = [
    { value: "video", label: "视频" },
    { value: "photo", label: "图片" },
    { value: "animation", label: "动画 / GIF" },
    { value: "audio", label: "音频" },
    { value: "voice", label: "语音" },
    { value: "video_note", label: "视频消息" },
    { value: "document", label: "文档" },
  ],
  DT = [{ value: "x_post", label: "X Post" }];
function yA(e) {
  return e === "youtube"
    ? LT
    : e === "telegram"
      ? IT
      : e === "instagram"
        ? [{ value: "instagram_post", label: "Instagram Post" }]
        : e === "x"
          ? DT
          : AT;
}
function bA(e) {
  return e === "telegram"
    ? "按 Telegram 消息时间筛选，而不是任务创建时间。"
    : e === "youtube"
      ? "按 YouTube 内容发布时间筛选，而不是任务创建时间。"
      : e === "x"
        ? "按 X Post 发布时间筛选，而不是任务创建时间。"
        : "按作品在平台上的发布时间筛选，而不是任务创建时间。";
}
const MT = {
  video: at,
  youtube_video: at,
  youtube_short: at,
  video_note: at,
  animation: at,
  gallery: Xo,
  photo: Xo,
  music: Bn,
  youtube_audio: Bn,
  audio: Bn,
  voice: Bn,
  youtube_subtitles: Od,
  document: fc,
  x_post: fc,
};
function yl(e, t) {
  const n = e ?? "";
  return bu[n]
    ? t(bu[n], n === "music" ? "Sound" : void 0)
    : (e ?? t("未知类型"));
}
function bl({ item: e, iconSize: t }) {
  const n = MT[e.aweme_type ?? ""] ?? Rx,
    r = e.cover_urls ?? [];
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx(n, { size: t, strokeWidth: 1.8, "aria-hidden": !0 }),
      r.length > 0 &&
        s.jsx(bh, {
          urls: r,
          className:
            "!absolute inset-0 h-full w-full !rounded-none !bg-transparent",
          fallback: "hide",
          imgTestId: "history-row-cover",
        }),
    ],
  });
}
function xA({ item: e, t }) {
  const n = yl(e.aweme_type, t);
  return s.jsx("span", {
    className: `archive-cover k-${um(e.aweme_id)}`,
    role: "img",
    "aria-label": n,
    title: n,
    children: s.jsx(bl, { item: e, iconSize: 15 }),
  });
}
function OT({ item: e, t }) {
  const n = yl(e.aweme_type, t);
  return s.jsx("span", {
    className: `wb-work-cover k-${um(e.aweme_id)}`,
    role: "img",
    "aria-label": n,
    title: n,
    children: s.jsx(bl, { item: e, iconSize: 20 }),
  });
}
function vA({ item: e, t }) {
  const n = yl(e.aweme_type, t);
  return s.jsx("span", {
    className: "archive-card-cover",
    role: "img",
    "aria-label": n,
    title: n,
    children: s.jsx(bl, { item: e, iconSize: 26 }),
  });
}
function fm(e) {
  if (e == null || typeof e != "string") return null;
  const t = e.trim();
  return t === ""
    ? null
    : `https://www.douyin.com/user/${encodeURIComponent(t)}`;
}
function hm({ items: e }) {
  const t = F(),
    [n, r] = d.useState(!1),
    o = d.useRef(null),
    a = d.useRef(null),
    [i, l] = d.useState({ top: 0, left: 0 }),
    c = d.useCallback(() => {
      if (!o.current) return;
      const u = o.current.getBoundingClientRect();
      l({ top: u.bottom + 4, left: u.right });
    }, []);
  return (
    d.useEffect(() => {
      if (!n) return;
      c();
      function u(h) {
        var g, b;
        const m = h.target;
        ((g = o.current) != null && g.contains(m)) ||
          ((b = a.current) != null && b.contains(m)) ||
          r(!1);
      }
      function f() {
        r(!1);
      }
      return (
        document.addEventListener("click", u, !0),
        document.addEventListener("scroll", f, !0),
        () => {
          (document.removeEventListener("click", u, !0),
            document.removeEventListener("scroll", f, !0));
        }
      );
    }, [n, c]),
    s.jsxs(s.Fragment, {
      children: [
        s.jsx("button", {
          ref: o,
          type: "button",
          className: "ui-button ui-button-ghost ui-button-sm w-[26px] px-0",
          onClick: () => r((u) => !u),
          "aria-label": t("更多操作"),
          "aria-expanded": n,
          children: s.jsx(Tx, { size: 13, "aria-hidden": !0 }),
        }),
        n &&
          cs.createPortal(
            s.jsx("div", {
              ref: a,
              className: "ui-menu fixed z-[9999] min-w-[140px]",
              style: {
                top: i.top,
                left: i.left,
                transform: "translateX(-100%)",
              },
              children: e.map((u) =>
                s.jsxs(
                  d.Fragment,
                  {
                    children: [
                      u.separatorBefore &&
                        s.jsx("hr", { className: "ui-menu-sep" }),
                      s.jsxs("button", {
                        type: "button",
                        className: `ui-menu-item text-sm ${u.destructive ? "text-bad" : "text-fg2 hover:text-fg"} ${u.disabled ? "cursor-not-allowed opacity-40" : ""}`,
                        disabled: u.disabled,
                        title: u.disabled ? u.disabledReason : void 0,
                        "data-testid": u.testId,
                        onClick: () => {
                          u.disabled || (u.onSelect(), r(!1));
                        },
                        children: [
                          u.leadingIcon,
                          s.jsx("span", { children: u.label }),
                        ],
                      }),
                    ],
                  },
                  u.id,
                ),
              ),
            }),
            document.body,
          ),
      ],
    })
  );
}
const $T = new Set([
  "video",
  "gallery",
  "youtube_video",
  "youtube_short",
  "youtube_audio",
  "youtube_subtitles",
  "instagram_post",
  "x_post",
]);
function UT(e) {
  return e === "youtube_audio"
    ? "audio_mp3_with_subtitles"
    : e === "youtube_subtitles"
      ? "subtitles_only"
      : "video_with_subtitles";
}
function FT(e) {
  const t = /^yt:(.+):youtube_(?:video|short|audio|subtitles)$/.exec(e);
  return t ? t[1] : e;
}
const zT = new Set([
  "x.com",
  "www.x.com",
  "twitter.com",
  "www.twitter.com",
  "mobile.twitter.com",
]);
function mm(e) {
  const t = FT(e.aweme_id);
  return e.aweme_type === "youtube_short"
    ? `https://www.youtube.com/shorts/${t}`
    : `https://www.youtube.com/watch?v=${t}`;
}
function pm(e) {
  const t = (e.author_name || "").trim();
  if (!t) return null;
  const n = e.aweme_type === "gallery" ? "photo" : "video";
  return `https://www.tiktok.com/@${t}/${n}/${e.aweme_id}`;
}
const gm = (e) => `https://x.com/i/web/status/${e.aweme_id.replace(/^x:/, "")}`;
function BT(e) {
  if (!e) return null;
  try {
    const t = new URL(e);
    return t.protocol === "https:" &&
      zT.has(t.hostname) &&
      !t.username &&
      !t.password
      ? t.toString()
      : null;
  } catch {
    return null;
  }
}
function Ls(e) {
  var t;
  return !e.aweme_id || e.platform === "telegram"
    ? null
    : e.platform === "youtube"
      ? mm(e)
      : e.platform === "instagram"
        ? (((t = Zr(e.canonical_url ?? "")) == null ? void 0 : t.url) ?? null)
        : e.platform === "tiktok"
          ? pm(e)
          : e.platform === "x"
            ? (BT(e.canonical_url) ?? gm(e))
            : bd(e.aweme_id, e.aweme_type);
}
function WT(e) {
  if (e.platform === "youtube")
    return {
      body: {
        url: mm(e),
        scope: "single",
        youtube_options: { content_mode: UT(e.aweme_type) },
      },
    };
  if (e.platform === "tiktok") {
    const n = pm(e);
    return n
      ? { body: { url: n, scope: "single" } }
      : { error: "缺少作者信息，无法重建 TikTok 链接" };
  }
  if (e.platform === "x") {
    const n = Jt.getState().settings;
    return n.auth
      ? {
          body: {
            url: e.canonical_url || gm(e),
            scope: "single",
            x_options: {
              auth: n.auth,
              media_filter: n.mediaFilter,
              increment: n.increment,
            },
          },
        }
      : { error: "请先配置 X Cookie", settings: !0 };
  }
  const t = bd(e.aweme_id, e.aweme_type);
  return t
    ? { body: { url: t, scope: "single" } }
    : { error: "无法重建作品链接" };
}
const HT = (e) => e.stopPropagation(),
  wA = (e) => `history-row-${encodeURIComponent(e.aweme_id)}`;
function vi(e, t) {
  return e.title || t("（无标题）");
}
function YT(e, t) {
  return e.file_path
    ? `${vi(e, t)}
${e.file_path}`
    : vi(e, t);
}
function kA(e, t, n) {
  const r = n ? "en-US" : void 0,
    o = [];
  return (
    e.create_time &&
      o.push(
        `${t("发布时间", "Published")} ${new Date(e.create_time * 1e3).toLocaleDateString(r)}`,
      ),
    e.download_time &&
      o.push(
        `${t("保存时间", "Saved")} ${new Date(e.download_time * 1e3).toLocaleString(r)}`,
      ),
    o.join(`
`)
  );
}
function SA(e, t) {
  return {
    pub: e.create_time ? dm(e.create_time) : "—",
    saved: e.download_time ? RT(e.download_time, t) : "—",
  };
}
function _A({ item: e, selected: t, onToggle: n, t: r }) {
  var a;
  const o =
    e.title || ((a = e.author_name) == null ? void 0 : a.trim()) || e.aweme_id;
  return s.jsx("button", {
    type: "button",
    role: "checkbox",
    "aria-checked": t,
    "aria-label": r(`选择 ${o}`, `Select ${o}`),
    className: "ui-check",
    onClick: (i) => {
      (i.stopPropagation(), n());
    },
    children: s.jsx(bt, { size: 11, strokeWidth: 3, "aria-hidden": !0 }),
  });
}
function TA({ item: e, t, onOpen: n }) {
  var i;
  const r = _((l) => l.currentPlatform),
    o = ((i = e.author_name) == null ? void 0 : i.trim()) || "";
  return (r === "douyin" ? fm(e.author_sec_uid ?? null) : null) && o
    ? s.jsx("button", {
        type: "button",
        className: "archive-author archive-ell",
        title: t("点击跳转到该作者主页（按博主批量处理）"),
        onClick: (l) => {
          (l.stopPropagation(), n());
        },
        children: o,
      })
    : s.jsx("span", {
        className: "archive-ell",
        title: t(o ? "该记录缺少作者主页信息" : "作者信息缺失"),
        children: o || t("未知作者"),
      });
}
const wn = 14;
function VT(e, t) {
  const { item: n, actions: r } = e,
    o = {
      id: "reveal",
      label: t("在文件管理器中显示"),
      leadingIcon: s.jsx(Ix, { size: wn, "aria-hidden": !0 }),
      disabled: e.gone,
      disabledReason: t(
        "文件已不在原来的位置",
        "The file is no longer where it was saved",
      ),
      onSelect: () => void r.reveal(n),
    };
  return e.gone
    ? [o]
    : [
        o,
        {
          id: "open",
          label: t("打开文件", "Open file"),
          leadingIcon: s.jsx(zd, { size: wn, "aria-hidden": !0 }),
          onSelect: () => void r.openFile(n),
        },
      ];
}
function qT(e, t) {
  const { item: n, actions: r } = e,
    o = Ls(n) === null,
    a = t("这条记录没有原链接", "This record has no source link");
  return [
    {
      id: "copy",
      label: t("复制链接", "Copy link"),
      leadingIcon: s.jsx(to, { size: wn, "aria-hidden": !0 }),
      disabled: o,
      disabledReason: a,
      onSelect: () => void r.copyLink(n),
    },
    {
      id: "source",
      label: t("打开原页面", "Open original page"),
      leadingIcon: s.jsx($d, { size: wn, "aria-hidden": !0 }),
      disabled: o,
      disabledReason: a,
      onSelect: () => void r.openSource(n),
    },
  ];
}
function XT(e, t) {
  const { item: n, actions: r } = e,
    o = [
      ...VT(e, t),
      {
        id: "redownload",
        label: t("重新提交任务"),
        leadingIcon: s.jsx(gs, { size: wn, "aria-hidden": !0 }),
        disabled: !!e.blockReason,
        disabledReason: e.blockReason,
        onSelect: () => void r.redownload(n),
      },
      ...qT(e, t),
    ];
  return (
    n.job_id &&
      o.push({
        id: "job",
        label: t("回到该任务"),
        leadingIcon: s.jsx(Ux, { size: wn, "aria-hidden": !0 }),
        onSelect: () => r.openJob(n),
      }),
    o.push({
      id: "delete",
      label: t("删除记录", "Delete record"),
      leadingIcon: s.jsx(qd, { size: wn, "aria-hidden": !0 }),
      destructive: !0,
      separatorBefore: !0,
      onSelect: e.onDelete,
    }),
    o
  );
}
function CA({ m: e, t, className: n = "archive-menu" }) {
  return s.jsx("span", {
    className: n,
    onClick: HT,
    children: s.jsx(hm, { items: XT(e, t) }),
  });
}
const xu = [
  "aweme_id",
  "aweme_type",
  "title",
  "author_name",
  "create_time",
  "file_path",
];
function GT(e = new Date()) {
  const t = (n, r = 2) => String(n).padStart(r, "0");
  return (
    String(e.getFullYear()) +
    t(e.getMonth() + 1) +
    t(e.getDate()) +
    t(e.getHours()) +
    t(e.getMinutes()) +
    t(e.getSeconds())
  );
}
function JT(e) {
  if (e == null) return "";
  const t = typeof e == "string" ? e : String(e),
    n = /^[=+\-@\t\r]/.test(t) ? `'${t}` : t;
  return /[",\r\n]/.test(n) ? `"${n.replace(/"/g, '""')}"` : n;
}
function KT(e, t) {
  const n = t.join(","),
    r = e.map((o) => t.map((a) => JT(o[a])).join(","));
  return (
    "\uFEFF" +
    [n, ...r].join(`\r
`) +
    `\r
`
  );
}
function QT(e, t) {
  const n = e.map((r) => {
    const o = {};
    for (const a of t) {
      const i = r[a];
      o[a] = i ?? "";
    }
    return o;
  });
  return JSON.stringify(n, null, 2);
}
function ym(e, t, n) {
  if (!e.aweme_id) return n("该记录缺少 aweme_id");
  if (e.platform === "telegram") return n("请回到 Telegram 媒体库重新选择");
  if (!e.aweme_type || !$T.has(e.aweme_type))
    return n("该类型暂不支持重新提交任务");
  if (t) return n("已有任务在运行，请先等待或取消");
}
function ZT(e, t, n) {
  const r = e.platform ?? "douyin",
    { snapshot: o, setPendingIntent: a } = ct.getState();
  return !ze(r) || Ge(o, r)
    ? !1
    : (a({ platform: r, url: t, recordId: e.aweme_id, returnTo: n.returnTo }),
      n.navigate(
        `/plugins?focus=${r}&blocked=${encodeURIComponent(n.returnTo)}`,
      ),
      !0);
}
async function eC(e, t) {
  if (t.activeJobId) {
    D.warn(t.t("已有任务在运行，请先等待或取消"));
    return;
  }
  if (ym(e, null, t.t)) return;
  if (e.platform === "instagram") {
    const o = Ls(e);
    o && t.navigate("/instagram?prefill=" + encodeURIComponent(o));
    return;
  }
  const n = WT(e);
  if ("error" in n) {
    n.settings
      ? t.navigate("/settings?section=x-account")
      : D.warn(t.t(n.error));
    return;
  }
  const { url: r } = n.body;
  if (!ZT(e, r, t))
    try {
      (await A.submitDownload(n.body), t.navigate("/batch?section=running"));
    } catch (o) {
      const a = e.platform ?? "douyin",
        i = o instanceof Error ? o.message : String(o);
      if (a === "x" && i.includes(mT)) {
        t.navigate(
          `/plugins?focus=x&blocked=${encodeURIComponent(t.returnTo)}`,
        );
        return;
      }
      if (
        fl(
          o,
          { platform: a, url: r, recordId: e.aweme_id, returnTo: t.returnTo },
          t.navigate,
        )
      )
        return;
      D.errorFrom(o);
    }
}
async function bm(e, t) {
  try {
    const n = await window.api.openPath(e);
    n && D.error(n, t);
  } catch (n) {
    D.errorFrom(n);
  }
}
async function tC(e) {
  try {
    const t = await A.getSettings(),
      n = typeof (t == null ? void 0 : t.path) == "string" ? t.path.trim() : "";
    if (!n) {
      D.warn(e("还没有设置保存目录", "No save folder is set yet"));
      return;
    }
    await bm(n, e("无法打开目录", "Unable to open folder"));
  } catch (t) {
    D.errorFrom(t);
  }
}
function nC(e, t) {
  return bm(e.file_path, t("无法打开文件", "Unable to open file"));
}
async function rC(e, t) {
  const n = Ls(e);
  if (n)
    try {
      (await window.api.writeClipboard(n),
        D.info(t("链接已复制", "Link copied")));
    } catch {
      D.warn(t("复制失败", "Copy failed"));
    }
}
async function oC(e) {
  const t = Ls(e);
  if (t)
    try {
      await window.api.openExternal(t);
    } catch (n) {
      D.errorFrom(n);
    }
}
async function xm(e) {
  try {
    await window.api.revealInFinder(e.file_path);
  } catch (t) {
    D.errorFrom(t);
  }
}
function vm(e, t, n) {
  if (!t) {
    xm(e);
    return;
  }
  e.platform === "telegram"
    ? D.warn(
        n(
          "文件已不在原来的位置。请回到 Telegram 媒体库重新选择，再保存一次",
          "The file is no longer where it was saved. Pick it again in the Telegram media library to save it again.",
        ),
      )
    : ym(e, null, n)
      ? D.warn(
          n(
            "文件已不在原来的位置。",
            "The file is no longer where it was saved.",
          ),
        )
      : D.warn(
          n(
            "文件已不在原来的位置。可以从「更多」里重新提交任务，再保存一次",
            "The file is no longer where it was saved. Use Submit again in the ⋯ menu to save it again.",
          ),
        );
}
async function wm(e, t, n) {
  if (e.length === 0) return;
  const r = t === "csv" ? KT(e, xu) : QT(e, xu),
    o =
      t === "csv"
        ? { name: "CSV", extensions: ["csv"] }
        : { name: "JSON", extensions: ["json"] };
  try {
    const a = await window.api.saveDialog({
      defaultName: `douyin-history-${GT()}.${t}`,
      content: r,
      filters: [o],
    });
    if ("cancelled" in a && a.cancelled) return;
    D.success(
      n(
        `已导出 ${e.length} 条记录`,
        `Exported ${e.length} ${Tt(e.length, "record")}`,
      ),
    );
  } catch (a) {
    D.errorFrom(a, { retry: () => wm(e, t, n) });
  }
}
async function sC(e, t, n) {
  try {
    return (
      await A.historyDelete(e),
      t.selection.drop(e),
      D.success(
        n(
          `已删除 ${e.length} 条记录`,
          `Deleted ${e.length} ${Tt(e.length, "record")}`,
        ),
      ),
      t.reload(),
      !0
    );
  } catch (r) {
    return (D.errorFrom(r), !1);
  }
}
function jA(e) {
  const t = F(),
    n = Je(),
    r = _((o) => o.activeJobId);
  return {
    reveal: xm,
    showFile: (o, a) => vm(o, a, t),
    openAuthor(o) {
      const a = fm(o.author_sec_uid ?? null);
      a && n(`/?prefill=${encodeURIComponent(a)}&mode=post`);
    },
    openJob: (o) => n("/batch#job-row-" + o.job_id),
    redownload: (o) =>
      eC(o, { t, navigate: n, activeJobId: r, returnTo: e.returnTo() }),
    openFile: (o) => nC(o, t),
    copyLink: (o) => rC(o, t),
    openSource: oC,
    openSaveDir: () => tC(t),
    exportSelected: (o) => wm(e.selection.rows(), o, t),
    deleteRecords: (o) => sC(o, e, t),
  };
}
const aC = "—";
function iC({ works: e, loading: t, savedToday: n }) {
  const r = F(),
    o = ET(e.map((a) => a.file_path).filter(Boolean));
  return s.jsxs("section", {
    className: "workbench-recent workbench-card",
    "aria-labelledby": "wb-recent-title",
    children: [
      s.jsxs("div", {
        className: "wb-card-head",
        children: [
          s.jsx("h2", { id: "wb-recent-title", children: r("最近保存") }),
          n !== void 0 &&
            s.jsx("span", {
              className: "wb-count",
              children: r(`今天 ${n} 个`, `${n} today`),
            }),
          s.jsxs(Kt, {
            to: "/history",
            className: "wb-more",
            children: [
              r("作品档案"),
              s.jsx(Li, { size: 14, "aria-hidden": !0 }),
            ],
          }),
        ],
      }),
      e.length === 0
        ? !t &&
          s.jsx("p", {
            className: "wb-empty-line",
            children: r("保存完成的作品会出现在这里。"),
          })
        : s.jsx("div", {
            className: "wb-strip",
            children: e.map((a) => {
              var u;
              const i = o[a.file_path],
                l = PT(i),
                c = [
                  (u = a.author_name) == null ? void 0 : u.trim(),
                  l === aC ? "" : l,
                ]
                  .filter(Boolean)
                  .join(" · ");
              return s.jsxs(
                "button",
                {
                  type: "button",
                  className: "wb-work",
                  title: YT(a, r),
                  onClick: () =>
                    vm(a, (i == null ? void 0 : i.exists) === !1, r),
                  children: [
                    s.jsx(OT, { item: a, t: r }),
                    s.jsxs("span", {
                      className: "wb-work-text",
                      children: [
                        s.jsx("b", { children: vi(a, r) }),
                        c &&
                          s.jsx("span", { className: "truncate", children: c }),
                      ],
                    }),
                  ],
                },
                a.aweme_id,
              );
            }),
          }),
    ],
  });
}
function lC(e) {
  const t = e.summary;
  return [
    {
      tone: "mint",
      icon: bt,
      label: "已保存",
      en: "Saved",
      status: "ended",
      value: t == null ? void 0 : t.today_saved,
    },
    {
      tone: "lemon",
      icon: rv,
      label: "进行中",
      status: "running",
      value: t == null ? void 0 : t.running,
    },
    {
      tone: "coral",
      icon: ys,
      label: "需处理",
      status: "attention",
      value:
        (t == null ? void 0 : t.attention) ??
        (t == null ? void 0 : t.today_failed),
    },
  ];
}
function cC() {
  const e = _((n) => n.uiLanguage) === "en-US",
    t = new Date().toLocaleDateString(e ? "en-US" : "zh-CN", {
      month: e ? "short" : "long",
      day: "numeric",
      weekday: "short",
    });
  return s.jsx("span", { className: "wb-date", children: t });
}
function uC({ data: e }) {
  const t = F(),
    n = Je();
  return s.jsxs("aside", {
    className: "workbench-today workbench-card",
    children: [
      s.jsxs("div", {
        className: "wb-card-head",
        children: [s.jsx("h2", { children: t("今天") }), s.jsx(cC, {})],
      }),
      s.jsx("div", {
        className: "wb-stats",
        children: lC(e).map(
          ({ tone: r, icon: o, label: a, en: i, status: l, value: c }) =>
            s.jsxs(
              "button",
              {
                type: "button",
                className: `wb-stat k-${r}`,
                onClick: () => n(`/batch?view_status=${l}`),
                children: [
                  s.jsx("b", { children: c ?? "—" }),
                  s.jsxs("span", {
                    children: [
                      s.jsx(o, { size: 12, "aria-hidden": !0 }),
                      s.jsx("span", { children: t(a, i) }),
                    ],
                  }),
                ],
              },
              l,
            ),
        ),
      }),
      s.jsxs("div", {
        className: "wb-dir",
        children: [
          s.jsx(Ud, { size: 16, "aria-hidden": !0 }),
          s.jsxs("div", {
            className: "wb-dir-text",
            children: [
              s.jsx("span", { children: t("保存到", "Save to") }),
              s.jsx("b", {
                className: "truncate",
                title: e.path,
                children: e.path || t("保存位置加载中…"),
              }),
            ],
          }),
          s.jsx("button", {
            type: "button",
            className: "ui-button ui-button-secondary ui-button-sm",
            disabled: !e.path,
            "aria-label": t("打开保存目录"),
            onClick: () => void window.api.openPath(e.path),
            children: t("打开", "Open"),
          }),
        ],
      }),
      s.jsx("p", {
        className: "wb-tip",
        children: t("⌘ / Ctrl + Shift + V 带入剪贴板链接"),
      }),
      s.jsx("span", {
        className: "wb-yarn",
        "aria-hidden": "true",
        children: s.jsx(G2, {}),
      }),
    ],
  });
}
const vu = {
    summary: null,
    tasks: [],
    works: [],
    worksLoading: !0,
    path: "",
    loading: !0,
    loadError: !1,
  },
  dC = 15e3,
  fC = 10,
  hC = 8;
async function mC(e) {
  var n, r, o;
  const t = new Date();
  return (
    t.setHours(0, 0, 0, 0),
    Promise.allSettled([
      (n = A.jobsSummary) == null
        ? void 0
        : n.call(A, { platform: e, todayStart: Math.floor(t.getTime() / 1e3) }),
      (r = A.jobsQuery) == null
        ? void 0
        : r.call(A, { platform: e, size: fC, page: 1 }),
      (o = A.getSettings) == null ? void 0 : o.call(A),
    ])
  );
}
function pC(e, [t, n, r]) {
  var o, a;
  return {
    ...e,
    loading: !1,
    loadError: t.status === "rejected" || n.status === "rejected",
    summary: t.status === "fulfilled" ? (t.value ?? null) : e.summary,
    tasks:
      n.status === "fulfilled"
        ? (((o = n.value) == null ? void 0 : o.items) ?? [])
        : e.tasks,
    path:
      r.status === "fulfilled"
        ? (((a = r.value) == null ? void 0 : a.path) ?? "")
        : e.path,
  };
}
function gC([e]) {
  var t;
  return e.status === "fulfilled"
    ? (t = e.value) == null
      ? void 0
      : t.today_saved
    : void 0;
}
async function yC(e) {
  var t;
  try {
    const n = await ((t = A.historyRecent) == null
      ? void 0
      : t.call(A, { platform: e, limit: hC }));
    return (n == null ? void 0 : n.items) ?? [];
  } catch {
    return null;
  }
}
function bC(e) {
  const [t, n] = d.useState(vu),
    [r, o] = d.useState(0),
    a = _((c) => c.activeJobId),
    i = d.useRef(() => {});
  d.useEffect(() => {
    let c = !0,
      u;
    const f = async () => {
        const g = await yC(e);
        c && n((b) => ({ ...b, works: g ?? b.works, worksLoading: !1 }));
      },
      h = async () => {
        const g = await mC(e);
        if (!c) return;
        n((p) => pC(p, g));
        const b = gC(g);
        b !== void 0 && (u !== void 0 && b !== u && f(), (u = b));
      };
    ((i.current = () => {
      h();
    }),
      n(vu),
      h(),
      f());
    const m = window.setInterval(() => {
      document.hidden || h();
    }, dC);
    return () => {
      ((c = !1), window.clearInterval(m));
    };
  }, [e, a, r]);
  const l = d.useCallback(() => i.current(), []);
  return { data: t, retry: () => o((c) => c + 1), refresh: l };
}
function km(e, t, n, r) {
  if (!t || typeof t != "object") return null;
  const o = { ...t };
  return (typeof o.job_id == "string" && o.job_id !== n) || (r && !vC(e, o, n))
    ? null
    : (typeof o.item_id == "string" &&
        typeof o.aweme_id != "string" &&
        (o.aweme_id = o.item_id),
      e === "waiting" &&
        o.item_id === null &&
        o.aweme_id === void 0 &&
        (o.aweme_id = null),
      delete o.item_id,
      e === "item-complete" && o.status === "success" && (o.status = "ok"),
      { event: e, data: o });
}
function xC(e, t) {
  return (
    e.platform === "telegram" &&
    e.job_id === t &&
    typeof e.batch_id == "string" &&
    typeof e.attempt_id == "string"
  );
}
function vC(e, t, n) {
  const r = wC[e];
  return xC(t, n) && !!(r != null && r(t));
}
const wC = {
  "job-start": (e) => fe(e.url) && fe(e.url_type) && wu(e.total),
  "item-start": (e) =>
    fe(e.item_id) && pn(e.index) && pn(e.total) && fe(e.title),
  "item-progress": (e) =>
    fe(e.item_id) && pn(e.bytes_read) && pn(e.bytes_total) && pn(e.speed_bps),
  "item-complete": (e) =>
    fe(e.item_id) && SC(e.status) && kC(e.file_paths) && _C(e.error),
  "output-dir": (e) => fe(e.path),
  log: (e) => fe(e.level) && fe(e.message) && (e.type === void 0 || fe(e.type)),
  waiting: (e) =>
    (e.item_id === null || fe(e.item_id)) && fe(e.reason) && fe(e.resume_at),
  done: (e) =>
    ["total", "success", "failed", "skipped", "bytes_done"].every((t) =>
      pn(e[t]),
    ) && wu(e.total_bytes),
  error: (e) => fe(e.code) && fe(e.message) && typeof e.fatal == "boolean",
};
function fe(e) {
  return typeof e == "string";
}
function pn(e) {
  return typeof e == "number" && Number.isFinite(e);
}
function wu(e) {
  return e === null || pn(e);
}
function kC(e) {
  return Array.isArray(e) && e.every(fe);
}
function SC(e) {
  return e === "success" || e === "failed" || e === "skipped";
}
function _C(e) {
  if (e === null) return !0;
  if (!e || typeof e != "object") return !1;
  const t = e;
  return fe(t.code) && fe(t.message);
}
function TC(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return (
    t.platform === "telegram" ||
    Object.hasOwn(t, "item_id") ||
    (typeof t.url == "string" && t.url.startsWith("telegram://"))
  );
}
const Sm = 250,
  ka = 5e3,
  CC = 250,
  ku = 1e3,
  jC = 15e3,
  EC = [
    "live-progress",
    "job-start",
    "item-start",
    "item-progress",
    "item-complete",
    "output-dir",
    "waiting",
    "log",
    "done",
    "error",
  ],
  is = new Map();
function Su(e, t) {
  (e.length === Sm && e.shift(), e.push(t));
}
function Sa(e) {
  if (e.event === "live-progress") return "live";
  if (e.event === "item-progress") return "item:" + e.data.aweme_id;
}
class NC {
  constructor(t, n) {
    K(this, "ready");
    K(this, "listeners", new Set());
    K(this, "source", null);
    K(this, "progress", new Map());
    K(this, "flushTimer");
    K(this, "retryTimer");
    K(this, "retryMs", ku);
    K(this, "terminal", !1);
    K(this, "recovered");
    K(this, "initialCheckTimer");
    K(this, "snapshotTimer");
    K(this, "check");
    K(this, "history", []);
    K(this, "ids", new Set());
    K(this, "wireHistory", []);
    K(this, "replay", []);
    K(this, "start");
    K(this, "output");
    ((this.id = t),
      (this.telegram = n),
      (this.ready = Va()
        .then((r) => {
          (this.connect(r),
            (this.initialCheckTimer = setTimeout(
              () => void this.readSnapshot(),
              ka,
            )));
        })
        .catch((r) => {
          throw (this.close(), r);
        })));
  }
  subscribe(t) {
    const n = (o) => {
      try {
        t(o);
      } catch (a) {
        console.error("任务事件订阅回调异常", a);
      }
    };
    this.listeners.add(n);
    const r = [this.start, this.output].filter(
      (o) => o && !this.history.includes(o),
    );
    for (const o of r) o && n(o);
    return (
      this.history.forEach(n),
      () => {
        (this.listeners.delete(n), this.listeners.size || this.close());
      }
    );
  }
  connect(t) {
    const n = new EventSource(
      `${t.baseUrl}/api/v1/jobs/${encodeURIComponent(this.id)}/events?token=${encodeURIComponent(t.bearer)}`,
    );
    ((this.source = n), (this.replay = this.wireHistory.slice()));
    for (const r of EC)
      n.addEventListener(r, (o) => {
        if (n !== this.source) return;
        const a = o.data;
        typeof a == "string"
          ? this.receive(r, a, o.lastEventId)
          : r === "error" && this.disconnected();
      });
  }
  receive(t, n, r) {
    let o;
    try {
      o = JSON.parse(n);
    } catch {
      return;
    }
    TC(o) && (this.telegram = !0);
    const a = km(t, o, this.id, this.telegram);
    if (
      !a ||
      (clearTimeout(this.initialCheckTimer),
      (this.retryMs = ku),
      t !== "live-progress" && this.replayed(t, n, r))
    )
      return;
    const i = Sa(a);
    if (i !== void 0) {
      (this.progress.set(i, a),
        this.flushTimer ??
          (this.flushTimer = setTimeout(() => this.flush(), CC)));
      return;
    }
    (a.event !== "log" && a.event !== "output-dir" && this.flush(),
      a.event === "job-start" && (this.start = a),
      a.event === "output-dir" && (this.output = a),
      (a.event === "done" || (a.event === "error" && a.data.fatal)) &&
        ((this.terminal = !0), clearTimeout(this.snapshotTimer)),
      this.publish(a));
  }
  replayed(t, n, r) {
    if (r)
      return this.ids.has(r)
        ? !0
        : (this.ids.add(r),
          this.ids.size > Sm && this.ids.delete(this.ids.values().next().value),
          !1);
    const o = t + n,
      a = this.replay.indexOf(o);
    return a >= 0
      ? (this.replay.splice(0, a + 1), !0)
      : ((this.replay.length = 0), Su(this.wireHistory, o), !1);
  }
  publish(t) {
    const n = Sa(t);
    if (n !== void 0) {
      const r = this.history.findIndex((o) => Sa(o) === n);
      r !== -1 && this.history.splice(r, 1);
    }
    (Su(this.history, t), this.listeners.forEach((r) => r(t)));
  }
  flush() {
    (clearTimeout(this.flushTimer),
      (this.flushTimer = void 0),
      this.progress.forEach((t) => this.publish(t)),
      this.progress.clear());
  }
  disconnected() {
    var t;
    if (
      (clearTimeout(this.initialCheckTimer),
      (t = this.source) == null || t.close(),
      (this.source = null),
      this.flush(),
      this.terminal || this.recovered)
    ) {
      this.finish();
      return;
    }
    ((this.retryTimer = setTimeout(() => void this.reconnect(), this.retryMs)),
      (this.retryMs = Math.min(this.retryMs * 2, jC)));
  }
  finish() {
    (this.flush(),
      !this.terminal && this.recovered && this.publish(this.recovered),
      this.close());
  }
  async reconnect() {
    try {
      const t = await Va();
      if (!this.listeners.size) return;
      (this.connect(t), this.readSnapshot());
    } catch {
      this.listeners.size && this.disconnected();
    }
  }
  async readSnapshot() {
    var n;
    (n = this.check) == null || n.abort();
    const t = new AbortController();
    this.check = t;
    try {
      const r = await A.getJob(this.id, { signal: t.signal, timeoutMs: ka });
      if (t.signal.aborted || r.job_id !== this.id || this.terminal) return;
      ((this.recovered = PC(r, this.telegram)),
        this.recovered &&
          (this.snapshotTimer = setTimeout(() => this.finish(), ka)));
    } catch (r) {
      !t.signal.aborted &&
        !this.terminal &&
        r instanceof Ke &&
        r.status === 404 &&
        ((this.recovered = {
          event: "error",
          data: {
            code: "job_not_found",
            message: "任务记录已不存在",
            fatal: !0,
          },
        }),
        this.finish());
    }
  }
  close() {
    var t, n;
    (clearTimeout(this.initialCheckTimer),
      clearTimeout(this.flushTimer),
      clearTimeout(this.retryTimer),
      clearTimeout(this.snapshotTimer),
      (t = this.check) == null || t.abort(),
      (n = this.source) == null || n.close(),
      (this.source = null),
      this.progress.clear(),
      is.get(this.id) === this && is.delete(this.id));
  }
}
function PC(e, t) {
  if (e.status === "cancelled")
    return { event: "cancelled", data: { at: new Date().toISOString() } };
  if (!["done", "success", "failed"].includes(e.status)) return;
  const n = {
      job_id: e.job_id,
      platform: e.platform,
      batch_id: e.batch_id,
      attempt_id: e.attempt_id,
    },
    r = e.status === "failed" && e.error,
    o = r
      ? { ...n, message: e.error, fatal: !0, code: "job_failed" }
      : {
          ...n,
          total: e.total,
          success: e.success,
          failed: e.failed,
          skipped: e.skipped,
          total_bytes: e.total_bytes ?? null,
          bytes_done: e.bytes_done,
        };
  return (
    km(r ? "error" : "done", o, e.job_id, t || e.platform === "telegram") ??
    void 0
  );
}
async function RC(e, t, n) {
  let r = is.get(e);
  return (
    r || ((r = new NC(e, n)), is.set(e, r)),
    n && (r.telegram = !0),
    await r.ready,
    r.subscribe(t)
  );
}
function _m(e, t, n) {
  return RC(e, t, n === "telegram");
}
const _u = {
    total: 0,
    completed: 0,
    success: 0,
    failed: 0,
    skipped: 0,
    currentTitle: null,
    currentIndex: null,
    bytesRead: 0,
    bytesTotal: 0,
    percent: null,
    terminal: !1,
    waitingItems: {},
  },
  Tm = "__telegram-job__",
  AC = {};
function Eo(e, t, n) {
  const r = { ...(e.waitingItems ?? {}) };
  n ? (r[t] = n) : (delete r[t], delete r[Tm]);
  const a = Object.values(r).reduce(
    (i, l) => (!i || l.resumeAt > i.resumeAt ? l : i),
    null,
  );
  return {
    waitingItems: r,
    waitingReason: (a == null ? void 0 : a.reason) ?? null,
    resumeAt: (a == null ? void 0 : a.resumeAt) ?? null,
  };
}
function LC(e, t = AC) {
  const [n, r] = d.useState({}),
    o = d.useRef(new Map());
  return (
    d.useEffect(() => {
      const a = new Set(e),
        i = o.current;
      for (const [l, c] of i.entries())
        if (!a.has(l)) {
          try {
            c();
          } catch {}
          (i.delete(l),
            r((u) => {
              if (!(l in u)) return u;
              const f = { ...u };
              return (delete f[l], f);
            }));
        }
      for (const l of a) {
        if (i.has(l)) continue;
        let c = !1,
          u = null;
        (r((f) => (l in f ? f : { ...f, [l]: { ..._u } })),
          _m(
            l,
            (f) => {
              c ||
                r((h) => {
                  const m = h[l] ?? _u,
                    g = IC(m, f);
                  return g === m ? h : { ...h, [l]: g };
                });
            },
            t[l],
          )
            .then((f) => {
              c ? f() : (u = f);
            })
            .catch(() => {}),
          i.set(l, () => {
            ((c = !0), u == null || u());
          }));
      }
    }, [e, t]),
    d.useEffect(
      () => () => {
        for (const a of o.current.values())
          try {
            a();
          } catch {}
        o.current.clear();
      },
      [],
    ),
    n
  );
}
function No(e) {
  return e.total > 1
    ? Math.min(100, Math.round((e.completed / e.total) * 100))
    : e.total === 1 && e.completed >= 1
      ? 100
      : e.bytesTotal > 0
        ? Math.min(100, Math.round((e.bytesRead / e.bytesTotal) * 100))
        : e.terminal
          ? 100
          : null;
}
function IC(e, t) {
  switch (t.event) {
    case "job-start": {
      const n =
          typeof t.data.total == "number" && t.data.total > 0
            ? t.data.total
            : e.total,
        r = { ...e, total: n };
      return ((r.percent = No(r)), r);
    }
    case "item-start": {
      const n = Eo(e, t.data.aweme_id, null),
        r = {
          ...e,
          ...n,
          total: Math.max(e.total, t.data.total || 0),
          currentTitle: t.data.title || t.data.aweme_id || null,
          currentIndex: typeof t.data.index == "number" ? t.data.index : null,
          bytesRead: 0,
          bytesTotal: 0,
        };
      return ((r.percent = No(r)), r);
    }
    case "item-progress": {
      const n = Eo(e, t.data.aweme_id, null),
        r = {
          ...e,
          ...n,
          bytesRead: t.data.bytes_read || 0,
          bytesTotal: t.data.bytes_total || 0,
        };
      return ((r.percent = No(r)), r);
    }
    case "item-complete": {
      const n = t.data.status,
        r = Eo(e, t.data.aweme_id, null),
        o = {
          ...e,
          ...r,
          success: e.success + (n === "ok" ? 1 : 0),
          failed: e.failed + (n === "failed" ? 1 : 0),
          skipped: e.skipped + (n === "skipped" ? 1 : 0),
          currentTitle: null,
          currentIndex: null,
          bytesRead: 0,
          bytesTotal: 0,
        };
      return (
        (o.completed = o.success + o.failed + o.skipped),
        (o.percent = No(o)),
        o
      );
    }
    case "done":
      return {
        ...e,
        total: t.data.total || e.total,
        success: t.data.success,
        failed: t.data.failed,
        skipped: t.data.skipped,
        completed: t.data.success + t.data.failed + t.data.skipped,
        currentTitle: null,
        currentIndex: null,
        bytesRead: 0,
        bytesTotal: 0,
        terminal: !0,
        percent: 100,
        waitingReason: null,
        resumeAt: null,
        waitingItems: {},
      };
    case "cancelled":
    case "error":
      return t.event === "error" && !t.data.fatal
        ? e
        : {
            ...e,
            terminal: !0,
            percent: e.percent ?? 0,
            waitingItems: {},
            waitingReason: null,
            resumeAt: null,
          };
    case "waiting":
      return {
        ...e,
        ...Eo(e, t.data.aweme_id ?? Tm, {
          reason: t.data.reason,
          resumeAt: t.data.resume_at,
        }),
      };
    case "log":
    default:
      return e;
  }
}
async function DC(e) {
  const t = [],
    n = [];
  for (const i of e)
    try {
      (await A.cancelJob(i), t.push(i));
    } catch (l) {
      n.push(l);
    }
  const {
    activeJobId: r,
    setActiveJobId: o,
    setActiveJobSummary: a,
  } = _.getState();
  return (
    r !== null && t.includes(r) && (o(null), a(null)),
    { cancelled: t, failed: n }
  );
}
function Cm(e) {
  return e.platform === "douyin" ||
    e.platform === "tiktok" ||
    e.platform === "instagram" ||
    e.platform === "youtube" ||
    e.platform === "telegram" ||
    e.platform === "x"
    ? e.platform
    : xe(e.url);
}
function Is(e) {
  return e === "done" || e === "success" || e === "failed" || e === "cancelled";
}
function Ds(e) {
  return e === "running" || e === "pending" || e === "cancelling";
}
const MC = {
    douyin: {
      primary: "var(--pink)",
      secondary: "var(--aqua)",
      soft: "var(--lilac)",
    },
    tiktok: {
      primary: "var(--mint)",
      secondary: "var(--pink)",
      soft: "var(--sky)",
    },
    youtube: {
      primary: "var(--bad)",
      secondary: "var(--sky)",
      soft: "var(--lilac)",
    },
  },
  OC = 1.4;
function tr({ pose: e, x: t, y: n, s: r, driven: o }) {
  return s.jsx("g", {
    transform: `translate(${t} ${n}) scale(${r})`,
    "data-cute-color": "var(--p)",
    children: s.jsx(Bh, { pose: e, lw: OC / r, driven: o }),
  });
}
function $C({ palette: e }) {
  return s.jsxs("g", {
    fill: e.soft,
    "data-cute-color": e.soft,
    stroke: "none",
    opacity: ".9",
    children: [
      s.jsx("path", {
        d: "m18 28 1.8 3.5 3.7 1.8-3.7 1.8-1.8 3.6-1.8-3.6-3.7-1.8 3.7-1.8Z",
      }),
      s.jsx("circle", { cx: "101", cy: "30", r: "2" }),
      s.jsx("circle", { cx: "94", cy: "101", r: "1.4" }),
    ],
  });
}
function UC({ scene: e, palette: t }) {
  const n = e === "login";
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("rect", {
        x: "55",
        y: "22",
        width: "43",
        height: "67",
        rx: "9",
        fill: t.secondary,
        fillOpacity: ".16",
        "data-cute-color": t.secondary,
      }),
      s.jsx("rect", {
        x: "55",
        y: "22",
        width: "43",
        height: "67",
        rx: "9",
        stroke: "currentColor",
        strokeWidth: "1.4",
      }),
      s.jsx("path", {
        d: "M69 29h15M72 82h9",
        stroke: "currentColor",
        strokeWidth: "1.4",
        strokeLinecap: "round",
      }),
      n
        ? s.jsxs("g", {
            stroke: "currentColor",
            strokeWidth: "1.4",
            children: [
              s.jsx("circle", {
                cx: "76",
                cy: "51",
                r: "8",
                fill: t.soft,
                fillOpacity: ".35",
              }),
              s.jsx("path", {
                d: "M76 59v12m0-3h8m-3 0v5",
                strokeLinecap: "round",
              }),
            ],
          })
        : s.jsxs("g", {
            stroke: t.primary,
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "data-cute-color": t.primary,
            children: [
              s.jsx("path", { d: "M76 41v24m-8-8 8 8 8-8" }),
              s.jsx("path", { d: "M68 71h16" }),
            ],
          }),
      s.jsx(tr, { pose: "sit", x: 14, y: 47, s: 0.56 }),
    ],
  });
}
function FC({ empty: e, palette: t }) {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", {
        d: "M29 53h70l-5 43H34Z",
        fill: t.secondary,
        fillOpacity: ".14",
        "data-cute-color": t.secondary,
        stroke: "currentColor",
        strokeWidth: "1.4",
      }),
      s.jsx("path", {
        d: "M25 50h78v12H25z",
        fill: t.soft,
        fillOpacity: ".3",
        stroke: "currentColor",
        strokeWidth: "1.4",
      }),
      e
        ? s.jsx("path", {
            d: "M53 74h22",
            stroke: t.primary,
            strokeWidth: "1.4",
            strokeLinecap: "round",
            "data-cute-color": t.primary,
          })
        : s.jsxs("g", {
            stroke: "currentColor",
            strokeWidth: "1.3",
            "data-cute-color": t.primary,
            children: [
              s.jsx("rect", {
                x: "66",
                y: "29",
                width: "31",
                height: "26",
                rx: "4",
                fill: t.primary,
                fillOpacity: ".18",
              }),
              s.jsx("path", { d: "M66 38h31m-23-14v9m15-9v9" }),
              s.jsx("circle", {
                cx: "77",
                cy: "46",
                r: "2",
                fill: t.primary,
                stroke: "none",
              }),
            ],
          }),
      e
        ? s.jsx(tr, { pose: "loaf", x: 36, y: 17, s: 0.5 })
        : s.jsx(tr, { pose: "peek", x: 16, y: 20.5, s: 0.5 }),
    ],
  });
}
function zC({ mood: e, palette: t }) {
  const n = e === "error";
  return s.jsxs(s.Fragment, {
    children: [
      n
        ? s.jsxs("g", {
            stroke: "currentColor",
            strokeWidth: "1.4",
            children: [
              s.jsx("rect", {
                x: "19",
                y: "42",
                width: "28",
                height: "20",
                rx: "4",
                fill: t.soft,
                fillOpacity: ".28",
                "data-cute-color": t.soft,
              }),
              s.jsx("rect", {
                x: "78",
                y: "38",
                width: "29",
                height: "29",
                rx: "5",
                fill: t.secondary,
                fillOpacity: ".16",
                "data-cute-color": t.secondary,
              }),
              s.jsx("path", {
                d: "M47 47h9m-9 10h9m13-13-7 11h6l-6 12",
                stroke: t.primary,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "data-cute-color": t.primary,
              }),
            ],
          })
        : s.jsxs("g", {
            stroke: "currentColor",
            strokeWidth: "1.4",
            children: [
              [0, 9, 18].map((r, o) =>
                s.jsx(
                  "rect",
                  {
                    x: 54 + r,
                    y: 31 + r,
                    width: "35",
                    height: "25",
                    rx: "4",
                    fill: o === 2 ? t.secondary : t.soft,
                    fillOpacity: ".2",
                  },
                  r,
                ),
              ),
              s.jsx("path", {
                d: "M72 39v12m-5-5 5 5 5-5",
                stroke: t.primary,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "data-cute-color": t.primary,
              }),
              s.jsx("circle", {
                cx: "100",
                cy: "84",
                r: "4",
                fill: t.secondary,
                "data-cute-color": t.secondary,
                stroke: "none",
              }),
            ],
          }),
      e === "running"
        ? s.jsxs(O2, {
            children: [
              s.jsx("path", { className: "tux-tread", d: "M10 101h56" }),
              s.jsx(tr, { pose: "run", x: 6, y: 64, s: 0.46, driven: !0 }),
            ],
          })
        : s.jsx(tr, { pose: "sit", x: 18, y: 57.7, s: 0.46 }),
    ],
  });
}
function BC({ palette: e }) {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", {
        d: "M55 45h51v49H55z",
        fill: e.secondary,
        fillOpacity: ".15",
        "data-cute-color": e.secondary,
        stroke: "currentColor",
        strokeWidth: "1.4",
      }),
      s.jsx("path", {
        d: "M50 40h61v12H50zm18 0v-9h25v9",
        fill: e.soft,
        fillOpacity: ".25",
        stroke: "currentColor",
        strokeWidth: "1.4",
      }),
      s.jsxs("g", {
        transform: "translate(80 70)",
        stroke: e.primary,
        strokeWidth: "1.5",
        "data-cute-color": e.primary,
        children: [
          s.jsx("circle", { r: "10", fill: e.primary, fillOpacity: ".14" }),
          s.jsx("circle", { r: "3" }),
          s.jsx("path", {
            d: "M0-15v5M0 10v5M-15 0h5M10 0h5M-11-11l4 4M7 7l4 4M11-11 7-7M-7 7l-4 4",
          }),
        ],
      }),
      s.jsx(tr, { pose: "sit", x: 4, y: 52, s: 0.5 }),
    ],
  });
}
const WC = { batch: "idle", running: "running", error: "error" };
function HC({ scene: e, palette: t }) {
  if (e === "home" || e === "login") return s.jsx(UC, { scene: e, palette: t });
  if (e === "history" || e === "empty-history")
    return s.jsx(FC, { empty: e === "empty-history", palette: t });
  const n = WC[e];
  return n ? s.jsx(zC, { mood: n, palette: t }) : s.jsx(BC, { palette: t });
}
function xl({
  scene: e,
  palette: t = "douyin",
  size: n = 120,
  className: r = "",
}) {
  const o = e === "error" ? "#d97706" : "#2563eb",
    i = e === "error" ? "#fffbeb" : "#eff6ff";
  return s.jsxs("svg", {
    width: n,
    height: n,
    viewBox: "0 0 120 120",
    fill: "none",
    className: r,
    "aria-hidden": "true",
    focusable: "false",
    "data-file-illustration": e,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      s.jsx("circle", { cx: 60, cy: 60, r: 50, fill: i }),
      s.jsx("path", {
        d: "M34 20h34l18 18v62H34z",
        fill: "#ffffff",
        stroke: "#475569",
        strokeWidth: 3,
      }),
      s.jsx("path", {
        d: "M68 20v18h18",
        fill: "#dbeafe",
        stroke: "#475569",
        strokeWidth: 3,
      }),
      s.jsx("rect", {
        x: 43,
        y: 52,
        width: 34,
        height: 31,
        rx: 3,
        fill: i,
        stroke: o,
        strokeWidth: 2.5,
      }),
      s.jsx("path", { d: "M43 55a3 3 0 0 1 3-3h28a3 3 0 0 1 3 3v7H43z", fill: o }),
      s.jsx("path", {
        d: "M54.3 53v29M65.7 53v29M44 62h32M44 72h32",
        stroke: o,
        strokeWidth: 1.8,
        opacity: ".7",
      }),
      e === "error"
        ? s.jsxs("g", {
            children: [
              s.jsx("circle", { cx: 86, cy: 88, r: 14, fill: "#d97706", stroke: "#ffffff", strokeWidth: 3 }),
              s.jsx("path", { d: "M86 81v8", stroke: "#ffffff", strokeWidth: 3 }),
              s.jsx("circle", { cx: 86, cy: 94, r: 1.8, fill: "#ffffff" }),
            ],
          })
        : s.jsxs("g", {
            children: [
              s.jsx("circle", { cx: 86, cy: 88, r: 14, fill: "#2563eb", stroke: "#ffffff", strokeWidth: 3 }),
              s.jsx("path", { d: "M86 80v14m-6-6 6 6 6-6", stroke: "#ffffff", strokeWidth: 3 }),
            ],
          }),
    ],
  });
}
function YC({ title: e, description: t, action: n }) {
  return s.jsx("div", {
    className: "list-tail-container",
    children: s.jsxs("div", {
      className: "list-tail",
      children: [
        s.jsx("div", {
          className: "list-tail-art",
          "aria-hidden": "true",
          children: s.jsx(xl, { scene: "history", size: 160 }),
        }),
        s.jsxs("div", {
          children: [
            s.jsx("p", { className: "font-semibold", children: e }),
            s.jsx("p", { className: "mt-1 text-muted", children: t }),
            n && s.jsx("div", { className: "mt-3", children: n }),
          ],
        }),
      ],
    }),
  });
}
const _a = "bg-ok-bg text-ok",
  Ta = "bg-warn-bg text-warn",
  VC = "bg-bad-bg text-bad",
  qC = "bg-p-s text-p-d",
  Dr = "bg-card2 text-fg2",
  XC = {
    complete: { label: "已完成", classes: _a, icon: bt },
    partial: { label: "部分完成", classes: Ta, icon: ys },
    no_files: { label: "无文件", classes: Dr, icon: bx },
    interrupted: { label: "已中断", classes: Ta, icon: gx },
    waiting: { label: "等待恢复", classes: Ta, icon: ar },
    pending: { label: "排队中", classes: Dr, icon: zx },
    running: { label: "处理中", classes: qC, icon: Kn },
    cancelling: { label: "取消中", classes: Dr, icon: Kn },
    done: { label: "已完成", classes: _a, icon: bt },
    success: { label: "已完成", classes: _a, icon: bt },
    failed: { label: "失败", classes: VC, icon: vx },
    cancelled: { label: "已取消", classes: Dr, icon: tx },
  },
  GC = 13;
function vl({ status: e }) {
  const t = F(),
    n = XC[e];
  if (!n)
    return s.jsx("span", {
      className: `ui-status ${Dr}`,
      children: e || t("未知", "Unknown"),
    });
  const r = n.icon,
    o = e === "running" || e === "cancelling";
  return s.jsxs("span", {
    className: `ui-status ${n.classes}`,
    children: [
      s.jsx(r, {
        size: GC,
        strokeWidth: 2,
        className: o ? "animate-spin" : void 0,
        "aria-hidden": !0,
      }),
      t(n.label),
    ],
  });
}
function JC() {
  const [e, t] = d.useState(0),
    [n, r] = d.useState(() => Date.now()),
    o = d.useRef(null);
  return (
    d.useEffect(
      () => (
        (o.current = setInterval(() => {
          (t((a) => a + 1), r(Date.now()));
        }, 6e4)),
        () => {
          o.current !== null && clearInterval(o.current);
        }
      ),
      [],
    ),
    { tickMinute: e, nowMs: n }
  );
}
const KC = {
    now: "刚刚",
    minutes: (e) => `${e} 分钟前`,
    hours: (e) => `${e} 小时前`,
    yesterday: "昨天",
    days: (e) => `${e} 天前`,
  },
  Ca = (e, t) => `${e} ${t}${e === 1 ? "" : "s"} ago`,
  QC = {
    now: "just now",
    minutes: (e) => Ca(e, "minute"),
    hours: (e) => Ca(e, "hour"),
    yesterday: "yesterday",
    days: (e) => Ca(e, "day"),
  };
function ZC(e, t, n = "zh-CN") {
  const r = n === "en-US" ? QC : KC,
    o = t - e * 1e3;
  if (o < 0) return r.now;
  const a = Math.floor(o / 1e3);
  if (a < 60) return r.now;
  const i = Math.floor(a / 60);
  if (i < 60) return r.minutes(i);
  const l = Math.floor(a / 3600);
  if (l < 24) return r.hours(l);
  if (l < 48) return r.yesterday;
  const c = Math.floor(a / 86400);
  if (c < 30) return r.days(c);
  const u = new Date(e * 1e3),
    f = u.getFullYear(),
    h = String(u.getMonth() + 1).padStart(2, "0"),
    m = String(u.getDate()).padStart(2, "0");
  return `${f}-${h}-${m}`;
}
function ej({ createdAt: e }) {
  const t = _((i) => i.uiLanguage),
    { tickMinute: n, nowMs: r } = JC(),
    o = d.useMemo(() => ZC(e, r, t), [e, n, t]),
    a = d.useMemo(
      () => new Date(e * 1e3).toLocaleString(t === "en-US" ? "en-US" : void 0),
      [e, t],
    );
  return s.jsx("span", {
    title: a,
    className: "text-xs text-muted",
    children: o,
  });
}
function tj(e) {
  if (!e) return null;
  if (e.total > 0) return `${e.completed}/${e.total}`;
  const t = e.success + e.failed + e.skipped;
  return t > 0 ? String(t) : e.percent !== null ? `${e.percent}%` : null;
}
function nj({ progress: e, status: t }) {
  const n = F(),
    r = (e == null ? void 0 : e.percent) ?? null,
    o = r === null,
    a = t !== "running" || !!(e != null && e.resumeAt),
    i = tj(e);
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("span", {
        className: `task-prog${a ? " idle" : ""}`,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": r ?? void 0,
        "aria-valuetext": o ? n("进行中") : `${r}%`,
        children: o
          ? s.jsx("i", { className: "indeterminate-bar w-1/3" })
          : s.jsx("i", { style: { width: `${r}%` } }),
      }),
      i && s.jsx("span", { className: "num", children: i }),
    ],
  });
}
const rj = /^(\d+) 个条目(失败|跳过)(?:(：|: )([\s\S]*))?$/,
  oj = /等 (\d+) 类原因$/,
  sj = /^([\s\S]*?)（(\d+)）$/,
  aj = { 失败: "failed", 跳过: "skipped" };
function ij(e, t) {
  const n = sj.exec(e);
  return n ? `${t(n[1])}${t(`（${n[2]}）`, ` (${n[2]})`)}` : t(e);
}
function wi(e, t) {
  const n = t(e);
  if (n !== e) return n;
  const r = rj.exec(e);
  if (!r) return e;
  const [, o, a, i, l] = r,
    c = Number(o) === 1 ? "item" : "items",
    u = t(`${o} 个条目${a}${i ?? ""}`, `${o} ${c} ${aj[a]}${i ? ": " : ""}`);
  if (l === void 0 || l === "") return u;
  const f = oj.exec(l),
    h = (f ? l.slice(0, f.index) : l).split("、"),
    m = h.length > 1 || f !== null,
    g = h.map((p) => (m ? ij(p, t) : t(p))).join(t("、", ", ")),
    b = f
      ? t(
          `等 ${f[1]} 类原因`,
          `, +${f[1]} more ${Number(f[1]) === 1 ? "reason" : "reasons"}`,
        )
      : "";
  return `${u}${g}${b}`;
}
function Bo(e) {
  if (e == null) return null;
  if (typeof e == "number")
    return Number.isFinite(e)
      ? e > 1e12
        ? Math.floor(e / 1e3)
        : Math.floor(e)
      : null;
  if (typeof e == "string") {
    const t = e.trim();
    if (t === "") return null;
    const n = Date.parse(t);
    return Number.isNaN(n) ? null : Math.floor(n / 1e3);
  }
  return null;
}
function lj(e) {
  return Bo(e.ended_at) ?? Bo(e.finished_at) ?? Bo(e.created_at);
}
const Tu = ["B", "KiB", "MiB", "GiB", "TiB"];
function cj(e) {
  if (e == null || !Number.isFinite(e) || e < 0) return "";
  let t = e,
    n = 0;
  for (; t >= 1024 && n < Tu.length - 1;) ((t /= 1024), (n += 1));
  return `${Number(t.toFixed(2))} ${Tu[n]}`;
}
function ja(e) {
  return e != null && Number.isFinite(e) && e > 0;
}
function uj(e, t) {
  if (!e || (e.source !== "source" && e.source !== "playback")) return null;
  const n = cj(e.size_bytes),
    r = [
      ja(e.width) && ja(e.height) ? `${e.width} × ${e.height}` : "",
      ja(e.fps) ? `${e.fps} fps` : "",
    ].filter(Boolean),
    o =
      e.source === "source"
        ? t("平台源版本", "Platform source")
        : t("播放版本", "Playback version");
  let a = o;
  switch (e.reason) {
    case "playback_larger":
      a = t(
        "播放版本文件更大，已保存此版本",
        "Saved the larger playback version",
      );
      break;
    case "source_failed":
      a = t(
        "源版本未能下载，已保存播放版本",
        "Source download failed. Saved the playback version.",
      );
      break;
    case "source_unavailable":
      a = t(
        "未取得源版本，已保存播放版本",
        "Source unavailable. Saved the playback version.",
      );
      break;
  }
  const i = [...r, n].filter(Boolean).join(" · ");
  return {
    size: n,
    compact: [...r, o].join(" · "),
    specs: i,
    tooltip: [i, a].filter(Boolean).join(`
`),
    explanation: a,
  };
}
function dj({ success: e, failed: t, skipped: n }) {
  const r = F();
  return s.jsxs("div", {
    className: "flex gap-1",
    children: [
      e > 0 &&
        s.jsxs("span", {
          className:
            "rounded-full bg-ok-bg px-1.5 py-0.5 text-xs font-medium text-ok",
          "aria-label": r(`成功 ${e}`, `${e} succeeded`),
          children: ["✓", e],
        }),
      t > 0 &&
        s.jsxs("span", {
          className:
            "rounded-full bg-bad-bg px-1.5 py-0.5 text-xs font-medium text-bad",
          "aria-label": r(`失败 ${t}`, `${t} failed`),
          children: ["✗", t],
        }),
      n > 0 &&
        s.jsxs("span", {
          className:
            "rounded-full bg-warn-bg px-1.5 py-0.5 text-xs font-medium text-warn",
          "aria-label": r(`跳过 ${n}`, `${n} skipped`),
          children: ["⊘", n],
        }),
    ],
  });
}
function fj({ job: e, terminal: t, done: n, counts: r }) {
  var m;
  const o = F(),
    a = Je(),
    i = e.total_items ?? 0,
    l = t
      ? uj((m = e.result_detail) == null ? void 0 : m.saved_video, o)
      : null,
    c = t && r.success + r.failed + r.skipped > 0,
    u = t && e.skip_reason_summary ? wi(e.skip_reason_summary, o) : null,
    f = _((g) => g.uiLanguage) === "en-US" ? "en-US" : void 0,
    h = Bo(e.created_at);
  return s.jsxs("dl", {
    className: "task-kv",
    children: [
      s.jsx("dt", { children: o("来源", "Source") }),
      s.jsx("dd", {
        className: "truncate font-mono",
        title: e.url,
        children: e.url,
      }),
      e.last_output_dir &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsx("dt", { children: o("保存到", "Saved to") }),
            s.jsx("dd", {
              className: "truncate",
              title: e.last_output_dir,
              children: e.last_output_dir,
            }),
          ],
        }),
      h != null &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsx("dt", { children: o("提交时间", "Submitted") }),
            s.jsx("dd", { children: new Date(h * 1e3).toLocaleString(f) }),
          ],
        }),
      c &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsx("dt", { children: o("结果", "Result") }),
            s.jsx("dd", { children: s.jsx(dj, { ...r }) }),
          ],
        }),
      l &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsx("dt", { children: o("实际保存", "Saved video") }),
            s.jsxs("dd", {
              children: [
                l.specs && s.jsx("div", { children: l.specs }),
                s.jsx("span", {
                  className: "text-muted",
                  children: l.explanation,
                }),
              ],
            }),
          ],
        }),
      u &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsx("dt", { children: o("跳过", "Skipped") }),
            s.jsx("dd", {
              className: `truncate ${n ? "text-muted" : "text-warn"}`,
              title: u,
              children: u,
            }),
          ],
        }),
      i > 0 &&
        s.jsxs(s.Fragment, {
          children: [
            s.jsx("dt", { children: o("作品", "Works") }),
            s.jsx("dd", {
              children: s.jsx("button", {
                type: "button",
                className: "text-p-d hover:underline",
                onClick: () => a("/history?job_id=" + e.job_id),
                children: o(
                  `查看该任务处理的 ${i} 件作品 →`,
                  `View the ${i} ${Tt(i, "work")} from this task →`,
                ),
              }),
            }),
          ],
        }),
    ],
  });
}
const qn = 12;
function hj({ t: e, primary: t, isDone: n, hasOutputDir: r, handlers: o }) {
  return !n || t.kind === "open-dir"
    ? []
    : [
        {
          id: "open-dir",
          label: e("打开文件夹", "Open folder"),
          leadingIcon: s.jsx(Ud, { size: qn }),
          disabled: !r,
          disabledReason: e("输出目录未产生", "No output folder was created"),
          onSelect: o.onOpenDir,
        },
      ];
}
function mj({ t: e, primary: t, rerun: n, handlers: r }) {
  return t.kind === "rerun" && t.label === "再跑一次"
    ? []
    : [
        {
          id: "rerun",
          label: e("再跑一次", "Run again"),
          leadingIcon: s.jsx(_v, { size: qn }),
          disabled: n.disabled,
          disabledReason: n.reason,
          onSelect: r.onRerun,
        },
      ];
}
function pj({ t: e, primary: t, retryFailures: n, handlers: r }) {
  if (!n || t.kind === "retry-failures") return [];
  const { count: o } = n;
  return [
    {
      id: "retry-failures",
      label: e(`重试失败项 (${o})`, `Retry failed items (${o})`),
      leadingIcon: s.jsx(wv, { size: qn }),
      disabled: n.disabled,
      disabledReason: n.reason,
      onSelect: r.onRetryFailures,
    },
  ];
}
function gj(e) {
  const { t, handlers: n } = e;
  return [
    ...hj(e),
    ...mj(e),
    ...pj(e),
    {
      id: "copy-url",
      label: t("复制链接", "Copy link"),
      leadingIcon: s.jsx(to, { size: qn }),
      onSelect: n.onCopyUrl,
    },
    {
      id: "export-log",
      label: t("导出日志", "Export log"),
      leadingIcon: s.jsx(Ex, { size: qn }),
      onSelect: n.onExportLog,
    },
    {
      id: "delete",
      label: t("删除记录", "Delete record"),
      leadingIcon: s.jsx(qd, { size: qn }),
      destructive: !0,
      separatorBefore: !0,
      disabled: e.deleteDisabled,
      disabledReason: t(
        "该任务正在进行中，无法删除",
        "This task is running and cannot be deleted",
      ),
      onSelect: n.onDelete,
    },
  ];
}
function jm(e) {
  if (e.platform === "telegram") return "telegram_media";
  if (e.platform === "x" || xe(e.url) === "x") {
    if (e.url_type === "x_post" || e.url_type === "x_batch") return e.url_type;
    const t = Ht(e.url);
    return t === "x_post"
      ? "x_post"
      : t != null && t.startsWith("x_")
        ? "x_batch"
        : null;
  }
  if (xe(e.url) === "tiktok") {
    const t = Ht(e.url);
    return t === "video" ? "single" : t || null;
  }
  if (xe(e.url) === "youtube") {
    if (e.url_type) return e.url_type;
    const t = Ht(e.url);
    return t === "short"
      ? "youtube_short"
      : t === "video"
        ? "youtube_video"
        : t === "playlist" || t === "channel"
          ? "youtube_batch"
          : null;
  }
  return e.live_recording || Ht(e.url) === "live"
    ? "live"
    : e.url_type
      ? e.url_type
      : Jn(e.url) === "single"
        ? "single"
        : null;
}
const yj = {
  single: at,
  gallery: Xo,
  user: Ka,
  collection: Sr,
  music: Bn,
  live: Bd,
  live_replay: at,
  youtube_video: at,
  youtube_short: at,
  youtube_audio: Bn,
  youtube_subtitles: Od,
  youtube_batch: Sr,
  telegram_media: Sr,
  instagram_post: Xo,
  instagram_batch: Sr,
  x_post: lv,
  x_batch: Sr,
};
function wl({ urlType: e }) {
  const t = (e && yj[e]) || at;
  return s.jsx(t, { size: 16, strokeWidth: 1.75, "aria-hidden": !0 });
}
const bj = {
  single: "单作品",
  gallery: "图文",
  user: "用户主页",
  collection: "合集",
  music: "音乐",
  live: "直播",
  live_replay: "直播回放",
  youtube_video: "YouTube 视频",
  youtube_short: "YouTube Shorts",
  youtube_audio: "YouTube MP3",
  youtube_subtitles: "YouTube 字幕",
  youtube_batch: "YouTube 批量",
  telegram_media: "Telegram 媒体",
  instagram_post: "Instagram Post",
  instagram_batch: "Instagram 批量",
  x_post: "X Post",
  x_batch: "X 批量",
};
function Em(e, t = 40) {
  return e.length <= t ? e : e.slice(0, t) + "…";
}
const Cu = { kind: "none", label: "", disabled: !0, tint: !1 },
  xj = "已完成",
  vj = "失败";
function wj(e) {
  const { status: t, view: n } = e;
  if (Ds(t)) {
    if (e.isLiveRecording) return Cu;
    const r = t === "cancelling";
    return {
      kind: "cancel",
      label: r ? "取消中" : "取消",
      disabled: r,
      tint: !1,
    };
  }
  return Is(t)
    ? e.canRetryFailures
      ? {
          kind: "retry-failures",
          label: n.label === vj ? "重试" : "重试失败项",
          disabled: !1,
          tint: !0,
        }
      : n.group === "attention"
        ? {
            kind: "rerun",
            label: n.action,
            disabled: e.rerunDisabled,
            tint: !0,
          }
        : n.label === xj
          ? {
              kind: "open-dir",
              label: "打开文件夹",
              disabled: !e.hasOutputDir,
              tint: !1,
            }
          : {
              kind: "rerun",
              label: "再跑一次",
              disabled: e.rerunDisabled,
              tint: !1,
            }
    : Cu;
}
function kj(e, t, n) {
  const r = Cm(e),
    o = jm(e),
    a = Is(e.status),
    i = r !== "youtube" && r !== "telegram" && o !== "live",
    l = !a || (r === "telegram" && e.resumable !== !0),
    c = !!e.last_output_dir,
    u = os(e),
    f = a && n === null && i,
    h = wj({
      status: e.status,
      view: u,
      isLiveRecording: o === "live",
      hasOutputDir: c,
      rerunDisabled: l,
      canRetryFailures: f && (t ?? 0) > 0,
    }),
    m =
      l_(u) &&
      h.kind === "rerun" &&
      !h.disabled &&
      o !== "live" &&
      (!f || t !== void 0);
  return {
    platform: r,
    urlType: o,
    terminal: a,
    view: u,
    retrySupported: i,
    rerunDisabled: l,
    hasOutputDir: c,
    primary: h,
    canContinue: m,
  };
}
function Nm(e) {
  return e === "done" || e === "success";
}
function Sj(e, t, n) {
  return t && n
    ? { success: n.success, failed: n.failed, skipped: n.skipped }
    : {
        success: e.success ?? 0,
        failed: e.failed ?? 0,
        skipped: e.skipped ?? 0,
      };
}
function _j(e, t, n) {
  if (e.status === "cancelled") return "—";
  const r = e.total_items ?? 0;
  return r > 1 && (t || n.success > 0) ? `${n.success}/${r}` : null;
}
const Pm = { text: null, tail: null };
function Tj(e, t, n) {
  return e != null && e.resumeAt
    ? {
        text: t("Telegram 限流等待", "Telegram rate-limited, waiting"),
        tail: new Date(e.resumeAt).toLocaleTimeString(n),
      }
    : e != null && e.currentTitle
      ? { text: `${t("处理中")} · ${e.currentTitle}`, tail: null }
      : Pm;
}
function Cj(e, t, n, r) {
  return Ds(e.status)
    ? Tj(t, n, r)
    : e.status === "failed" || e.status === "cancelled"
      ? {
          text:
            e.failure_reason_summary != null
              ? wi(e.failure_reason_summary, n)
              : n("原因未知——展开查看事件流"),
          tail: null,
        }
      : Is(e.status) && e.skip_reason_summary
        ? { text: wi(e.skip_reason_summary, n), tail: null }
        : Pm;
}
function jj(e) {
  const t = e.completion_kind;
  return t && t !== "unknown" && t !== "active" ? t : e.status;
}
function Ej(e) {
  return e === "instagram" || e === "tiktok" || e === "telegram" || e === "x"
    ? we[e]
    : null;
}
function Nj({
  job: e,
  failureCount: t,
  activeJobId: n,
  handlers: r,
  t: o,
  actions: a,
}) {
  const {
      terminal: i,
      retrySupported: l,
      hasOutputDir: c,
      rerunDisabled: u,
      view: f,
      primary: h,
    } = a,
    m = i
      ? o(
          "该 Telegram 批次已完成或恢复数据已放弃",
          "This Telegram batch is complete or its resume data was discarded.",
        )
      : o(
          "该任务正在进行中，结束后才能再跑",
          "This task is running. You can run it again after it ends.",
        ),
    g =
      t === 0
        ? o("本次任务没有失败条目", "This task has no failed items")
        : o(
            "已有任务在进行中，请先等待或取消",
            "A task is already running. Wait for it or cancel it first.",
          ),
    b = l ? { count: t, disabled: t === 0 || n !== null, reason: g } : null,
    p = gj({
      t: o,
      primary: h,
      isDone: Nm(e.status),
      hasOutputDir: c,
      handlers: r,
      retryFailures: b,
      rerun: { disabled: u, reason: m },
      deleteDisabled: n === e.job_id,
    }),
    y = {
      "open-dir": o("输出目录未产生", "No output folder was created"),
      rerun: m,
    };
  return {
    primary: h,
    primaryReason: y[h.kind],
    primaryHint: Pj(h, f.label, t, o),
    overflowItems: p,
  };
}
function Pj(e, t, n, r) {
  if (e.kind === "rerun" && t === "已中断")
    return r(
      "按原参数重新提交；支持增量的平台会跳过已有作品",
      "Submit again with the original settings. On platforms that support incremental mode, existing works are skipped.",
    );
  if (e.kind === "retry-failures" && e.label === "重试")
    return r(
      `只重新下载失败的 ${n} 条`,
      `Download only the ${n} failed ${Tt(n, "item")} again`,
    );
}
function Rm(e) {
  var g;
  const t = F(),
    n = _((b) => b.uiLanguage),
    { job: r, liveProgress: o } = e,
    a = kj(r, e.failureCount, e.activeJobId),
    { urlType: i, platform: l } = a,
    c = Ds(r.status),
    u = Nm(r.status),
    f = Sj(r, c, o),
    h = i ? bj[i] : null,
    m = Cj(r, o, t, n === "en-US" ? "en-US" : void 0);
  return {
    t,
    urlType: i,
    platform: l,
    name:
      ((g = r.subscription) == null ? void 0 : g.nickname) ||
      r.author_nickname ||
      Em(r.url),
    typeLabel: h ? t(h, h === "音乐" ? "Sound" : void 0) : null,
    platformLabel: Ej(l),
    active: c,
    terminal: Is(r.status),
    done: u,
    counts: f,
    count: c ? null : _j(r, u, f),
    note: m.text,
    noteTail: m.tail,
    timestamp: c && m.text ? void 0 : (lj(r) ?? void 0),
    pill: jj(r),
    ...Nj({ ...e, t, actions: a }),
  };
}
const Rj = (e) => e.stopPropagation();
function Aj({ t: e, name: t, selected: n, onToggle: r }) {
  return s.jsx("button", {
    type: "button",
    role: "checkbox",
    "aria-checked": n,
    "aria-label": e(
      `${n ? "取消选择" : "选择"} ${t}`,
      `${n ? "Deselect" : "Select"} ${t}`,
    ),
    className: "ui-check",
    onClick: (o) => {
      (o.stopPropagation(), r());
    },
    children: s.jsx(bt, { size: 11, strokeWidth: 3, "aria-hidden": !0 }),
  });
}
function Lj({ m: e, job: t, expanded: n, detailId: r }) {
  const { t: o } = e,
    a = t.retry_count != null && t.retry_count > 0 ? t.retry_count : 0;
  return s.jsxs("button", {
    type: "button",
    className: "task-title",
    "aria-expanded": n,
    "aria-controls": n ? r : void 0,
    title: n ? o("收起详情", "Hide details") : o("查看详情"),
    children: [
      s.jsx("span", { className: "task-name", children: e.name }),
      (e.typeLabel || e.platformLabel || a > 0) &&
        s.jsxs("span", {
          className: "task-subs",
          children: [
            e.typeLabel &&
              s.jsx("span", { className: "task-sub", children: e.typeLabel }),
            e.platformLabel &&
              s.jsx("span", {
                className: "task-sub",
                children: e.platformLabel,
              }),
            a > 0 &&
              s.jsx("span", {
                className: "task-sub",
                title: t.last_retry_at
                  ? o(
                      `最近重试于 ${t.last_retry_at}`,
                      `Last retried ${t.last_retry_at}`,
                    )
                  : void 0,
                children: o(
                  `已重试 ${a} 次`,
                  `Retried ${a} ${a === 1 ? "time" : "times"}`,
                ),
              }),
          ],
        }),
      t.subscription != null &&
        s.jsx("span", {
          className: "task-badge",
          "data-testid": "job-subscription-badge",
          children: o("自动", "Auto"),
        }),
    ],
  });
}
function Am({ m: e, job: t, liveProgress: n }) {
  const r = e.noteTail ? `${e.note} · ${e.noteTail}` : (e.note ?? void 0);
  return s.jsxs("div", {
    className: "task-meta",
    children: [
      e.active && s.jsx(nj, { progress: n ?? null, status: t.status }),
      e.count && s.jsx("span", { className: "num", children: e.count }),
      e.note &&
        s.jsx("span", {
          className: "task-note truncate text-muted",
          title: r,
          children: e.note,
        }),
      e.noteTail &&
        s.jsxs("span", {
          className: "flex-none",
          title: r,
          children: ["· ", e.noteTail],
        }),
      e.timestamp != null &&
        s.jsxs("span", {
          className: "flex-none",
          children: [e.note && "· ", s.jsx(ej, { createdAt: e.timestamp })],
        }),
    ],
  });
}
function Lm({ m: e, failureCount: t, handlers: n }) {
  const { t: r, primary: o } = e;
  if (o.kind === "none") return null;
  const a = {
      "retry-failures":
        o.label === "重试"
          ? r("重试", "Retry")
          : r(`重试失败项 (${t})`, `Retry failed (${t})`),
    },
    i = {
      cancel: `${r(o.label)} ${e.name}`,
      "open-dir": r("打开输出目录", "Open output folder"),
    },
    l = s.jsx("button", {
      type: "button",
      className: `ui-button ui-button-sm disabled:opacity-50 ${o.tint ? "ui-button-tint" : "ui-button-secondary"}`,
      disabled: o.disabled,
      title: o.disabled ? void 0 : e.primaryHint,
      "aria-label": i[o.kind],
      onClick: n[o.kind],
      children: a[o.kind] ?? r(o.label),
    });
  return o.disabled && e.primaryReason
    ? s.jsx("span", { title: e.primaryReason, children: l })
    : l;
}
function Ij(e) {
  const { job: t, expanded: n, liveProgress: r, onToggleSelect: o } = e,
    a = d.useId(),
    i = Rm({ ...e, handlers: e }),
    l = {
      cancel: e.onCancel,
      "open-dir": e.onOpenDir,
      "retry-failures": e.onRetryFailures,
      rerun: e.onRerun,
    },
    c = ["task-row", o ? "sel" : "", n ? "open" : ""].filter(Boolean).join(" ");
  return s.jsxs("div", {
    className: c,
    "data-job": t.job_id,
    children: [
      s.jsxs("div", {
        className: "task-row-head",
        onClick: e.onToggleExpand,
        children: [
          o &&
            s.jsx(Aj, {
              t: i.t,
              name: i.name,
              selected: e.selected ?? !1,
              onToggle: o,
            }),
          s.jsx("span", {
            className: "task-mark",
            children: s.jsx(wl, { urlType: i.urlType }),
          }),
          s.jsxs("div", {
            className: "task-mid",
            children: [
              s.jsx(Lj, { m: i, job: t, expanded: n, detailId: a }),
              s.jsx(Am, { m: i, job: t, liveProgress: r }),
            ],
          }),
          s.jsx(vl, { status: i.pill }),
          s.jsxs("div", {
            className: "task-act",
            onClick: Rj,
            children: [
              s.jsx(Lm, { m: i, failureCount: e.failureCount, handlers: l }),
              s.jsx(hm, { items: i.overflowItems }),
            ],
          }),
        ],
      }),
      n &&
        s.jsxs("div", {
          className: "task-detail",
          id: a,
          children: [
            s.jsx(fj, {
              job: t,
              terminal: i.terminal,
              done: i.done,
              counts: i.counts,
            }),
            s.jsx(yh, {
              jobId: t.job_id,
              platform: i.platform ?? void 0,
              taskReturnTo: e.taskReturnTo,
            }),
          ],
        }),
    ],
  });
}
function Dj({ job: e }) {
  return s.jsx("div", {
    className: "task-row",
    children: s.jsxs("div", {
      className: "task-row-head",
      children: [
        s.jsx("span", {
          className: "task-mark",
          children: s.jsx(wl, { urlType: jm(e) }),
        }),
        s.jsx("span", { className: "task-name", children: Em(e.url) }),
        s.jsx(vl, { status: e.status }),
      ],
    }),
  });
}
class Mj extends ji.Component {
  constructor() {
    super(...arguments);
    K(this, "state", { hasError: !1 });
  }
  static getDerivedStateFromError() {
    return { hasError: !0 };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
function EA(e) {
  return s.jsx(Mj, {
    fallback: s.jsx(Dj, { job: e.job }),
    children: s.jsx(Ij, { ...e }),
  });
}
const jr = () => {},
  Oj = (e) => e.stopPropagation();
function $j({ job: e, liveProgress: t, onOpen: n, onCancel: r, onOpenDir: o }) {
  const a = _((u) => u.activeJobId),
    l = Rm({
      job: e,
      failureCount: 0,
      activeJobId: a,
      liveProgress: t,
      handlers: {
        onCancel: r,
        onOpenDir: o,
        onRerun: jr,
        onRetryFailures: jr,
        onDelete: jr,
        onCopyUrl: jr,
        onExportLog: jr,
      },
    }),
    c = l.primary.kind === "cancel" || l.primary.kind === "open-dir";
  return s.jsx("div", {
    className: "task-row",
    "data-job": e.job_id,
    children: s.jsxs("div", {
      className: "task-row-head",
      onClick: n,
      children: [
        s.jsx("span", {
          className: "task-mark",
          children: s.jsx(wl, { urlType: l.urlType }),
        }),
        s.jsxs("div", {
          className: "task-mid",
          children: [
            s.jsxs("button", {
              type: "button",
              className: "task-title",
              title: l.t("在任务中心查看", "View in Tasks"),
              children: [
                s.jsx("span", { className: "task-name", children: l.name }),
                l.typeLabel &&
                  s.jsx("span", {
                    className: "task-subs",
                    children: s.jsx("span", {
                      className: "task-sub",
                      children: l.typeLabel,
                    }),
                  }),
              ],
            }),
            s.jsx(Am, { m: l, job: e, liveProgress: t }),
          ],
        }),
        s.jsx(vl, { status: l.pill }),
        s.jsx("div", {
          className: "task-act",
          onClick: Oj,
          children:
            c &&
            s.jsx(Lm, {
              m: l,
              failureCount: 0,
              handlers: {
                cancel: r,
                "open-dir": o,
                "retry-failures": void 0,
                rerun: void 0,
              },
            }),
        }),
      ],
    }),
  });
}
const ju = { running: 0, attention: 1, ended: 2 };
function Uj(e) {
  return [...e].sort((t, n) => ju[os(t).group] - ju[os(n).group]);
}
function Fj(e) {
  const t = e
      .filter((o) => Ds(o.status))
      .map((o) => `${o.job_id} ${Cm(o) ?? ""}`).join(`
`),
    { ids: n, platforms: r } = d.useMemo(() => {
      const o = t
          ? t
              .split(
                `
`,
              )
              .map((i) => i.split(" "))
          : [],
        a = o.filter(([, i]) => i).map(([i, l]) => [i, l]);
      return { ids: o.map(([i]) => i), platforms: Object.fromEntries(a) };
    }, [t]);
  return LC(n, r);
}
function zj({ tasks: e, onRefresh: t }) {
  const n = F(),
    r = Je(),
    o = Fj(e),
    a = d.useMemo(() => Uj(e), [e]),
    i = async (c) => {
      const { failed: u } = await DC([c.job_id]);
      (u.length > 0
        ? D.errorFrom(u[0])
        : D.info(n("已取消 1 个进行中任务", "Cancelled 1 running task")),
        t());
    },
    l = async (c) => {
      if (c.last_output_dir)
        try {
          await window.api.openPath(c.last_output_dir);
        } catch (u) {
          D.errorFrom(u);
        }
    };
  return s.jsx("div", {
    className: "wb-task-rows",
    children: a.map((c) =>
      s.jsx(
        $j,
        {
          job: c,
          liveProgress: o[c.job_id] ?? null,
          onOpen: () => r(`/batch?job_id=${encodeURIComponent(c.job_id)}`),
          onCancel: () => void i(c),
          onOpenDir: () => void l(c),
        },
        c.job_id,
      ),
    ),
  });
}
function Bj({
  tasks: e,
  running: t,
  loading: n,
  loadError: r,
  onRetry: o,
  onRefresh: a,
}) {
  const i = F(),
    l = _((u) => u.uiLanguage) === "en-US",
    c = n
      ? s.jsx("p", {
          role: "status",
          className: "py-5 text-sm text-muted",
          children: i("正在读取任务…", "Loading tasks…"),
        })
      : e.length
        ? s.jsxs(s.Fragment, {
            children: [
              s.jsx(zj, { tasks: e, onRefresh: a }),
              s.jsx(YC, {
                title: i(
                  "再贴一个链接，新任务会出现在这里",
                  "Paste another link and the new task appears here",
                ),
                description: i(
                  "完整的任务记录在任务中心",
                  "The full task history is in Tasks",
                ),
              }),
            ],
          })
        : s.jsxs("div", {
            className: "workbench-empty",
            children: [
              s.jsx(xl, { scene: "batch", size: 110 }),
              s.jsx("p", { children: i("提交链接后，任务会出现在这里。") }),
            ],
          });
  return s.jsxs("section", {
    className: "workbench-tasks workbench-card",
    "aria-labelledby": "wb-tasks-title",
    "data-lang": l ? "en" : void 0,
    children: [
      s.jsxs("div", {
        className: "wb-card-head",
        children: [
          s.jsx("h2", { id: "wb-tasks-title", children: i("任务") }),
          t !== void 0 &&
            s.jsx("span", {
              className: "wb-count",
              children: i(`${t} 个进行中`, `${t} running`),
            }),
          s.jsxs(Kt, {
            to: "/batch",
            className: "wb-more",
            children: [
              i("任务中心"),
              s.jsx(Li, { size: 14, "aria-hidden": !0 }),
            ],
          }),
        ],
      }),
      r &&
        s.jsx(Xr, {
          error: !0,
          actions: s.jsx("button", {
            type: "button",
            className: "ui-button ui-button-secondary ui-button-sm",
            onClick: o,
            children: i("重试"),
          }),
          children: i(
            "部分任务信息读取失败，已保留可用内容。",
            "Some task information could not be loaded. Available content is kept.",
          ),
        }),
      c,
    ],
  });
}
function Ms({ platform: e, children: t, promo: n }) {
  var u, f;
  const r = F(),
    { data: o, retry: a, refresh: i } = bC(e),
    l = K2(e),
    c = we[e];
  return s.jsx(Q2, {
    info: l.info,
    claim: l.claim,
    children: s.jsxs("div", {
      className: "workbench-layout dz-art",
      "data-testid": `${e}-workbench-layout`,
      children: [
        s.jsxs("div", {
          className: "wb-main",
          children: [
            s.jsxs("section", {
              className: "workbench-composer",
              "aria-label": r(`${c}链接任务`, `${r(c)} link task`),
              children: [
                s.jsx("span", {
                  className: "wb-geo",
                  "aria-hidden": "true",
                  children: s.jsx(X2, {}),
                }),
                !l.claimed && l.gate,
                t,
              ],
            }),
            n && s.jsx("div", { className: "workbench-promo", children: n }),
            s.jsx(Bj, {
              tasks: o.tasks,
              running: (u = o.summary) == null ? void 0 : u.running,
              loading: o.loading,
              loadError: o.loadError,
              onRetry: a,
              onRefresh: i,
            }),
          ],
        }),
        s.jsxs("div", {
          className: "wb-side",
          children: [s.jsx(uC, { data: o }), s.jsx(jT, { platform: e })],
        }),
        s.jsx(iC, {
          works: o.works,
          loading: o.worksLoading,
          savedToday: (f = o.summary) == null ? void 0 : f.today_saved,
        }),
      ],
    }),
  });
}
const Wj = {
    "zh-CN": {
      region: "推广内容",
      pause: "暂停轮播",
      resume: "继续轮播",
      picker: "选择要显示的内容",
      show: (e) => `显示第 ${e} 条`,
      position: (e, t) => `第 ${e} 条，共 ${t} 条`,
      close: "关闭，下次打开时再显示",
      sponsored: "广告",
      open: "在浏览器中打开",
      openInApp: "在应用内打开",
      opening: "正在打开…",
      gone: "这条推广已下线",
      failed: "没能打开，请稍后再试",
    },
    "en-US": {
      region: "Promotions",
      pause: "Pause rotation",
      resume: "Resume rotation",
      picker: "Choose what to show",
      show: (e) => `Show item ${e}`,
      position: (e, t) => `Item ${e} of ${t}`,
      close: "Hide until next launch",
      sponsored: "Ad",
      open: "Open in browser",
      openInApp: "Open in Video Download Tool",
      opening: "Opening…",
      gone: "This promotion has ended",
      failed: "Couldn't open it. Try again later.",
    },
  },
  Im = "douzy.ui.promoBanner.dismissed.v2",
  Hj = new Set(["storage_locked", "upgrade_required", "rebind_required"]);
function Dm(e) {
  return e
    ? e.kind === "unactivated"
      ? !0
      : e.kind === "blocked"
        ? !Hj.has(e.reason)
        : !1
    : !1;
}
function Yj(e) {
  return (e == null ? void 0 : e.kind) === "active"
    ? typeof e.entitlementExpiresAt == "number"
    : Dm(e);
}
function Vj(e, { language: t, freeAudience: n, nonLifetimeAudience: r }) {
  return e.filter(
    (o) =>
      o.lang === t &&
      (n || (o.audience === "all" && !o.sponsored)) &&
      (r || !o.hideForLifetime),
  );
}
function qj() {
  try {
    return sessionStorage.getItem(Im) !== null;
  } catch {
    return !1;
  }
}
function Xj() {
  try {
    sessionStorage.setItem(Im, "1");
  } catch {}
}
const Gj = "promo-fill",
  Mm = "(prefers-reduced-motion: reduce)";
function Jj() {
  try {
    return window.matchMedia(Mm).matches;
  } catch {
    return !1;
  }
}
function Kj() {
  const [e, t] = d.useState(Jj);
  return (
    d.useEffect(() => {
      let n;
      try {
        n = window.matchMedia(Mm);
      } catch {
        return;
      }
      const r = () => t(n.matches);
      return (
        n.addEventListener("change", r),
        () => n.removeEventListener("change", r)
      );
    }, []),
    e
  );
}
function Qj() {
  const [e, t] = d.useState(() => document.visibilityState !== "hidden");
  return (
    d.useEffect(() => {
      const n = () => t(document.visibilityState !== "hidden");
      return (
        document.addEventListener("visibilitychange", n),
        () => document.removeEventListener("visibilitychange", n)
      );
    }, []),
    e
  );
}
function Zj(e) {
  const [t, n] = d.useState(!0);
  return (
    d.useEffect(() => {
      const r = e.current;
      if (!r || typeof IntersectionObserver > "u") return;
      const o = new IntersectionObserver(([a]) =>
        n((a == null ? void 0 : a.isIntersecting) ?? !0),
      );
      return (o.observe(r), () => o.disconnect());
    }, [e]),
    t
  );
}
function eE(e) {
  if (!(e instanceof Element)) return !1;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function tE(e, t) {
  const [n, r] = d.useState(0),
    [o, a] = d.useState(!1),
    [i, l] = d.useState(!1),
    [c, u] = d.useState(!1),
    f = Kj(),
    h = Qj(),
    m = Zj(t),
    g = e > 0 ? Math.min(n, e - 1) : 0,
    b = e > 1 && !f,
    p = o || i || c || !m || !h,
    y = d.useCallback((k) => r(e > 0 ? ((k % e) + e) % e : 0), [e]),
    x = d.useCallback(() => a((k) => !k), []);
  return {
    index: g,
    auto: b,
    paused: p,
    held: o,
    goTo: y,
    toggleHeld: x,
    handlers: {
      onPointerEnter: () => l(!0),
      onPointerLeave: () => l(!1),
      onFocus: (k) => u(eE(k.target)),
      onBlur: (k) => {
        k.currentTarget.contains(k.relatedTarget) || u(!1);
      },
      onAnimationEnd: (k) => {
        k.animationName === Gj && b && !p && y(g + 1);
      },
    },
  };
}
const nE = { slides: [] };
function rE() {
  const [e, t] = d.useState(nE);
  return (
    d.useEffect(() => {
      var i;
      const n = (i = window.api) == null ? void 0 : i.promo;
      if (!n) return;
      let r = !1,
        o = !1;
      const a = n.onChanged((l) => {
        ((o = !0), t(l));
      });
      return (
        n
          .getSnapshot()
          .then((l) => {
            !r && !o && t(l);
          })
          .catch(() => {}),
        () => {
          ((r = !0), a());
        }
      );
    }, []),
    e
  );
}
const Eu = 0.5,
  oE = 1e3;
function sE(e) {
  return Array.from(e.querySelectorAll("img")).some((t) => {
    const n = getComputedStyle(t);
    return (
      n.display !== "none" &&
      n.visibility !== "hidden" &&
      t.complete &&
      t.naturalWidth > 0
    );
  });
}
function aE(e) {
  const t = e.getBoundingClientRect(),
    n = Math.max(0, Math.min(window.innerWidth - 1, t.x + t.width / 2)),
    r = Math.max(0, Math.min(window.innerHeight - 1, t.y + t.height / 2)),
    o = document.elementFromPoint(n, r);
  return o !== null && e.contains(o);
}
class iE {
  constructor(t, n) {
    K(this, "ratio", 0);
    K(this, "timer");
    K(this, "done", !1);
    K(this, "stopped", !1);
    K(this, "reporting", !1);
    K(this, "intersection");
    K(this, "theme");
    K(this, "overlays");
    K(this, "update", () => {
      this.eligible()
        ? this.timer === void 0 && (this.timer = setTimeout(this.report, oE))
        : (clearTimeout(this.timer), (this.timer = void 0));
    });
    K(this, "report", () => {
      ((this.timer = void 0),
        this.eligible() &&
          ((this.reporting = !0),
          this.record()
            .then((t) => {
              ((this.done = t), t && this.stop());
            })
            .catch(() => {})
            .finally(() => {
              this.reporting = !1;
            })));
    });
    ((this.root = t),
      (this.record = n),
      (this.intersection = new IntersectionObserver(
        ([r]) => {
          ((this.ratio =
            r != null && r.isIntersecting ? r.intersectionRatio : 0),
            this.update());
        },
        { threshold: [0, Eu] },
      )),
      (this.theme = new MutationObserver(this.update)),
      this.theme.observe(document.documentElement, {
        attributes: !0,
        attributeFilter: ["data-theme"],
      }),
      (this.overlays = new MutationObserver(this.update)),
      this.overlays.observe(document.body, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ["class", "style", "hidden", "open", "aria-hidden"],
      }),
      this.intersection.observe(t),
      t.addEventListener("load", this.update, !0),
      t.addEventListener("error", this.update, !0),
      document.addEventListener("visibilitychange", this.update),
      window.addEventListener("focus", this.update),
      window.addEventListener("blur", this.update));
  }
  eligible() {
    return (
      !this.stopped &&
      !this.done &&
      !this.reporting &&
      this.ratio >= Eu &&
      document.visibilityState === "visible" &&
      document.hasFocus() &&
      sE(this.root) &&
      aE(this.root)
    );
  }
  stop() {
    ((this.stopped = !0),
      clearTimeout(this.timer),
      this.intersection.disconnect(),
      this.theme.disconnect(),
      this.overlays.disconnect(),
      this.root.removeEventListener("load", this.update, !0),
      this.root.removeEventListener("error", this.update, !0),
      document.removeEventListener("visibilitychange", this.update),
      window.removeEventListener("focus", this.update),
      window.removeEventListener("blur", this.update));
  }
}
function lE(e, t, n) {
  d.useEffect(() => {
    var i;
    const r = e.current,
      o = (i = window.api) == null ? void 0 : i.promo;
    if (
      !r ||
      !n ||
      !(o != null && o.recordImpression) ||
      typeof IntersectionObserver > "u"
    )
      return;
    const a = new iE(r, () => o.recordImpression(t.id));
    return () => a.stop();
  }, [e, t.id, t.image, t.imageDark, n]);
}
const cE = { inert: "" },
  uE = {
    app: { Icon: Gb, text: "openInApp", state: "" },
    browser: { Icon: Ai, text: "open", state: "" },
  },
  dE = {
    busy: { Icon: Kn, text: "opening", state: "is-busy" },
    gone: { Icon: Sn, text: "gone", state: "is-error" },
    failed: { Icon: Sn, text: "failed", state: "is-error" },
  };
function fE(e) {
  return e.ok ? null : e.code === "not_found" ? "gone" : "failed";
}
function hE() {
  const e = _((u) => u.uiLanguage),
    t = ne((u) => u.status),
    n = rE(),
    [r, o] = d.useState(qj),
    a = Dm(t),
    i = Yj(t),
    l = d.useMemo(
      () =>
        Vj(n.slides, { language: e, freeAudience: a, nonLifetimeAudience: i }),
      [n, e, a, i],
    );
  if (r || l.length === 0) return null;
  const c = () => {
    (Xj(), o(!0));
  };
  return s.jsx(pE, { slides: l, copy: Wj[e], onDismiss: c });
}
function mE() {
  const [e, t] = d.useState(null),
    n = d.useRef(!1),
    r = d.useRef(!0);
  d.useEffect(
    () => (
      (r.current = !0),
      () => {
        r.current = !1;
      }
    ),
    [],
  );
  const o = d.useCallback((a) => {
    var l;
    const i = (l = window.api) == null ? void 0 : l.promo;
    !i ||
      n.current ||
      ((n.current = !0),
      t({ id: a, phase: "busy" }),
      i
        .open(a)
        .then(fE)
        .catch(() => "failed")
        .then((c) => {
          ((n.current = !1), r.current && t(c ? { id: a, phase: c } : null));
        }));
  }, []);
  return { state: e, open: o };
}
function pE({ slides: e, copy: t, onDismiss: n }) {
  const r = d.useRef(null),
    o = tE(e.length, r),
    a = mE(),
    i = d.useId(),
    l = e.length < 2,
    c = ["promo", o.auto && "is-auto", o.paused && "is-paused"]
      .filter(Boolean)
      .join(" ");
  return s.jsxs("section", {
    ref: r,
    className: c,
    "aria-roledescription": l ? void 0 : "carousel",
    "aria-label": t.region,
    "data-testid": "promo-banner",
    ...o.handlers,
    children: [
      !l && s.jsx(gE, { slides: e, carousel: o, copy: t }),
      s.jsx("div", {
        className: "promo__slides",
        "aria-live": o.auto && !o.held ? "off" : "polite",
        children: e.map((u, f) => {
          var h;
          return s.jsx(
            yE,
            {
              slide: u,
              idPrefix: `${i}${u.id}`,
              label: l ? null : t.position(f + 1, e.length),
              current: f === o.index,
              phase:
                ((h = a.state) == null ? void 0 : h.id) === u.id
                  ? a.state.phase
                  : null,
              copy: t,
              onOpen: a.open,
            },
            u.id,
          );
        }),
      }),
      s.jsx("button", {
        type: "button",
        className: "promo__close",
        "aria-label": t.close,
        title: t.close,
        onClick: n,
        children: s.jsx(Ct, { "aria-hidden": !0 }),
      }),
    ],
  });
}
function gE({ slides: e, carousel: t, copy: n }) {
  const r = t.held ? n.resume : n.pause;
  return s.jsxs("div", {
    className: "promo__bar",
    children: [
      t.auto &&
        s.jsx("button", {
          type: "button",
          className: "promo__toggle",
          "aria-label": r,
          title: r,
          onClick: t.toggleHeld,
          children: t.held
            ? s.jsx(zd, { "aria-hidden": !0 })
            : s.jsx(hv, { "aria-hidden": !0 }),
        }),
      s.jsx("div", {
        className: "promo__picker",
        role: "group",
        "aria-label": n.picker,
        children: e.map((o, a) =>
          s.jsx(
            "button",
            {
              type: "button",
              className: "promo__dot",
              "aria-label": n.show(a + 1),
              "aria-current": a === t.index,
              onClick: () => t.goTo(a),
              children: s.jsx("span", {
                className: "promo__track",
                children: s.jsx("span", { className: "promo__fill" }),
              }),
            },
            o.id,
          ),
        ),
      }),
    ],
  });
}
function yE({
  slide: e,
  idPrefix: t,
  label: n,
  current: r,
  phase: o,
  copy: a,
  onOpen: i,
}) {
  const l = d.useRef(null);
  lE(l, e, r);
  const c = `${t}-desc`,
    u = `${t}-where`;
  return s.jsxs("div", {
    ref: l,
    className: r ? "promo__slide is-current" : "promo__slide",
    role: n ? "group" : void 0,
    "aria-roledescription": n ? "slide" : void 0,
    "aria-label": n ?? void 0,
    "aria-hidden": r ? void 0 : !0,
    "aria-busy": o === "busy" ? !0 : void 0,
    ...(r ? {} : cE),
    children: [
      s.jsx(xE, { slide: e }),
      s.jsxs("div", {
        className: "promo__copy",
        children: [
          s.jsx("p", {
            className: "promo__title",
            children: s.jsx("button", {
              type: "button",
              className: "promo__link",
              "aria-describedby": `${c} ${u}`,
              onClick: () => i(e.id),
              children: s.jsx("span", {
                className: "promo__label",
                children: e.title,
              }),
            }),
          }),
          s.jsx("p", {
            className: "promo__desc",
            id: c,
            children: e.description,
          }),
          s.jsx(bE, { id: u, phase: o, opensIn: e.opensIn, copy: a }),
        ],
      }),
      e.sponsored &&
        s.jsx("span", { className: "promo__tag", children: a.sponsored }),
    ],
  });
}
function bE({ id: e, phase: t, opensIn: n, copy: r }) {
  const o = t ? dE[t] : uE[n];
  return s.jsxs("p", {
    className: o.state ? `promo__where ${o.state}` : "promo__where",
    id: e,
    children: [
      s.jsx(o.Icon, { "aria-hidden": !0 }),
      s.jsx("span", { children: r[o.text] }),
    ],
  });
}
function xE({ slide: e }) {
  const t = { "--promo-focus": e.focus };
  return e.imageDark
    ? s.jsxs("figure", {
        className: "promo__art",
        children: [
          s.jsx("img", {
            className: "is-dark-art",
            src: e.imageDark,
            alt: "",
            style: t,
            draggable: !1,
          }),
          s.jsx("img", {
            className: "is-light-art",
            src: e.image,
            alt: "",
            style: t,
            draggable: !1,
          }),
        ],
      })
    : s.jsx("figure", {
        className: "promo__art",
        children: s.jsx("img", {
          src: e.image,
          alt: "",
          style: t,
          draggable: !1,
        }),
      });
}
function vE() {
  const e = F();
  return s.jsx(gh, {
    message: e(
      "页面未能加载。你仍可从侧栏打开其他页面。",
      "This page could not load. You can still open other pages from the sidebar.",
    ),
    children: s.jsx(nl, {}),
  });
}
function Se(e) {
  const t = d.lazy(e);
  return function () {
    return s.jsx(tl, { fallback: s.jsx(vE, {}), children: s.jsx(t, {}) });
  };
}
const wE = Se(() =>
    pe(
      () => import("./BatchDownload-j-dg4iaz.js"),
      __vite__mapDeps([7, 1, 2, 8, 9, 10, 11, 12]),
      import.meta.url,
    ),
  ),
  kE = Se(() =>
    pe(
      () => import("./FollowingPage-BU9ATMXO.js"),
      __vite__mapDeps([13, 1, 2, 14, 15, 16, 9, 12, 17, 18, 19, 20, 21]),
      import.meta.url,
    ),
  ),
  SE = Se(() =>
    pe(
      () => import("./History-CnptUEUs.js"),
      __vite__mapDeps([22, 1, 2, 23, 14, 24, 25, 26]),
      import.meta.url,
    ),
  ),
  _E = Se(() =>
    pe(
      () => import("./MyContentPage-B5n1Q7ZL.js"),
      __vite__mapDeps([27, 1, 2, 28]),
      import.meta.url,
    ),
  ),
  TE = Se(() =>
    pe(
      () => import("./CollectMixesSubTab-BWxUu6DL.js"),
      __vite__mapDeps([29, 1, 2, 26, 19, 9, 30, 28, 12, 25, 31, 15]),
      import.meta.url,
    ),
  ),
  CE = Se(() =>
    pe(
      () => import("./CollectsSubTab-2fbacgQ4.js"),
      __vite__mapDeps([32, 1, 2, 30, 9, 19, 28, 12, 25, 31, 15, 33, 26]),
      import.meta.url,
    ),
  ),
  jE = Se(() =>
    pe(
      () => import("./LikesSubTab-BJOb1Cwt.js"),
      __vite__mapDeps([34, 1, 2, 30, 9, 19, 28, 12, 25, 31, 15, 33, 26]),
      import.meta.url,
    ),
  ),
  EE = Se(() =>
    pe(
      () => import("./PluginCenter-DROVt-Zz.js"),
      __vite__mapDeps([35, 1, 2, 16, 36, 14, 9]),
      import.meta.url,
    ),
  ),
  NE = Se(() =>
    pe(
      () => import("./Settings-Cuw3F74I.js"),
      __vite__mapDeps([
        37, 1, 2, 14, 38, 16, 36, 39, 5, 8, 21, 40, 17, 15, 9, 18, 10, 31, 41,
        4,
      ]),
      import.meta.url,
    ),
  ),
  PE = Se(() =>
    pe(
      () => import("./SubscriptionsPage-Dl5S3o4T.js"),
      __vite__mapDeps([42, 1, 2, 14, 24, 8, 15, 17, 38, 5]),
      import.meta.url,
    ),
  ),
  RE = Se(() =>
    pe(
      () => import("./TasksCenter-GadIABG5.js"),
      __vite__mapDeps([43, 1, 2, 23, 8, 39, 14, 26, 3]),
      import.meta.url,
    ),
  ),
  AE = Se(() =>
    pe(
      () => import("./TelegramWorkbench-BVXbU1WK.js"),
      __vite__mapDeps([44, 1, 2, 12, 40, 45]),
      import.meta.url,
    ),
  ),
  LE = Se(() =>
    pe(
      () => import("./YouTubeWorkbench-ChcQwjx7.js"),
      __vite__mapDeps([46, 1, 2, 14, 11, 12, 45, 6, 20, 4]),
      import.meta.url,
    ),
  ),
  IE = Se(() =>
    pe(
      () => import("./InstagramWorkbench-D1ZUbotl.js"),
      __vite__mapDeps([47, 1, 2]),
      import.meta.url,
    ),
  ),
  DE = Se(() =>
    pe(
      () => import("./XWorkbench-BsMKTa66.js"),
      __vite__mapDeps([48, 1, 2, 11, 12]),
      import.meta.url,
    ),
  );
function Wo({ children: e }) {
  const t = _((n) => n.currentPlatform);
  return t === "instagram"
    ? s.jsx(be, { to: "/instagram", replace: !0 })
    : t === "x"
      ? s.jsx(be, { to: "/x", replace: !0 })
      : ze(t)
        ? t === "tiktok"
          ? s.jsx(be, { to: "/", replace: !0 })
          : t === "youtube"
            ? s.jsx(be, { to: "/youtube", replace: !0 })
            : s.jsx(s.Fragment, { children: e })
        : s.jsx(be, { to: "/telegram", replace: !0 });
}
function ME() {
  const e = _((t) => t.currentPlatform);
  return e === "telegram"
    ? s.jsx(be, { to: "/telegram", replace: !0 })
    : e === "youtube"
      ? s.jsx(be, { to: "/youtube", replace: !0 })
      : e === "instagram"
        ? s.jsx(be, { to: "/instagram", replace: !0 })
        : e === "x"
          ? s.jsx(be, { to: "/x", replace: !0 })
          : s.jsx(Ms, {
              platform: e,
              promo: null,
              children: s.jsx(z_, {}, e),
            });
}
function OE({ children: e }) {
  const t = _((n) => n.currentPlatform);
  return s.jsx(qt, { platform: t, children: e });
}
function $E() {
  const e = _((n) => n.currentPlatform),
    t = _((n) => n.setCurrentPlatform);
  return (
    d.useEffect(() => {
      e !== "telegram" && t("telegram");
    }, [e, t]),
    e !== "telegram"
      ? null
      : s.jsx(qt, {
          platform: "telegram",
          children: s.jsx(Ms, {
            platform: "telegram",
            children: s.jsx(AE, {}),
          }),
        })
  );
}
function Nu({ platform: e }) {
  const t = _((r) => r.currentPlatform),
    n = _((r) => r.setCurrentPlatform);
  return (
    d.useEffect(() => {
      t !== e && n(e);
    }, [t, n, e]),
    t !== e
      ? null
      : s.jsx(qt, {
          platform: e,
          children: s.jsx(Ms, {
            platform: e,
            children: e === "x" ? s.jsx(DE, {}) : s.jsx(IE, {}),
          }),
        })
  );
}
function Pu({ children: e }) {
  return s.jsx(s.Fragment, { children: e });
}
function UE() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx(de, {
        path: "/batch-download",
        element: s.jsx(qt, {
          platform: "douyin",
          children: s.jsx(Wo, { children: s.jsx(wE, {}) }),
        }),
      }),
      s.jsx(de, {
        path: "/following",
        element: s.jsx(qt, {
          platform: "douyin",
          children: s.jsx(Wo, { children: s.jsx(kE, {}) }),
        }),
      }),
      s.jsx(de, {
        path: "/subscriptions",
        element: s.jsx(qt, {
          platform: "douyin",
          children: s.jsx(Wo, { children: s.jsx(PE, {}) }),
        }),
      }),
    ],
  });
}
function FE() {
  return s.jsxs(de, {
    path: "/my-content",
    element: s.jsx(qt, {
      platform: "douyin",
      children: s.jsx(Wo, { children: s.jsx(_E, {}) }),
    }),
    children: [
      s.jsx(de, {
        index: !0,
        element: s.jsx(be, { to: "collects", replace: !0 }),
      }),
      s.jsx(de, { path: "collects", element: s.jsx(CE, {}) }),
      s.jsx(de, { path: "collectmixes", element: s.jsx(TE, {}) }),
      s.jsx(de, { path: "likes", element: s.jsx(jE, {}) }),
    ],
  });
}
function zE() {
  const e = F();
  return s.jsx(d.Suspense, {
    fallback: s.jsx("div", {
      role: "status",
      className: "text-muted",
      children: e("加载中…", "Loading…"),
    }),
    children: s.jsxs(Eg, {
      children: [
        s.jsx(de, { path: "/plugins", element: s.jsx(EE, {}) }),
        s.jsx(de, {
          path: "/",
          element: s.jsx(OE, { children: s.jsx(ME, {}) }),
        }),
        UE(),
        FE(),
        s.jsx(de, {
          path: "/youtube",
          element: s.jsx(qt, {
            platform: "youtube",
            children: s.jsx(Ms, {
              platform: "youtube",
              children: s.jsx(LE, {}),
            }),
          }),
        }),
        s.jsx(de, { path: "/telegram", element: s.jsx($E, {}) }),
        s.jsx(de, {
          path: "/instagram",
          element: s.jsx(Nu, { platform: "instagram" }),
        }),
        s.jsx(de, { path: "/x", element: s.jsx(Nu, { platform: "x" }) }),
        s.jsx(de, {
          path: "/batch",
          element: s.jsx(Pu, {
            children: s.jsx(fu, { children: s.jsx(RE, {}) }),
          }),
        }),
        s.jsx(de, {
          path: "/history",
          element: s.jsx(Pu, {
            children: s.jsx(fu, { children: s.jsx(SE, {}) }),
          }),
        }),
        s.jsx(de, { path: "/settings", element: s.jsx(NE, {}) }),
        s.jsx(de, { path: "*", element: s.jsx(be, { to: "/plugins" }) }),
      ],
    }),
  });
}
function BE(e, t, n, r) {
  if (e === "single") return { url: n, scope: "single" };
  if (t === "collection") {
    const i = { url: n, scope: "batch" },
      l = r.number.mix;
    return (
      typeof l == "number" &&
        Number.isFinite(l) &&
        l > 0 &&
        (i.number = { mix: l }),
      i
    );
  }
  const o = {
      url: n,
      scope: "batch",
      mode: r.mode.length > 0 ? [...r.mode] : ["post"],
      increment: r.increment,
    },
    a = {};
  for (const i of r.mode) {
    const l = r.number[i];
    typeof l == "number" && Number.isFinite(l) && l > 0 && (a[i] = l);
  }
  return (
    Object.keys(a).length > 0 && (o.number = a),
    r.startTime && (o.start_time = r.startTime),
    r.endTime && (o.end_time = r.endTime),
    o
  );
}
const WE = 5;
function Om(e, t, n) {
  return new Promise((r) => {
    let o = !1,
      a = null,
      i = null;
    const l = () => {
        if (!o) {
          if (((o = !0), a)) {
            try {
              a();
            } catch {}
            a = null;
          }
          (i !== null && (clearInterval(i), (i = null)), r());
        }
      },
      c = (f) => {
        const h = ie.getState().items.find((g) => g.id === t);
        if (!h || o) return;
        const m = hi(h, f);
        m.status !== "running" &&
          (ie
            .getState()
            ._updateItem(t, {
              ...m,
              rawError:
                ((m.status === "failed" || m.status === "partial") &&
                  f.error) ||
                null,
              endedAt: Date.now(),
            }),
          m.status === "failed" && ie.getState()._recordError("backend"),
          l());
      };
    _m(
      e,
      (f) => {
        o ||
          ((f.event === "done" ||
            f.event === "cancelled" ||
            (f.event === "error" && f.data.fatal)) &&
            A.getJob(e)
              .then((h) => {
                h && c(h);
              })
              .catch(() => {}));
      },
      n ?? void 0,
    )
      .then((f) => {
        if (o)
          try {
            f();
          } catch {}
        else a = f;
      })
      .catch(() => {});
    let u = 0;
    i = setInterval(async () => {
      if (!o)
        try {
          const f = await A.getJob(e);
          if (o) return;
          ((u = 0),
            (f.status === "cancelled" ||
              f.status === "success" ||
              f.status === "done" ||
              f.status === "failed") &&
              c(f));
        } catch (f) {
          f instanceof Ke && f.status === 404
            ? ((u += 1),
              u >= WE &&
                (ie
                  .getState()
                  ._updateItem(t, {
                    status: "failed",
                    error: "JOB_LOST",
                    rawError:
                      "后台服务重启导致任务中断，任务记录已丢失，请重新提交",
                    endedAt: Date.now(),
                  }),
                ie.getState()._recordError("backend"),
                l()))
            : (u = 0);
        }
    }, 3e3);
  });
}
function HE(e = !0) {
  const t = ie((l) => l.items),
    n = ie((l) => l.recoveryStatus);
  VE(n);
  const r = ie((l) => l.status),
    o = ie((l) => l.dispatchTick),
    a = _((l) => l.activeJobId),
    i = d.useRef(!1);
  (d.useEffect(() => {
    if (!e || n !== "ready" || r !== "running" || i.current || a !== null)
      return;
    const l = t.find((c) => c.status === "pending");
    l &&
      ((i.current = !0),
      YE(l).finally(() => {
        ((i.current = !1), ie.getState()._bumpDispatchTick());
      }));
  }, [r, t, a, o, e, n]),
    d.useEffect(() => {
      var c;
      const l = window.api;
      (c = l == null ? void 0 : l.setBatchActive) == null ||
        c.call(l, r === "running");
    }, [r]));
}
async function YE(e) {
  const { _updateItem: t, _recordError: n } = ie.getState(),
    { setActiveJobId: r, setActiveJobSummary: o } = _.getState();
  let a = e.kind,
    i = e.normalizedUrl,
    l = e.urlType;
  if (a === "short")
    try {
      const m = await zr(A.resolveUrl(e.normalizedUrl), 15e3);
      if (m.kind === "unsupported") {
        t(e.id, {
          status: "skipped",
          error: "UNSUPPORTED_URL",
          endedAt: Date.now(),
        });
        return;
      }
      ((a = m.kind),
        (l = m.url_type),
        (i = m.resolved_url),
        t(e.id, { kind: a, urlType: l, normalizedUrl: i }));
    } catch (m) {
      const g = ts(m);
      (t(e.id, {
        status: "failed",
        error: "SHORT_RESOLVE_FAILED",
        rawError: g.rawDetails,
        failureReason: g.userMessage,
        endedAt: Date.now(),
      }),
        n(g.class));
      return;
    }
  const c = or(ne.getState());
  if (a === "batch" && !c) {
    t(e.id, { status: "skipped", error: "PRO_REQUIRED", endedAt: Date.now() });
    return;
  }
  if (_.getState().douyinAuthStatus === "logged-out") {
    t(e.id, {
      status: "skipped",
      error: "LOGIN_REQUIRED",
      endedAt: Date.now(),
    });
    return;
  }
  if (a !== "single" && a !== "batch") {
    (t(e.id, {
      status: "failed",
      error: "SUBMIT_FAILED",
      rawError: `unsupported kind: ${String(a)}`,
      endedAt: Date.now(),
    }),
      n("unknown"));
    return;
  }
  i = Kh(i, _.getState().selfSecUid);
  const u = ie.getState().params,
    f = { ...BE(a, l, i, u), ...Cd(e.taskOptions) };
  t(e.id, { status: "running", jobId: null, startedAt: Date.now() });
  let h;
  try {
    h = (await A.submitDownload(f)).job_id;
  } catch (m) {
    const g = xe(i) ?? "douyin";
    if (
      fl(
        m,
        { platform: g, url: i, recordId: e.id, returnTo: "/batch-download" },
        fS,
      )
    ) {
      (t(e.id, { status: "pending", jobId: null, startedAt: null }),
        ie.getState().pauseQueue("platform_access"),
        D.warn(
          Qt(_.getState().uiLanguage)(
            "平台面板状态已变化，队列已暂停。完成确认后可继续。",
            "The platform panel changed, so the queue is paused. Confirm to continue.",
          ),
        ));
      return;
    }
    const b = ts(m),
      p = m && typeof m == "object" ? m.status : void 0;
    (t(e.id, {
      status: "failed",
      error:
        typeof p == "number" && p >= 400 && p < 500
          ? "SUBMIT_FAILED"
          : "SUBMISSION_UNKNOWN",
      rawError: b.rawDetails,
      failureReason: b.userMessage,
      endedAt: Date.now(),
    }),
      n(b.class),
      (b.class === "activation" ||
        b.class === "unauthenticated" ||
        b.class === "rate-limited") &&
        D.errorFrom(m),
      await new Promise((y) => setTimeout(y, 500)));
    return;
  }
  (t(e.id, {
    status: "running",
    jobId: h,
    submittedRequest: f,
    startedAt: Date.now(),
  }),
    r(h),
    o({
      jobId: h,
      url: i,
      source: "batch-download-page",
      platform: xe(i) ?? void 0,
    }),
    await Om(h, e.id, xe(i)),
    r(null),
    o(null));
}
function VE(e) {
  d.useEffect(() => {
    if (e !== "pending") return;
    let t = !0;
    const n = ie.getState().items;
    return (
      (async () => {
        try {
          const o = [];
          for (const a of n) {
            if (!a.jobId || a.status !== "running") {
              o.push(a);
              continue;
            }
            try {
              o.push(hi(a, await A.getJob(a.jobId)));
            } catch (i) {
              if (i instanceof Ke && i.status === 404) o.push(hi(a, null));
              else throw i;
            }
          }
          if (!t) return;
          if (ie.getState().items !== n) {
            ie.setState({ recoveryStatus: "ready" });
            return;
          }
          ie.setState({
            items: o,
            recoveryStatus: "ready",
            status: o.some(
              (a) => a.status === "pending" || a.status === "running",
            )
              ? "paused"
              : "completed",
          });
          for (const a of o.filter((i) => i.status === "running" && i.jobId)) {
            if (!t) return;
            (_.getState().setActiveJobId(a.jobId),
              await Om(a.jobId, a.id, "douyin"),
              _.getState().activeJobId === a.jobId &&
                _.getState().setActiveJobId(null));
          }
        } catch {
          t && ie.setState({ recoveryStatus: "error" });
        }
      })(),
      () => {
        t = !1;
      }
    );
  }, [e]);
}
const qE = 1e4;
let Er = null,
  ki = !1;
function Ru(e) {
  return new Promise((t, n) => {
    const r = setTimeout(
      () => n(new Error("Douyin account check timed out")),
      qE,
    );
    e.then(
      (o) => {
        (clearTimeout(r), t(o));
      },
      (o) => {
        (clearTimeout(r), n(o));
      },
    );
  });
}
function Po(e = "logged-out") {
  const t = _.getState();
  (t.setLoggedIn(!1),
    t.setSelfSecUid(null),
    t.setSelfProfile(null),
    t.setDouyinAuthStatus(e));
}
async function XE() {
  _.getState().setDouyinAuthStatus("checking");
  let e;
  try {
    e = await Ru(A.cookiesStatus());
  } catch {
    return (Po("failed"), "failed");
  }
  if (!e.logged_in) return (Po(), "logged-out");
  try {
    const t = await Ru(A.self());
    if (!t.sec_uid) return (Po(), "logged-out");
    const n = _.getState();
    return (
      n.setSelfSecUid(t.sec_uid),
      n.setSelfProfile(t),
      n.setLoggedIn(!0),
      n.setDouyinAuthStatus("logged-in"),
      "logged-in"
    );
  } catch (t) {
    const n = t instanceof Ke && t.status === 401 ? "logged-out" : "failed";
    return (Po(n), n);
  }
}
async function GE() {
  let e;
  do ((ki = !1), (e = await XE()));
  while (ki);
  return e;
}
function Wr(e = !1) {
  return Er
    ? (e && (ki = !0), Er)
    : ((Er = GE().finally(() => {
        Er = null;
      })),
      Er);
}
function JE() {
  d.useEffect(() => {
    var i, l;
    let e = !1;
    const t = [0, 500, 1500, 3e3];
    let n = 0;
    const r = () => {
      e ||
        Wr().then((c) => {
          e ||
            c !== "failed" ||
            n >= t.length - 1 ||
            ((n += 1), setTimeout(r, t[n]));
        });
    };
    r();
    const o = window.api.onCookiesChanged(() => {
        Wr(!0);
      }),
      a =
        (l = (i = window.api).onSidecarChanged) == null
          ? void 0
          : l.call(i, () => {
              Wr(!0);
            });
    return () => {
      ((e = !0), o(), a == null || a());
    };
  }, []);
}
function KE() {
  const e = ne(or),
    t = ie((r) => r.status),
    n = ie((r) => r.pauseQueue);
  d.useEffect(() => {
    !e && t === "running" && n("pro_required");
  }, [e, t, n]);
}
const QE = Me((e, t) => ({
  status: null,
  statusError: null,
  logs: null,
  logsError: null,
  networkCheck: { results: [], runningStep: null },
  busyFlag: null,
  refreshStatus: async () => {
    try {
      const n = await window.api.diagnostics.getSidecarStatus();
      "error" in n
        ? e({ status: null, statusError: n.error })
        : e({ status: n, statusError: null });
    } catch (n) {
      e({
        status: null,
        statusError: n instanceof Error ? n.message : String(n),
      });
    }
  },
  openLogs: async () => {
    try {
      const n = await window.api.diagnostics.getSidecarLogs();
      "error" in n
        ? e({ logs: null, logsError: n.error })
        : e({ logs: n.lines, logsError: null });
    } catch (n) {
      e({ logs: null, logsError: n instanceof Error ? n.message : String(n) });
    }
  },
  closeLogs: () => e({ logs: null, logsError: null }),
  runNetworkCheck: async () => {
    if (t().busyFlag === null) {
      e({
        busyFlag: "networkCheck",
        networkCheck: { results: [], runningStep: "sidecar_health" },
      });
      try {
        const n = await window.api.diagnostics.runNetworkCheck();
        e({ networkCheck: { results: n.results, runningStep: null } });
      } catch {
        e({ networkCheck: { results: [], runningStep: null } });
      } finally {
        e({ busyFlag: null });
      }
    }
  },
  restartSidecar: async () => {
    if (t().busyFlag !== null) return { error: "busy" };
    e({ busyFlag: "restart" });
    try {
      return await window.api.diagnostics.restartSidecar();
    } catch (n) {
      return { error: n instanceof Error ? n.message : String(n) };
    } finally {
      e({ busyFlag: null });
    }
  },
  setStatus: (n) => e({ status: n, statusError: null }),
}));
function ZE() {
  const e = QE((t) => t.setStatus);
  d.useEffect(() => window.api.onSidecarChanged(e), [e]);
}
function eN(e) {
  const t = ne((n) => n.init);
  (d.useEffect(() => t(), [t]), JE(), ZE(), d.useEffect(() => dS(e), [e]));
}
function tN(e, t, n) {
  d.useEffect(() => {
    const r = e.current;
    r &&
      (typeof r.scrollTo == "function"
        ? r.scrollTo({ top: 0, left: 0, behavior: "auto" })
        : (r.scrollTop = 0));
  }, [t, n, e]);
}
function nN(e) {
  const t = ct((l) => l.snapshot),
    n = ct((l) => l.initialize),
    r = ct((l) => l.setPendingIntent),
    o = _((l) => l.setCurrentPlatform),
    a = _((l) => l.uiLanguage),
    i = Jt((l) => l.initialize);
  (HE(Ge(t, "douyin")),
    KE(),
    d.useEffect(() => {
      let l = !1,
        c;
      return (
        n().then((u) => {
          if (l) return u();
          c = u;
        }),
        () => {
          ((l = !0), c == null || c());
        }
      );
    }, [n]),
    d.useEffect(() => {
      let l = !1,
        c;
      return (
        i().then((u) => {
          if (l) return u();
          c = u;
        }),
        () => {
          ((l = !0), c == null || c());
        }
      );
    }, [i]),
    d.useEffect(
      () =>
        window.api.onShortcutTriggered(({ clipboard: l }) => {
          const c = Pi(l);
          if (!c) {
            const h = _y(l);
            if (h)
              return (
                o("instagram"),
                e(`/instagram?prefill=${encodeURIComponent(h)}`)
              );
            const m = Ly(l);
            if (m) return (o("x"), e(`/x?prefill=${encodeURIComponent(m)}`));
            const g = Hy(l);
            if (!g) {
              const b =
                a === "en-US"
                  ? "No supported link found in the clipboard"
                  : "剪贴板中未找到支持的链接";
              return D.warn(b);
            }
            return (
              o("telegram"),
              e(`/telegram?prefill=${encodeURIComponent(g)}`)
            );
          }
          const u = Jn(c);
          if (!Ge(t, "douyin"))
            return (
              r({ platform: "douyin", url: c, returnTo: "/" }),
              e("/plugins?focus=douyin&blocked=%2F")
            );
          const f = u === "single" || u === "short" ? "1" : "0";
          e(`/?prefill=${encodeURIComponent(c)}&autoSubmit=${f}`);
        }),
      [e, o, t, r, a],
    ));
}
function rN() {
  const [e, t] = d.useState(!1);
  return (
    d.useEffect(() => {
      let n = !1;
      return (
        window.api
          .getOnboardingState()
          .then((r) => {
            n || t(!r.completed);
          })
          .catch(() => {}),
        () => {
          n = !0;
        }
      );
    }, []),
    [e, () => t(!1)]
  );
}
function oN(e) {
  d.useEffect(() => {
    let t = "0",
      n = "0";
    try {
      ((t = localStorage.getItem(Ga) ?? "0"),
        (n = localStorage.getItem(ac) ?? "0"));
    } catch {
      return;
    }
    if (t !== "1" || n === "1") return;
    const r = Qt(_.getState().uiLanguage);
    Xe.getState().push({
      variant: "info",
      message: r(
        "收藏 / 喜欢 已迁至「收藏与喜欢」",
        'Saved / Liked moved to "Saved & Liked"',
      ),
      primaryAction: {
        label: r("前往", "Go"),
        onClick: () => e("/my-content/collects"),
      },
    });
    try {
      (localStorage.setItem(ac, "1"), localStorage.removeItem(Ga));
    } catch {}
  }, [e]);
}
function sN() {
  d.useEffect(() => {
    const e = document.documentElement,
      t = () => {
        ((e.dataset.windowHidden = String(document.hidden)),
          (e.dataset.windowBlurred = String(!document.hasFocus())));
      };
    return (
      t(),
      document.addEventListener("visibilitychange", t),
      window.addEventListener("focus", t),
      window.addEventListener("blur", t),
      () => {
        (document.removeEventListener("visibilitychange", t),
          window.removeEventListener("focus", t),
          window.removeEventListener("blur", t));
      }
    );
  }, []);
}
const aN = "M33 64 C22 76 20 90 22 110 L78 110 C80 90 78 76 67 64 Z",
  Mt = 64,
  Au = 15;
function iN() {
  return s.jsxs("g", {
    transform: "translate(-11.5 -6.6) scale(.87)",
    children: [s.jsx(fr, { d: aN }), s.jsx(Rs, { still: !0, whiskers: !1 })],
  });
}
function $m({ bg: e, outline: t = !1 }) {
  const n = cl(),
    r = `${n}k`,
    o = s.jsx("g", { clipPath: `url(#${n})`, children: s.jsx(iN, {}) });
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("defs", {
        children: s.jsx("clipPath", {
          id: n,
          children: s.jsx("rect", { width: Mt, height: Mt, rx: Au }),
        }),
      }),
      e && s.jsx("rect", { width: Mt, height: Mt, rx: Au, fill: e }),
      t
        ? s.jsxs(s.Fragment, {
            children: [
              s.jsx("mask", {
                id: r,
                maskUnits: "userSpaceOnUse",
                x: 0,
                y: 0,
                width: Mt,
                height: Mt,
                children: s.jsx("g", {
                  className: "tux-knockout",
                  children: o,
                }),
              }),
              s.jsx("rect", {
                width: Mt,
                height: Mt,
                fill: "currentColor",
                mask: `url(#${r})`,
              }),
            ],
          })
        : o,
    ],
  });
}
const lN = "#FFBAD4",
  cN = "currentColor",
  Um = {
    "--tux-white": "#FFFEFB",
    "--tux-black": "#2D2C37",
    "--tux-eye": "#2D2C37",
    "--tux-glint": "#FFFFFF",
    "--tux-blush": "#FF9DBF",
    "--tux-nose": "color-mix(in srgb, #FF9DBF 55%, #C2557F)",
  },
  uN = [
    { maxSize: 18, lw: 5.4, tiny: !0 },
    { maxSize: 26, lw: 4.4, tiny: !0 },
    { maxSize: 40, lw: 3.4, tiny: !1 },
  ],
  dN = { lw: 2.5, tiny: !1 };
function Fm(e, t) {
  const { lw: n, tiny: r } = uN.find((o) => e <= o.maxSize) ?? dN;
  return {
    className: ["tux", r ? "tux-tiny" : "", t].filter(Boolean).join(" "),
    style: { "--tux-lw": `${n}px` },
  };
}
function zm({ color: e, height: t }) {
  return s.jsx("text", {
    x: "0",
    y: t * 0.78,
    fontFamily: "'Patrick Hand', 'Caveat', 'Comic Sans MS', cursive",
    fontSize: t * 0.82,
    fontWeight: "400",
    fill: e,
    style: { letterSpacing: "0.01em" },
    children: "Video Download Tool",
  });
}
const qe = 64,
  Lu = 2.8,
  fN = 2.6,
  Iu = 12;
function Du({ size: e, className: t, aria: n, bg: r }) {
  const o = Fm(e, "");
  return s.jsx("svg", {
    width: e,
    height: e,
    viewBox: `0 0 ${qe} ${qe}`,
    className: [o.className, t].filter(Boolean).join(" "),
    style: r ? { ...Um, ...o.style } : o.style,
    ...n,
    children: s.jsx($m, { bg: r, outline: !r }),
  });
}
function hN({ size: e, className: t, aria: n, color: r }) {
  return s.jsx("svg", {
    width: Math.round(e * Lu),
    height: e,
    viewBox: `0 0 ${Math.round(qe * Lu)} ${qe}`,
    className: t,
    ...n,
    children: s.jsx(zm, { color: r, height: qe }),
  });
}
function mN({ size: e, className: t, aria: n, bg: r, color: o }) {
  const a = qe + Iu + Math.round(qe * fN),
    i = Fm(e, "");
  return s.jsxs("svg", {
    width: Math.round((e * a) / qe),
    height: e,
    viewBox: `0 0 ${a} ${qe}`,
    className: t,
    ...n,
    children: [
      s.jsx("g", {
        className: i.className,
        style: { ...Um, ...i.style },
        children: s.jsx($m, { bg: r }),
      }),
      s.jsx("g", {
        transform: `translate(${qe + Iu}, 0)`,
        children: s.jsx(zm, { color: o, height: qe }),
      }),
    ],
  });
}
function kl({
  size: t = 32,
  className: n,
  title: a = "视频下载工具",
}) {
  const r = a
    ? { role: "img", "aria-label": a }
    : { "aria-hidden": !0 };
  return s.jsxs("svg", {
    width: t,
    height: t,
    viewBox: "0 0 64 64",
    className: n,
    "data-file-icon": "spreadsheet",
    ...r,
    children: [
      s.jsx("path", {
        d: "M14 4h24l12 12v44H14z",
        fill: "#f8fafc",
        stroke: "#334155",
        strokeWidth: 3,
        strokeLinejoin: "round",
      }),
      s.jsx("path", {
        d: "M38 4v12h12",
        fill: "#dbeafe",
        stroke: "#334155",
        strokeWidth: 3,
        strokeLinejoin: "round",
      }),
      s.jsx("rect", {
        x: 20,
        y: 27,
        width: 24,
        height: 23,
        rx: 2,
        fill: "#eff6ff",
        stroke: "#1d4ed8",
        strokeWidth: 1.8,
      }),
      s.jsx("path", { d: "M20 29a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v5H20z", fill: "#2563eb" }),
      s.jsx("path", {
        d: "M28 28v21M36 28v21M21 34h22M21 40h22M21 45h22",
        fill: "none",
        stroke: "#60a5fa",
        strokeWidth: 1.2,
      }),
    ],
  });
}
const pN = 16;
function gN(e) {
  d.useEffect(() => {
    const t = e.current;
    if (!t) return;
    const n = document.documentElement,
      r = () => {
        const a = window.innerHeight - t.getBoundingClientRect().top + pN;
        n.style.setProperty("--coach-space", `${Math.ceil(a)}px`);
      };
    r();
    const o =
      typeof ResizeObserver == "function" ? new ResizeObserver(r) : null;
    return (
      o == null || o.observe(t),
      window.addEventListener("resize", r),
      () => {
        (o == null || o.disconnect(),
          window.removeEventListener("resize", r),
          n.style.removeProperty("--coach-space"));
      }
    );
  }, [e]);
}
function yN({ onComplete: e }) {
  const t = F(),
    n = d.useRef(null);
  gN(n);
  async function r() {
    try {
      await window.api.setOnboardingCompleted(!0);
    } catch {
      D.warn(
        t("无法保存引导完成状态", "Could not save the intro as completed"),
      );
    }
    e();
  }
  return s.jsxs("aside", {
    ref: n,
    "aria-label": t("首次使用提示", "First-run tips"),
    "data-testid": "welcome-coach",
    className:
      "fixed bottom-4 right-4 z-40 w-[min(24rem,calc(100vw-2rem))] rounded-2xl border border-line bg-raised p-5 shadow-2xl backdrop-blur",
    children: [
      s.jsx("button", {
        type: "button",
        "aria-label": t("关闭首次使用提示", "Close first-run tips"),
        className:
          "absolute right-3 top-3 rounded-md p-1 text-muted transition-colors hover:bg-raised2 hover:text-fg2",
        onClick: () => void r(),
        children: s.jsx(Ct, { size: 16, strokeWidth: 1.5 }),
      }),
      s.jsxs("div", {
        className: "flex items-start gap-3 pr-7",
        children: [
          s.jsx(kl, { variant: "mark", size: 36, title: "" }),
          s.jsxs("div", {
            children: [
              s.jsx("h2", {
                className: "text-base font-bold text-fg",
                children: t(
                  "先认识第三方插件中心",
                  "Meet the third-party plugin hub",
                ),
              }),
              s.jsx("p", {
                className: "mt-2 text-sm leading-relaxed text-fg2",
                children: t(
                  "Renderer 本体不包含平台下载逻辑；平台面板默认关闭。Douyin、TikTok、YouTube 先下载或导入 yt-dlp 第三方插件；X 确认浏览器登录与使用边界后即可打开。",
                  "The app itself contains no platform download logic, and platform panels are off by default. For Douyin, TikTok and YouTube, download or import a yt-dlp third-party plugin first; X opens once you confirm browser sign-in and usage limits.",
                ),
              }),
              s.jsxs("ol", {
                className: "mt-3 space-y-1 text-xs leading-5 text-muted",
                children: [
                  s.jsx("li", {
                    children: t(
                      "1. 阅读第三方组件说明；按平台准备插件或账号来源",
                      "1. Read the third-party component notes and prepare plugins or account sources per platform",
                    ),
                  }),
                  s.jsx("li", {
                    children: t(
                      "2. 打开抖音、TikTok 或 YouTube 面板",
                      "2. Open the Douyin, TikTok or YouTube panel",
                    ),
                  }),
                  s.jsx("li", {
                    children: t(
                      "3. 在原有工作台中提交任务",
                      "3. Submit tasks in the existing workbench",
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsx("div", {
        className: "mt-4 flex justify-end",
        children: s.jsx(ke, {
          variant: "primary",
          accent: "cyan",
          size: "sm",
          onClick: () => void r(),
          children: t("知道了", "Got it"),
        }),
      }),
    ],
  });
}
function bN() {
  const [e, t] = d.useState(null);
  return (
    d.useEffect(() => {
      var i;
      const n = (i = window.api) == null ? void 0 : i.runtime;
      if (!n) return;
      let r = !1,
        o = !1;
      const a = n.onProUnavailable((l) => {
        ((o = !0), t(l));
      });
      return (
        n
          .getProUnavailable()
          .then((l) => {
            !r && !o && t(l);
          })
          .catch(() => {}),
        () => {
          ((r = !0), a());
        }
      );
    }, []),
    e
  );
}
function Bm({ detail: e }) {
  const t = _((n) => n.uiLanguage);
  return s.jsxs("details", {
    className: "mt-1 text-xs text-muted",
    children: [
      s.jsx("summary", {
        className: "cursor-pointer select-none",
        children: MS[t],
      }),
      s.jsx("p", { className: "mt-1 break-words font-mono", children: e }),
    ],
  });
}
const xN = {
    info: "border-transparent bg-p-s text-p-d",
    warn: "border-transparent bg-lemon-s text-lemon-d",
    success: "border-transparent bg-ok-bg text-ok",
    error: "border-transparent bg-bad-bg text-bad",
  },
  vN = {
    info: s.jsx(Ii, { size: 18, strokeWidth: 1.5 }),
    warn: s.jsx(Sn, { size: 18, strokeWidth: 1.5 }),
    success: s.jsx(bt, { size: 18, strokeWidth: 1.5 }),
    error: s.jsx(Sn, { size: 18, strokeWidth: 1.5 }),
  },
  wN = { info: "cyan", warn: "amber", success: "cyan", error: "magenta" };
function Wm({
  variant: e = "info",
  title: t,
  action: n,
  onDismiss: r,
  className: o = "",
  children: a,
}) {
  const i = F();
  return s.jsxs("div", {
    className: `flex items-start gap-3 rounded-lg border-[1.5px] px-4 py-3 ${xN[e]} ${o}`,
    children: [
      s.jsx("div", { className: "mt-0.5 flex-shrink-0", children: vN[e] }),
      s.jsxs("div", {
        className: "flex-1 text-sm text-fg2",
        children: [
          t &&
            s.jsx("div", {
              className: "mb-0.5 font-semibold text-fg",
              children: t,
            }),
          s.jsx("div", { children: a }),
        ],
      }),
      n &&
        s.jsx(ke, {
          variant: "primary",
          size: "sm",
          accent: wN[e],
          onClick: n.onClick,
          children: n.label,
        }),
      r &&
        s.jsx("button", {
          type: "button",
          "aria-label": i("关闭", "Close"),
          className: "text-muted transition-colors hover:text-fg2",
          onClick: r,
          children: s.jsx(Ct, { size: 16, strokeWidth: 1.5 }),
        }),
    ],
  });
}
const kN = {
  "zh-CN": {
    lead: "内测功能暂时不可用，已切换到标准版。",
    reasonLabel: "原因：",
    reasons: {
      pro_sidecar_failed: "内测服务未能启动",
      no_launchable_license: "内测启用凭证已过期且自动刷新失败，请联网后重试",
    },
    retry: "重试",
    retrying: "正在重试…",
    retryBlockedByJobs:
      "还有任务在进行，切换会中断它们，这次没有重试；等任务结束后再点「重试」。",
  },
  "en-US": {
    lead: "Beta features are temporarily unavailable; switched to Standard. ",
    reasonLabel: "Reason: ",
    reasons: {
      pro_sidecar_failed: "the beta service failed to start",
      no_launchable_license:
        "the beta credential expired and could not be refreshed; reconnect and retry",
    },
    retry: "Retry",
    retrying: "Retrying…",
    retryBlockedByJobs:
      "Tasks are still running and switching would interrupt them, so nothing was retried. Retry once they finish.",
  },
};
function SN({ status: e }) {
  const t = _((c) => c.uiLanguage),
    { retrying: n, retryError: r, retry: o, networkIssue: a } = Rh(),
    i = kN[t],
    l = a && (e.reason === "no_launchable_license" || r !== null);
  return s.jsx("div", {
    role: "status",
    className: "mb-4",
    children: s.jsxs(Wm, {
      variant: "warn",
      action: { label: n ? i.retrying : i.retry, onClick: () => void o() },
      children: [
        s.jsx("p", {
          children: `${i.lead}${i.reasonLabel}${i.reasons[e.reason]}`,
        }),
        e.cause &&
          e.cause !== "other" &&
          s.jsx("p", { className: "mt-1 text-xs", children: Ah[t][e.cause] }),
        e.detail && s.jsx(Bm, { detail: e.detail }),
        e.retryBlocked === "jobs_running" &&
          s.jsx("p", {
            className: "mt-1 text-xs",
            children: i.retryBlockedByJobs,
          }),
        r &&
          s.jsx("p", {
            className: "mt-1 text-xs text-bad",
            children: Lh[t](r),
          }),
        l && s.jsx("p", { className: "mt-1 text-xs", children: kn[t] }),
      ],
    }),
  });
}
function _N() {
  const e = bN();
  return e ? s.jsx(SN, { status: e }) : null;
}
function TN() {
  const [e, t] = d.useState(null);
  return (
    d.useEffect(() => {
      var i;
      const n = (i = window.api) == null ? void 0 : i.runtime;
      if (!(n != null && n.getServiceUnavailable) || !n.onServiceUnavailable)
        return;
      let r = !1,
        o = !1;
      const a = n.onServiceUnavailable((l) => {
        ((o = !0), t(l));
      });
      return (
        n
          .getServiceUnavailable()
          .then((l) => {
            !r && !o && t(l);
          })
          .catch(() => {}),
        () => {
          ((r = !0), a());
        }
      );
    }, []),
    e
  );
}
const CN = {
  "zh-CN": {
    startupTitle: "后台服务没能启动",
    stoppedTitle: "后台服务停止响应了",
    impact: "下载、同步等功能暂时不可用。",
    hint: "可以点「重试」再启动一次；如果反复出现，请打开日志文件夹，把最新的日志发给我们。",
    retry: "重试",
    retrying: "正在启动…",
    retryFailed: "重试没有完成：",
    openLogs: "打开日志文件夹",
  },
  "en-US": {
    startupTitle: "The background service didn't start",
    stoppedTitle: "The background service stopped responding",
    impact: "Downloads and syncing are unavailable for now.",
    hint: "Click Retry to start it again. If this keeps happening, open the log folder and send us the latest log.",
    retry: "Retry",
    retrying: "Starting…",
    retryFailed: "Retry didn't finish: ",
    openLogs: "Open log folder",
  },
};
async function jN() {
  try {
    const e = await window.api.diagnostics.openLogDirectory();
    if ("error" in e) throw new Error(e.error);
    if (e.shellError) throw new Error(e.shellError);
  } catch (e) {
    D.errorFrom(e);
  }
}
function EN({ status: e }) {
  const t = _((c) => c.uiLanguage),
    n = CN[t],
    [r, o] = d.useState(!1),
    [a, i] = d.useState(null),
    l = async () => {
      var c;
      if (!r) {
        (o(!0), i(null));
        try {
          await ((c = window.api.runtime) == null ? void 0 : c.retryService());
        } catch (u) {
          i(u instanceof Error ? u.message : String(u));
        } finally {
          o(!1);
        }
      }
    };
  return s.jsx("div", {
    role: "alert",
    className: "mb-4",
    children: s.jsxs(Wm, {
      variant: "error",
      title: e.cause === "stopped_responding" ? n.stoppedTitle : n.startupTitle,
      action: { label: r ? n.retrying : n.retry, onClick: () => void l() },
      children: [
        s.jsx("p", { children: `${Ah[t][e.cause]}${n.impact}` }),
        s.jsx("p", { className: "mt-1 text-xs text-muted", children: n.hint }),
        s.jsx("button", {
          type: "button",
          className:
            "mt-1 text-xs text-fg underline underline-offset-2 hover:opacity-80",
          onClick: () => void jN(),
          children: n.openLogs,
        }),
        e.detail && s.jsx(Bm, { detail: e.detail }),
        a &&
          s.jsx("p", {
            className: "mt-1 text-xs text-bad",
            children: `${n.retryFailed}${a}`,
          }),
      ],
    }),
  });
}
function NN() {
  const e = TN();
  return e ? s.jsx(EN, { status: e }) : null;
}
const PN = {
    url: "",
    tab: "videos",
    limit: "50",
    scan: null,
    contentMode: "video_with_subtitles",
    quality: "best",
    maxFps: 0,
    subtitleLanguages: "zh-Hans, zh, en",
    subtitleFormat: "vtt",
    authHelpVisible: !1,
    settingsOpen: !1,
    hydratedFromSettings: !1,
    formTouched: !1,
    scanToken: 0,
  },
  Mu = Me((e, t) => ({
    ...PN,
    selectedIds: new Set(),
    setUrl: (n) => e({ url: n }),
    setTab: (n) => e({ tab: n }),
    setLimit: (n) => e({ limit: n }),
    setScan: (n) => e({ scan: n }),
    setSelectedIds: (n) => e({ selectedIds: n }),
    setContentMode: (n) => e({ contentMode: n }),
    setQuality: (n) => e({ quality: n }),
    setMaxFps: (n) => e({ maxFps: n }),
    setSubtitleLanguages: (n) => e({ subtitleLanguages: n }),
    setSubtitleFormat: (n) => e({ subtitleFormat: n }),
    setAuthHelpVisible: (n) => e({ authHelpVisible: n }),
    setSettingsOpen: (n) => e({ settingsOpen: n }),
    setHydratedFromSettings: (n) => e({ hydratedFromSettings: n }),
    setFormTouched: (n) => e({ formTouched: n }),
    bumpScanToken: () => {
      const n = t().scanToken + 1;
      return (e({ scanToken: n }), n);
    },
  })),
  RN = { mode: "ids", media_ids: new Set() },
  Si = {
    sourceUrl: "",
    source: null,
    media: [],
    nextCursor: null,
    hasMore: !1,
    catalogRevision: 0,
    totalMatching: 0,
    filters: { downloaded: "all" },
    outputDir: "",
    activationRequired: !1,
  };
function AN(e, t) {
  const n = new Map(e.map((r) => [r.media_id, r]));
  for (const r of t) n.set(r.media_id, r);
  return Array.from(n.values());
}
function LN(e, t) {
  const n = e.mode === "filter" ? e.excluded_ids : e.media_ids,
    r = new Set(n);
  return (
    r.has(t) ? r.delete(t) : r.add(t),
    e.mode === "filter"
      ? { ...e, excluded_ids: r }
      : { mode: "ids", media_ids: r }
  );
}
function IN(e, t) {
  if (e.mode !== "ids" || t.mode !== "ids")
    return { mode: "ids", media_ids: new Set() };
  const n = new Set(e.media_ids);
  for (const r of t.media_ids) n.delete(r);
  return { mode: "ids", media_ids: n };
}
function DN(e) {
  return { mode: "filter", catalog_revision: e, excluded_ids: new Set() };
}
const Ou = Me((e, t) => ({
  ...Si,
  selection: RN,
  setSourceUrl: (n) => e({ sourceUrl: n }),
  openSource: (n) =>
    e({
      source: n,
      media: [],
      nextCursor: null,
      hasMore: !1,
      catalogRevision: n.catalog_revision,
      totalMatching: 0,
      selection: { mode: "ids", media_ids: new Set() },
      activationRequired: !1,
    }),
  replaceMedia: (n) =>
    e((r) => ({
      media: n.items,
      nextCursor: n.next_cursor,
      hasMore: n.has_more,
      catalogRevision: n.catalog_revision,
      totalMatching: n.total_matching,
      selection:
        r.catalogRevision === n.catalog_revision
          ? r.selection
          : { mode: "ids", media_ids: new Set() },
    })),
  appendMedia: (n) =>
    e((r) => ({
      media: AN(r.media, n.items),
      nextCursor: n.next_cursor,
      hasMore: n.has_more,
      totalMatching: n.total_matching,
    })),
  setFilters: (n) =>
    e({ filters: n, selection: { mode: "ids", media_ids: new Set() } }),
  toggleMedia: (n) => e((r) => ({ selection: LN(r.selection, n) })),
  selectAllMatching: () => e({ selection: DN(t().catalogRevision) }),
  clearSelection: () => e({ selection: { mode: "ids", media_ids: new Set() } }),
  clearSubmitted: (n) => e((r) => ({ selection: IN(r.selection, n) })),
  setOutputDir: (n) => e({ outputDir: n }),
  setActivationRequired: (n) => e({ activationRequired: n }),
}));
function MN(e = !1) {
  const t = e ? Ou.getState().sourceUrl : Si.sourceUrl;
  Ou.setState({
    ...Si,
    sourceUrl: t,
    selection: { mode: "ids", media_ids: new Set() },
  });
}
function ON(e, t) {
  let n = t.filters.has("unfollowed")
    ? e.filter((i) => i.unfollowed_at != null)
    : e.filter((i) => i.unfollowed_at == null);
  n = $N(n, t.filters);
  const r = t.query.trim().toLowerCase();
  r !== "" &&
    (n = n.filter(
      (i) =>
        i.nickname.toLowerCase().includes(r) ||
        i.unique_id.toLowerCase().includes(r) ||
        i.signature.toLowerCase().includes(r) ||
        i.note.toLowerCase().includes(r),
    ));
  const o = [],
    a = [];
  for (const i of n) Hm(i) ? o.push(i) : a.push(i);
  return ($u(o, t.sortKey), $u(a, t.sortKey), [...o, ...a]);
}
function Hm(e) {
  return e.aweme_count_prev == null ? !1 : e.aweme_count > e.aweme_count_prev;
}
function $N(e, t) {
  let n = e;
  return (
    t.has("hasNewWorks") && (n = n.filter(Hm)),
    t.has("mutual") && (n = n.filter((r) => r.is_mutual_follow === !0)),
    t.has("hasNote") && (n = n.filter((r) => r.note !== "")),
    t.has("neverDownloaded") &&
      (n = n.filter((r) => r.last_submitted_at == null)),
    t.has("everDownloaded") &&
      (n = n.filter((r) => r.last_submitted_at != null)),
    n
  );
}
function $u(e, t) {
  switch (t) {
    case "default":
      return;
    case "firstSeenDesc":
      e.sort((n, r) => r.first_seen_at - n.first_seen_at);
      return;
    case "nickname":
      e.sort((n, r) => n.nickname.localeCompare(r.nickname, "zh-CN"));
      return;
    case "awemeDesc":
      e.sort((n, r) => r.aweme_count - n.aweme_count);
      return;
    case "awemeAsc":
      e.sort((n, r) => n.aweme_count - r.aweme_count);
      return;
    case "followerDesc":
      e.sort((n, r) => r.follower_count - n.follower_count);
      return;
    case "followerAsc":
      e.sort((n, r) => n.follower_count - r.follower_count);
      return;
    case "lastDownloadDesc":
      e.sort((n, r) => {
        const o = n.last_submitted_at ?? Number.NEGATIVE_INFINITY;
        return (r.last_submitted_at ?? Number.NEGATIVE_INFINITY) - o;
      });
      return;
  }
}
const Uu = ["hasNewWorks", "neverDownloaded", "unfollowed"],
  Fu = {
    preset: "20",
    modes: { post: !0, like: !1, mix: !1 },
    incremental: !0,
  },
  UN = {
    status: "idle",
    started_at: null,
    finished_at: null,
    total_pages_estimated: null,
    pages_done: 0,
    entries_synced: 0,
    added_count: 0,
    removed_count: 0,
    error_code: null,
    error_message: null,
  },
  FN = { video: !0, gallery: !0, music: !1, cover: !1 },
  Ea = 1500;
let zt = null;
function zN(e) {
  const t = Array.isArray(e) ? e : [],
    n = Uu.find((r) => t.includes(r));
  return new Set(t.filter((r) => r === n || !Uu.includes(r)));
}
function BN(e, t) {
  return {
    target: e,
    preset: t.preset,
    customNumber: null,
    modes: { ...t.modes },
    incremental: t.incremental,
    contentTypes: { ...FN },
  };
}
function Nr(e) {
  return e instanceof Io ? e : Ed(e);
}
function WN(e) {
  const t = new Map();
  for (const n of e) {
    const r = t.get(n.sec_uid);
    (!r || n.last_synced_at > r.last_synced_at) && t.set(n.sec_uid, n);
  }
  return Array.from(t.values());
}
const HN = Me()(
  eo(
    (e, t) => ({
      viewMode: "card",
      activeFilters: new Set(),
      sortKey: "default",
      presetDefaults: { ...Fu, modes: { ...Fu.modes } },
      entries: [],
      syncState: { ...UN },
      searchQuery: "",
      selectedSecUids: new Set(),
      batchMode: !1,
      presetPanel: { open: !1, form: null },
      loading: !1,
      error: null,
      setViewMode: (n) => e({ viewMode: n }),
      toggleFilter: (n) => {
        const r = new Set(t().activeFilters);
        (r.has(n) ? r.delete(n) : r.add(n), e({ activeFilters: r }));
      },
      setSortKey: (n) => e({ sortKey: n }),
      setSearchQuery: (n) => e({ searchQuery: n }),
      enterBatchMode: () => e({ batchMode: !0 }),
      exitBatchMode: () => e({ batchMode: !1, selectedSecUids: new Set() }),
      toggleSelect: (n) => {
        const r = new Set(t().selectedSecUids);
        (r.has(n) ? r.delete(n) : r.add(n), e({ selectedSecUids: r }));
      },
      selectAllFiltered: () => {
        const {
            entries: n,
            searchQuery: r,
            activeFilters: o,
            sortKey: a,
          } = t(),
          i = ON(n, { query: r, filters: o, sortKey: a });
        e({ selectedSecUids: new Set(i.map((l) => l.sec_uid)) });
      },
      clearSelection: () => e({ selectedSecUids: new Set() }),
      openPresetPanel: (n) => {
        const r = BN(n, t().presetDefaults);
        e({ presetPanel: { open: !0, form: r } });
      },
      closePresetPanel: () => e({ presetPanel: { open: !1, form: null } }),
      updatePresetForm: (n) => {
        const { open: r, form: o } = t().presetPanel;
        o && e({ presetPanel: { open: r, form: { ...o, ...n } } });
      },
      setPresetDefaults: (n) => {
        const r = t().presetDefaults;
        e({
          presetDefaults: {
            preset: n.preset ?? r.preset,
            incremental: n.incremental ?? r.incremental,
            modes: n.modes ? { ...r.modes, ...n.modes } : r.modes,
          },
        });
      },
      loadFromCache: async () => {
        e({ loading: !0, error: null });
        try {
          const n = await A.following.list({ include_unfollowed: !0 });
          e({ entries: WN(n.entries), syncState: n.sync_state, loading: !1 });
        } catch (n) {
          throw (e({ loading: !1, error: Nr(n) }), n);
        }
      },
      triggerSync: async () => {
        (e({ error: null }),
          e({
            syncState: {
              ...t().syncState,
              status: "running",
              entries_synced: 0,
              pages_done: 0,
              error_code: null,
              error_message: null,
            },
          }));
        try {
          await A.following.sync();
        } catch (a) {
          throw (
            ts(a).class === "activation" && D.errorFrom(a),
            e({
              syncState: { ...t().syncState, status: "error" },
              error: Nr(a),
            }),
            a
          );
        }
        if (zt !== null) return;
        let n = 0;
        const r = 5,
          o = async () => {
            ((zt = null), n++);
            try {
              const a = await A.following.syncStatus();
              if ((e({ syncState: a }), a.status === "running")) {
                zt = setTimeout(o, Ea);
                return;
              }
              if (n <= r && a.status === "idle") {
                zt = setTimeout(o, Ea);
                return;
              }
              if (a.status === "success" || a.status === "partial") {
                if (
                  a.status === "partial" &&
                  a.entries_synced === 0 &&
                  a.error_code === "RATE_LIMITED"
                )
                  try {
                    await t().syncViaBrowser();
                  } catch {}
                try {
                  await t().loadFromCache();
                } catch {}
              }
            } catch (a) {
              e({ error: Nr(a) });
            }
          };
        zt = setTimeout(o, Ea);
      },
      syncViaBrowser: async () => {
        let n = "";
        try {
          n = (await A.self()).sec_uid;
        } catch {}
        if (!n) return;
        const r = [];
        let o = 0,
          a = !0,
          i = 0;
        const l = 50;
        for (; a && i < l;) {
          i++;
          const f = await window.api.fetchFollowingPage({
            secUid: n,
            maxTime: o,
            count: 20,
          });
          if ("error" in f) {
            console.warn("[syncViaBrowser] fetch failed:", f.error);
            break;
          }
          const h = f.data;
          if (!h || h.status_code !== 0) {
            console.warn(
              "[syncViaBrowser] non-zero status:",
              h == null ? void 0 : h.status_code,
            );
            break;
          }
          r.push(h);
          const m = h.followings || h.follow_list || h.user_list || [];
          a = !!h.has_more && m.length > 0;
          const g = h.min_time || 0;
          if (g === 0 || g === o) break;
          o = g;
        }
        if (r.length === 0) return;
        const c = await window.api.getSidecarInfo(),
          u = await fetch(
            `http://127.0.0.1:${c.port}/api/v1/following/sync-browser`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${c.bearer}`,
              },
              body: JSON.stringify({ viewer_sec_uid: n, pages: r }),
            },
          );
        u.ok ||
          D.errorFrom(
            new Ke(
              "POST",
              "/api/v1/following/sync-browser",
              u.status,
              await u.text(),
            ),
          );
      },
      saveNote: async (n, r) => {
        try {
          const o = await A.following.updateNote(n, r);
          e({
            entries: t().entries.map((a) =>
              a.sec_uid === n ? { ...a, note: o.note } : a,
            ),
          });
        } catch (o) {
          throw (e({ error: Nr(o) }), o);
        }
      },
      deleteUnfollowed: async (n) => {
        try {
          (await A.following.deleteEntry(n),
            e({ entries: t().entries.filter((r) => r.sec_uid !== n) }));
        } catch (r) {
          throw (e({ error: Nr(r) }), r);
        }
      },
    }),
    {
      name: "following-store-v1",
      storage: sr(() => localStorage),
      partialize: (e) => ({
        viewMode: e.viewMode,
        activeFilterList: Array.from(e.activeFilters),
        sortKey: e.sortKey,
        presetDefaults: e.presetDefaults,
      }),
      merge: (e, t) => {
        const n = e ?? {},
          r = n.presetDefaults;
        return {
          ...t,
          viewMode: n.viewMode ?? t.viewMode,
          activeFilters: zN(n.activeFilterList),
          sortKey: n.sortKey ?? t.sortKey,
          presetDefaults: r
            ? {
                preset: r.preset ?? t.presetDefaults.preset,
                incremental: r.incremental ?? t.presetDefaults.incremental,
                modes: { ...t.presetDefaults.modes, ...(r.modes ?? {}) },
              }
            : t.presetDefaults,
        };
      },
    },
  ),
);
function NA() {
  zt !== null && (clearTimeout(zt), (zt = null));
}
const YN = [
  "failed to fetch",
  "fetch failed",
  "networkerror",
  "remote method 'sidecar:info'",
  "sidecar not started",
  "sidecar not ready",
];
function VN(e) {
  if (typeof e != "object" || e === null) return !1;
  const { status: t, message: n } = e;
  if ((typeof t == "number" && t > 0) || typeof n != "string") return !1;
  const r = n.toLowerCase();
  return YN.some((o) => r.includes(o));
}
const qN = new Intl.Collator("zh"),
  XN = new Set([
    "recentAdded",
    "oldestAdded",
    "newestPublished",
    "oldestPublished",
    "author",
  ]);
function zu(e) {
  return typeof e == "string" && XN.has(e);
}
function PA(e, t) {
  return d.useMemo(() => {
    switch (t) {
      case "oldestAdded":
        return [...e].reverse();
      case "newestPublished":
        return [...e].sort((n, r) => r.create_time - n.create_time);
      case "oldestPublished":
        return [...e].sort((n, r) => n.create_time - r.create_time);
      case "author":
        return [...e].sort(
          (n, r) =>
            qN.compare(n.author_nickname, r.author_nickname) ||
            r.create_time - n.create_time,
        );
      case "recentAdded":
      default:
        return e;
    }
  }, [e, t]);
}
const Bu = 2500,
  Ym = 250,
  Vm = new Set(["success", "partial", "error"]),
  GN = 4,
  Ne = { collects: null, collectmixes: null, likes: null },
  Bt = { collects: 0, collectmixes: 0, likes: 0 },
  bn = { collects: 0, collectmixes: 0, likes: 0 };
function Na(e) {
  const t = Ne[e];
  t !== null && (clearTimeout(t), (Ne[e] = null));
}
function Pa(e, t) {
  Ne[e] === null && (Ne[e] = setTimeout(t, Ym));
}
function Ra() {
  return {
    pageState: "CheckingCookie",
    entries: [],
    folders: void 0,
    mixes: void 0,
    activeFolderId: null,
    expandedMixId: null,
    syncState: null,
    searchQuery: "",
    sortKey: "recentAdded",
    selection: new Set(),
    totalCached: 0,
  };
}
function Wu(e) {
  return e instanceof Ke && e.status === 401;
}
const JN = new Set([
  "CheckingCookie",
  "LoadingCache",
  "Syncing",
  "NotLoggedIn",
  "SidecarDown",
]);
function KN(e, t) {
  return VN(e)
    ? "SidecarDown"
    : e instanceof Ke && !JN.has(t)
      ? t
      : "LoadError";
}
function QN(e, t) {
  const n = e.syncState;
  if (
    !n ||
    n.status !== "running" ||
    (n.pages_done ?? 0) !== 0 ||
    !Vm.has(t.status)
  )
    return !1;
  const r = n.started_at;
  return r !== null && (t.finished_at ?? 0) < r;
}
function Aa() {
  const e = _.getState();
  (e.setLoggedIn(!1), e.setSelfSecUid(null), e.setSelfProfile(null));
}
function La(e, t) {
  return e === "collects"
    ? (t.folders ?? []).length > 0
      ? "Ready"
      : "Empty"
    : e === "collectmixes"
      ? (t.mixes ?? []).length > 0
        ? "Ready"
        : "Empty"
      : t.entries.length > 0
        ? "Ready"
        : "Empty";
}
const ZN = Me()(
  eo(
    (e, t) => ({
      collects: Ra(),
      collectmixes: Ra(),
      likes: Ra(),
      setActiveFolder: (n) => {
        e((r) => ({ collects: { ...r.collects, activeFolderId: n } }));
      },
      setExpandedMix: (n) => {
        e((r) => ({ collectmixes: { ...r.collectmixes, expandedMixId: n } }));
      },
      toggleSelection: (n, r) => {
        const o = t()[n],
          a = new Set(o.selection);
        (a.has(r) ? a.delete(r) : a.add(r), e({ [n]: { ...o, selection: a } }));
      },
      clearSelection: (n) => {
        const r = t()[n];
        e({ [n]: { ...r, selection: new Set() } });
      },
      selectAll: (n, r) => {
        const o = t()[n],
          a = new Set(o.selection);
        for (const i of r) a.add(i);
        e({ [n]: { ...o, selection: a } });
      },
      setSearch: (n, r) => {
        const o = t()[n];
        e({ [n]: { ...o, searchQuery: r } });
      },
      setSort: (n, r) => {
        const o = t()[n];
        e({ [n]: { ...o, sortKey: r } });
      },
      hydrateFamily: async (n) => {
        const r = ++Bt[n],
          o = t()[n];
        if (!_.getState().loggedIn) {
          e({ [n]: { ...o, pageState: "NotLoggedIn" } });
          return;
        }
        const a = o.pageState;
        a === "CheckingCookie" &&
          e({ [n]: { ...o, pageState: "LoadingCache" } });
        const i = (c) => {
            var u;
            return (
              ((u = c.syncState) == null ? void 0 : u.status) === "running" &&
              (c.syncState.pages_done ?? 0) === 0
            );
          },
          l = (c, u) => {
            const f = new Set(["success", "partial", "error"]);
            return i(u) && f.has(c.status) ? u.syncState : c;
          };
        try {
          if (n === "collects") {
            const h = t().collects.activeFolderId ?? void 0,
              m = await A.myContent.listCollects(h);
            if (Bt[n] !== r) return;
            const g = t().collects,
              b = new Set(m.folders.map((v) => v.collects_id)),
              p = g.activeFolderId !== null && b.has(g.activeFolderId),
              y = m.folders.find((v) => v.is_virtual),
              w =
                (m.active_folder_id !== null &&
                m.active_folder_id !== void 0 &&
                b.has(m.active_folder_id)
                  ? m.active_folder_id
                  : null) ??
                (p
                  ? g.activeFolderId
                  : ((y == null ? void 0 : y.collects_id) ?? null)),
              k = {
                ...g,
                folders: m.folders,
                entries: m.entries,
                syncState: l(m.sync_state, g),
                activeFolderId: w,
                totalCached: m.total_cached ?? 0,
              };
            (e({ collects: { ...k, pageState: La("collects", k) } }),
              m.sync_state.status === "running" &&
                Pa(n, () => void t().pollSyncStatus(n)));
            return;
          }
          if (n === "collectmixes") {
            const h = await A.myContent.listCollectmixes();
            if (Bt[n] !== r) return;
            const m = t().collectmixes,
              g = {
                ...m,
                mixes: h.entries,
                syncState: l(h.sync_state, m),
                totalCached: h.total_cached ?? 0,
              };
            (e({ collectmixes: { ...g, pageState: La("collectmixes", g) } }),
              h.sync_state.status === "running" &&
                Pa(n, () => void t().pollSyncStatus(n)));
            return;
          }
          const c = await A.myContent.listLikes();
          if (Bt[n] !== r) return;
          const u = t().likes,
            f = {
              ...u,
              entries: c.entries,
              syncState: l(c.sync_state, u),
              totalCached: c.total_cached ?? 0,
            };
          (e({ likes: { ...f, pageState: La("likes", f) } }),
            c.sync_state.status === "running" &&
              Pa(n, () => void t().pollSyncStatus(n)));
        } catch (c) {
          if (Bt[n] !== r) return;
          if (Wu(c)) {
            Aa();
            const f = t()[n];
            e({ [n]: { ...f, pageState: "NotLoggedIn" } });
            return;
          }
          const u = t()[n];
          (e({ [n]: { ...u, pageState: KN(c, a) } }),
            c instanceof Ke &&
              D.errorFrom(c, { retry: () => t().hydrateFamily(n) }));
        }
      },
      triggerSync: async (n, r) => {
        var i, l, c, u, f, h;
        const o = t()[n],
          a = {
            family: n,
            status: "running",
            started_at:
              ((i = o.syncState) == null ? void 0 : i.started_at) ??
              Math.floor(Date.now() / 1e3),
            finished_at: null,
            total_pages_estimated:
              ((l = o.syncState) == null ? void 0 : l.total_pages_estimated) ??
              null,
            pages_done: 0,
            entries_synced: 0,
            added_count: 0,
            removed_count: 0,
            error_code: null,
            error_message: null,
          };
        e({ [n]: { ...o, pageState: "Syncing", syncState: a } });
        try {
          const m =
            n === "collects"
              ? await A.myContent.syncCollects(r)
              : n === "collectmixes"
                ? await A.myContent.syncCollectmixes()
                : await A.myContent.syncLikes();
          if (m.status === "started") {
            const g = t()[n];
            e({
              [n]: {
                ...g,
                syncState: {
                  ...g.syncState,
                  started_at:
                    m.started_at ??
                    ((c = g.syncState) == null ? void 0 : c.started_at) ??
                    Math.floor(Date.now() / 1e3),
                },
              },
            });
          }
          Ne[n] === null &&
            ((bn[n] = 0),
            (Ne[n] = setTimeout(() => void t().pollSyncStatus(n), Ym)));
        } catch (m) {
          if (Wu(m)) {
            Aa();
            const p = t()[n];
            e({ [n]: { ...p, pageState: "NotLoggedIn" } });
            return;
          }
          const g = t()[n],
            b =
              (((u = g.entries) == null ? void 0 : u.length) ?? 0) > 0 ||
              (((f = g.folders) == null ? void 0 : f.length) ?? 0) > 0 ||
              (((h = g.mixes) == null ? void 0 : h.length) ?? 0) > 0;
          (e({
            [n]: {
              ...g,
              pageState: b ? "Ready" : "Empty",
              syncState: g.syncState
                ? { ...g.syncState, status: "error" }
                : null,
            },
          }),
            D.errorFrom(m));
        }
      },
      pollSyncStatus: async (n) => {
        var l, c, u, f, h, m, g, b, p, y, x, w;
        const r = Ne[n],
          o =
            n === "collects"
              ? A.myContent.collectsSyncStatus
              : n === "collectmixes"
                ? A.myContent.collectmixesSyncStatus
                : A.myContent.likesSyncStatus;
        let a;
        try {
          a = await o();
        } catch {
          if (Ne[n] !== r) return;
          Ne[n] = null;
          const k = t()[n],
            v =
              (((l = k.entries) == null ? void 0 : l.length) ?? 0) > 0 ||
              (((c = k.folders) == null ? void 0 : c.length) ?? 0) > 0 ||
              (((u = k.mixes) == null ? void 0 : u.length) ?? 0) > 0,
            T = Math.floor(Date.now() / 1e3),
            C = {
              family: n,
              status: "error",
              started_at:
                ((f = k.syncState) == null ? void 0 : f.started_at) ?? null,
              finished_at: T,
              total_pages_estimated:
                ((h = k.syncState) == null
                  ? void 0
                  : h.total_pages_estimated) ?? null,
              pages_done:
                ((m = k.syncState) == null ? void 0 : m.pages_done) ?? 0,
              entries_synced:
                ((g = k.syncState) == null ? void 0 : g.entries_synced) ?? 0,
              added_count:
                ((b = k.syncState) == null ? void 0 : b.added_count) ?? 0,
              removed_count:
                ((p = k.syncState) == null ? void 0 : p.removed_count) ?? 0,
              error_code: "STATUS_POLL_FAILED",
              error_message: "同步状态轮询失败，请刷新后重试",
            };
          e({
            [n]: { ...k, pageState: v ? "Ready" : "SyncError", syncState: C },
          });
          return;
        }
        if (Ne[n] !== r) return;
        const i = t()[n];
        if (QN(i, a) && bn[n] < GN) {
          ((bn[n] += 1),
            (Ne[n] = setTimeout(() => void t().pollSyncStatus(n), Bu)));
          return;
        }
        if (
          ((bn[n] = 0), e({ [n]: { ...i, syncState: a } }), !Vm.has(a.status))
        ) {
          Ne[n] = setTimeout(() => void t().pollSyncStatus(n), Bu);
          return;
        }
        if ((Ne[n] === r && (Ne[n] = null), a.status === "error")) {
          const k = t()[n];
          if (a.error_code === "COOKIE_EXPIRED") {
            (Aa(), e({ [n]: { ...k, pageState: "NotLoggedIn" } }));
            return;
          }
          const v =
            (((y = k.entries) == null ? void 0 : y.length) ?? 0) > 0 ||
            (((x = k.folders) == null ? void 0 : x.length) ?? 0) > 0 ||
            (((w = k.mixes) == null ? void 0 : w.length) ?? 0) > 0;
          e({ [n]: { ...k, pageState: v ? "Ready" : "SyncError" } });
          return;
        }
        try {
          await t().hydrateFamily(n);
        } catch {}
      },
      clearCache: async (n) => {
        try {
          n === "collects"
            ? await A.myContent.clearCollectsCache()
            : n === "collectmixes"
              ? await A.myContent.clearCollectmixesCache()
              : await A.myContent.clearLikesCache();
          const r = t()[n];
          e({
            [n]: {
              ...r,
              entries: [],
              folders: n === "collects" ? [] : r.folders,
              mixes: n === "collectmixes" ? [] : r.mixes,
              selection: new Set(),
              totalCached: 0,
              pageState: "Empty",
            },
          });
        } catch (r) {
          D.error(
            r instanceof Error
              ? r.message
              : Qt(_.getState().uiLanguage)("清空缓存失败，请稍后重试"),
          );
        }
      },
    }),
    {
      name: "douyin.ui.myContentStore.v1",
      version: 1,
      storage: sr(() => localStorage),
      partialize: (e) => ({
        collects: {
          searchQuery: e.collects.searchQuery,
          activeFolderId: e.collects.activeFolderId,
          sortKey: e.collects.sortKey,
        },
        collectmixes: {
          searchQuery: e.collectmixes.searchQuery,
          expandedMixId: e.collectmixes.expandedMixId,
        },
        likes: { searchQuery: e.likes.searchQuery, sortKey: e.likes.sortKey },
      }),
      merge: (e, t) => {
        var r, o, a, i, l, c, u;
        const n = e ?? {};
        return {
          ...t,
          collects: {
            ...t.collects,
            searchQuery:
              ((r = n.collects) == null ? void 0 : r.searchQuery) ??
              t.collects.searchQuery,
            activeFolderId:
              ((o = n.collects) == null ? void 0 : o.activeFolderId) ??
              t.collects.activeFolderId,
            sortKey: zu((a = n.collects) == null ? void 0 : a.sortKey)
              ? n.collects.sortKey
              : t.collects.sortKey,
          },
          collectmixes: {
            ...t.collectmixes,
            searchQuery:
              ((i = n.collectmixes) == null ? void 0 : i.searchQuery) ??
              t.collectmixes.searchQuery,
            expandedMixId:
              ((l = n.collectmixes) == null ? void 0 : l.expandedMixId) ??
              t.collectmixes.expandedMixId,
          },
          likes: {
            ...t.likes,
            searchQuery:
              ((c = n.likes) == null ? void 0 : c.searchQuery) ??
              t.likes.searchQuery,
            sortKey: zu((u = n.likes) == null ? void 0 : u.sortKey)
              ? n.likes.sortKey
              : t.likes.sortKey,
          },
        };
      },
    },
  ),
);
function RA() {
  (Na("collects"),
    Na("collectmixes"),
    Na("likes"),
    (bn.collects = 0),
    (bn.collectmixes = 0),
    (bn.likes = 0),
    (Bt.collects += 1),
    (Bt.collectmixes += 1),
    (Bt.likes += 1));
}
function eP({ running: e, needsAttention: t, english: n }) {
  const r = t ? "error" : e ? "running" : "home",
    o = t
      ? n
        ? "Tasks need attention"
        : "有任务需要处理"
      : e
        ? n
          ? "Saving your content"
          : "正在保存你的内容"
        : n
          ? "Ready when you are"
          : "准备好，随时开始";
  return s.jsxs("div", {
    className: "sidebar-state",
    "aria-hidden": "true",
    children: [
      s.jsx(xl, { scene: r, size: 140 }),
      s.jsx("span", { children: o }),
    ],
  });
}
function tP({ className: e = "" }) {
  const { copy: t } = ol(),
    n = me((o) => o.expiring),
    r = me((o) => o.openEntry);
  return n
    ? s.jsx("button", {
        type: "button",
        "data-testid": "license-expiry-badge",
        onClick: () => void r("extend"),
        className:
          "app-no-drag inline-flex min-h-7 items-center justify-center rounded-full border border-transparent bg-warn-bg px-3 text-xs font-medium text-warn transition-colors hover:bg-lemon-m " +
          e,
        children: t.reminder.badge(n.days),
      })
    : null;
}
const nP = {
    path: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  },
  rP = {
    path: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
  },
  oP = {
    path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
  sP = {
    path: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
  },
  aP = {
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  };
function qm({ platform: e, size: t = 16, className: n = "" }) {
  const r = iP[e];
  return s.jsx("svg", {
    viewBox: r ? "0 0 24 24" : "0 0 16 16",
    width: t,
    height: t,
    "aria-hidden": "true",
    focusable: "false",
    className: n,
    children: r ? s.jsx("path", { d: r, fill: "currentColor" }) : lP,
  });
}
const iP = {
    tiktok: oP.path,
    youtube: aP.path,
    telegram: rP.path,
    instagram: nP.path,
    x: sP.path,
  },
  lP = s.jsxs("g", {
    fill: "currentColor",
    children: [
      s.jsx("rect", {
        x: "1.6",
        y: "6.4",
        width: "2.6",
        height: "7.8",
        rx: "1.3",
        opacity: "0.55",
      }),
      s.jsx("rect", {
        x: "6.7",
        y: "2.2",
        width: "2.6",
        height: "12",
        rx: "1.3",
      }),
      s.jsx("rect", {
        x: "11.8",
        y: "8.2",
        width: "2.6",
        height: "6",
        rx: "1.3",
        opacity: "0.8",
      }),
    ],
  }),
  fn = ["douyin", "tiktok", "youtube", "telegram", "x", "instagram"],
  cP = new Set(["douyin", "tiktok", "youtube"]);
function uP(e) {
  return (
    e instanceof HTMLElement &&
    (e.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))
  );
}
function dP({ current: e, onChange: t, enabledPlatforms: n = cP }) {
  const r = Ad(),
    o = _((u) => {
      var f;
      return u.activeJobId
        ? (f = u.activeJobSummary) == null
          ? void 0
          : f.platform
        : null;
    }),
    a = _((u) => u.uiLanguage) === "en-US",
    i = F(),
    l = d.useRef([]);
  d.useEffect(() => {
    const u = (f) => {
      if (
        document.querySelector('[role="dialog"][aria-modal="true"]') ||
        !(f.metaKey || f.ctrlKey) ||
        f.altKey ||
        uP(f.target)
      )
        return;
      const h = Number(f.key) - 1;
      h < 0 ||
        h >= fn.length ||
        !Number.isInteger(h) ||
        (f.preventDefault(), t(fn[h]));
    };
    return (
      window.addEventListener("keydown", u),
      () => window.removeEventListener("keydown", u)
    );
  }, [t]);
  const c = (u) => {
    (u !== e || !n.has(u)) && t(u);
  };
  return s.jsx("div", {
    role: "tablist",
    "aria-label": a ? "Platforms" : "平台切换",
    className: "platform-tabs app-no-drag",
    "data-testid": "platform-switcher",
    children: fn.map((u, f) => {
      const h = i(Jh[u].label),
        m = u === e,
        g = n.has(u);
      return s.jsxs(
        "button",
        {
          ref: (b) => {
            l.current[f] = b;
          },
          type: "button",
          role: "tab",
          "aria-label": h,
          "aria-selected": m,
          tabIndex: m ? 0 : -1,
          className: `pc-${u}`,
          "data-testid": `platform-switcher-${u}`,
          "data-platform": u,
          "data-locked": !g,
          title: `${h}${g ? "" : a ? " · Set up" : " · 前往配置"}`,
          onClick: () => c(u),
          onKeyDown: (b) => {
            var y;
            const p =
              b.key === "ArrowRight"
                ? (f + 1) % fn.length
                : b.key === "ArrowLeft"
                  ? (f + fn.length - 1) % fn.length
                  : b.key === "Home"
                    ? 0
                    : b.key === "End"
                      ? fn.length - 1
                      : -1;
            p < 0 ||
              (b.preventDefault(), (y = l.current[p]) == null || y.focus());
          },
          children: [
            s.jsx(qm, { platform: u, size: 18 }),
            (o === u || r.has(u)) &&
              s.jsx("span", {
                className: "platform-activity-dot",
                "aria-hidden": "true",
              }),
          ],
        },
        u,
      );
    }),
  });
}
const _i = "douzy:youtube-auth-changed";
function AA(e) {
  window.dispatchEvent(new CustomEvent(_i, { detail: e }));
}
const fP = 15e3,
  Ia = { running: 0, failed: 0 };
function hP() {
  const e = new Date();
  return (e.setHours(0, 0, 0, 0), Math.floor(e.getTime() / 1e3));
}
function mP(e) {
  const [t, n] = d.useState(Ia);
  return (
    d.useEffect(() => {
      let r = !0,
        o = null;
      const a = async () => {
        o == null || o.abort();
        const l = new AbortController();
        o = l;
        try {
          const c = await A.jobsSummary(
            { platform: e, todayStart: hP() },
            { signal: l.signal },
          );
          if (!r || l.signal.aborted) return;
          n({ running: c.running, failed: c.today_failed });
        } catch {
          r && !l.signal.aborted && n(Ia);
        }
      };
      (n(Ia), a());
      const i = window.setInterval(() => void a(), fP);
      return () => {
        ((r = !1), o == null || o.abort(), window.clearInterval(i));
      };
    }, [e]),
    t
  );
}
const pP = 6e4,
  gP = new Set(["pro_expired", "cookie_expired", "rate_limited", "disk_low"]);
function yP(e) {
  const [t, n] = d.useState(void 0),
    r = e === "douyin";
  return (
    d.useEffect(() => {
      if (!r) {
        n(void 0);
        return;
      }
      let o = !0,
        a = null;
      const i = async () => {
        a == null || a.abort();
        const c = new AbortController();
        a = c;
        try {
          const u = await A.subscriptions.scheduler({ signal: c.signal });
          if (!o || c.signal.aborted) return;
          n({ alert: gP.has(u.paused_reason) });
        } catch {
          o && !c.signal.aborted && n({ alert: !1 });
        }
      };
      i();
      const l = window.setInterval(() => void i(), pP);
      return () => {
        ((o = !1), a == null || a.abort(), window.clearInterval(l));
      };
    }, [r]),
    t
  );
}
const bP = 1e4,
  xP = [
    { to: "/following", label: "关注", icon: Xd },
    { to: "/subscriptions", label: "订阅", icon: rx },
    { to: "/my-content", label: "收藏与喜欢", icon: Ja },
  ],
  Hu = [
    { to: "/", label: "链接任务", icon: ir, end: !0 },
    { to: "/batch-download", label: "多链接队列", icon: Zx },
    { to: "/batch", label: "任务中心", icon: no },
    { to: "/history", label: "作品档案", icon: ar },
  ],
  vP = [
    { to: "/youtube", label: "YouTube 工作台", icon: Vd, end: !0 },
    { to: "/batch", label: "任务中心", icon: no },
    { to: "/history", label: "YouTube 档案", icon: ar },
  ],
  wP = [
    { to: "/telegram", label: "Telegram 工作台", icon: Hd, end: !0 },
    { to: "/batch", label: "任务中心", icon: no },
    { to: "/history", label: "Telegram 档案", icon: ar },
  ],
  kP = [
    { to: "/instagram", label: "Instagram 工作台", icon: ir, end: !0 },
    { to: "/batch", label: "任务中心", icon: no },
    { to: "/history", label: "Instagram 档案", icon: ar },
  ],
  SP = [
    { to: "/x", label: "X 工作台", icon: ir, end: !0 },
    { to: "/batch", label: "任务中心", icon: no },
    { to: "/history", label: "X 档案", icon: ar },
  ],
  _P = {
    "zh-CN": {
      nav: {
        关注: "关注",
        订阅: "订阅",
        收藏与喜欢: "收藏与喜欢",
        链接任务: "链接任务",
        多链接队列: "多链接队列",
        任务中心: "任务中心",
        作品档案: "作品档案",
        "YouTube 工作台": "YouTube 工作台",
        "YouTube 档案": "YouTube 档案",
        "Telegram 工作台": "Telegram 工作台",
        "Telegram 档案": "Telegram 档案",
        "X 工作台": "X 工作台",
        "X 档案": "X 档案",
        设置: "设置",
      },
      groups: {
        platform: "平台",
        account: "账号内容",
        local: "任务与管理",
        system: "系统",
      },
      footer: {
        settingsHint: "平台 / 账号 / 偏好",
        diagnostics: "网络诊断",
        diagnosticsHint: "代理与平台自检",
        themeHint: "切换明暗外观",
        themeLight: "浅色",
        themeDark: "深色",
        languageTitle: "语言",
        languageHint: "切换为英文",
        versionPrefix: "Video Download Tool Desktop",
      },
      account: {
        douyinTitle: "抖音账号",
        youtubeTitle: "YouTube 账号",
        telegramTitle: "Telegram 账号",
        xTitle: "X 账号",
        youtubeVerified: "已验证",
        youtubeNotVerified: "未验证",
        youtubeNeedsVerify: "需重新验证",
        tiktokStatus: "公开内容无需登录",
        telegramAvailable: "运行时已就绪",
        telegramUnavailable: "运行时不可用",
        telegramDiagnostics: "查看诊断",
        xConnected: "已连接",
        xUnconfigured: "未配置",
        xExpired: "登录已失效",
        verifyYouTubeLogin: "验证 YouTube 登录",
        verifyShort: "验证",
        diagnosticsShort: "诊断",
        loginShort: "登录",
        checking: "检查中…",
        loggedIn: "已登录",
        loggedOut: "未登录",
        manage: "管理",
        loginDouyin: "登录抖音",
        failed: "检查失败",
        retry: "重试",
        panelClosed: "面板未打开",
        openPanel: "前往打开",
        openPanelTitle: "去平台与插件打开面板",
      },
    },
    "en-US": {
      nav: {
        关注: "Following",
        订阅: "Subscriptions",
        收藏与喜欢: "Saved & Liked",
        链接任务: "Link Task",
        多链接队列: "Multi-link Queue",
        任务中心: "Tasks",
        作品档案: "Archive",
        "YouTube 工作台": "Workbench",
        "YouTube 档案": "YouTube Archive",
        "Telegram 工作台": "Workbench",
        "Telegram 档案": "Telegram Archive",
        "X 工作台": "Workbench",
        "X 档案": "X Archive",
        设置: "Settings",
      },
      groups: {
        platform: "Platform",
        account: "Account Content",
        local: "Tasks & Management",
        system: "System",
      },
      footer: {
        settingsHint: "Platforms / account / prefs",
        diagnostics: "Network check",
        diagnosticsHint: "Proxy & platform checks",
        themeHint: "Toggle light-dark theme",
        themeLight: "Light",
        themeDark: "Dark",
        languageTitle: "Language",
        languageHint: "Switch to Chinese",
        versionPrefix: "Video Download Tool Desktop",
      },
      account: {
        douyinTitle: "Douyin Account",
        youtubeTitle: "YouTube Account",
        telegramTitle: "Telegram Account",
        xTitle: "X Account",
        youtubeVerified: "Verified",
        youtubeNotVerified: "Not verified",
        youtubeNeedsVerify: "Verify again",
        tiktokStatus: "No sign-in needed",
        telegramAvailable: "Runtime ready",
        telegramUnavailable: "Runtime unavailable",
        telegramDiagnostics: "Check diagnostics",
        xConnected: "Connected",
        xUnconfigured: "Not configured",
        xExpired: "Sign-in expired",
        verifyYouTubeLogin: "Verify YouTube login",
        verifyShort: "Verify",
        diagnosticsShort: "Check",
        loginShort: "Sign in",
        checking: "Checking…",
        loggedIn: "Signed in",
        loggedOut: "Signed out",
        manage: "Manage",
        loginDouyin: "Sign in to Douyin",
        failed: "Check failed",
        retry: "Retry",
        panelClosed: "Panel not open",
        openPanel: "Open panel",
        openPanelTitle: "Open the panel in Platforms & plugins",
      },
    },
  },
  TP = {
    green: "bg-ok",
    gray: "bg-muted",
    amber: "bg-warn",
    red: "bg-bad",
    cyan: "bg-p-d",
  };
function Un({
  icon: e,
  title: t,
  statusLabel: n,
  statusColor: r,
  actionLabel: o,
  actionTitle: a,
  onAction: i,
  actionDisabled: l,
  testIdPrefix: c,
  showStatusDot: u = !0,
  layout: f = "inline",
  density: h = "normal",
}) {
  const m = f === "stacked";
  return s.jsxs("div", {
    className: m
      ? "flex flex-col items-stretch gap-2"
      : `flex flex-wrap items-center justify-between ${h === "compact" ? "gap-1.5" : "gap-2"}`,
    "data-testid": c ? `${c}-row` : void 0,
    children: [
      s.jsxs("div", {
        className: "flex min-w-0 grow basis-auto items-center gap-2",
        children: [
          s.jsx("span", { className: "flex-shrink-0 text-muted", children: e }),
          s.jsxs("div", {
            className: "min-w-0",
            children: [
              s.jsx("div", {
                className: `${h === "compact" ? "text-2xs leading-3" : "text-2xs"} truncate text-muted`,
                title: t,
                "data-testid": c ? `${c}-title` : void 0,
                children: t,
              }),
              s.jsxs("div", {
                className: `flex items-center gap-1.5 text-fg2 ${h === "compact" ? "text-2xs leading-4" : "text-xs"}`,
                children: [
                  u &&
                    s.jsx("span", {
                      className: `inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full ${TP[r]}`,
                      "data-testid": c ? `${c}-dot` : void 0,
                      "data-color": r,
                    }),
                  s.jsx("span", {
                    className: "min-w-0 break-words",
                    "data-testid": c ? `${c}-status` : void 0,
                    children: n,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      o
        ? s.jsx("button", {
            type: "button",
            className:
              "app-no-drag flex-shrink-0 whitespace-nowrap rounded-md border border-transparent px-2 py-0.5 text-2xs text-p-d transition-colors hover:bg-p-m disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent " +
              (m ? "w-full" : ""),
            "aria-label": a,
            title: a ?? o,
            disabled: l,
            onClick: i,
            "data-testid": c ? `${c}-action` : void 0,
            children: o,
          })
        : null,
    ],
  });
}
function Da({
  items: e,
  labels: t,
  taskCounts: n,
  subAlert: r,
  labelledBy: o,
  lockedTo: a,
}) {
  const i = F();
  return s.jsx("ul", {
    className: "space-y-1",
    "aria-labelledby": o,
    children: e.map((l) => {
      const c = l.icon,
        u = t[l.label] ?? l.label,
        f = !!a && !["/batch", "/history"].includes(l.to),
        h =
          !f &&
          l.to === "/batch" &&
          n !== void 0 &&
          (n.running > 0 || n.failed > 0),
        m =
          !f &&
          l.to === "/subscriptions" &&
          (r == null ? void 0 : r.alert) === !0;
      return f
        ? s.jsx(
            "li",
            {
              children: s.jsxs(Kt, {
                to: a,
                "data-locked": !0,
                "aria-label": i(
                  `${u}，请先打开功能面板`,
                  `${u}, open the feature panel first`,
                ),
                className:
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted transition-colors hover:bg-line2 hover:text-fg2",
                children: [
                  s.jsx(c, { size: 16, strokeWidth: 1.5 }),
                  s.jsx("span", { children: u }),
                  s.jsx(Fd, {
                    size: 12,
                    strokeWidth: 1.8,
                    className: "ml-auto",
                    "aria-hidden": !0,
                  }),
                ],
              }),
            },
            l.to,
          )
        : s.jsx(
            "li",
            {
              children: s.jsx(id, {
                to: l.to,
                end: l.end,
                className: ({ isActive: g }) =>
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors " +
                  (g
                    ? "bg-card text-fg shadow-sm"
                    : "text-fg2 hover:bg-line2 hover:text-fg"),
                children: ({ isActive: g }) =>
                  s.jsxs(s.Fragment, {
                    children: [
                      s.jsx(c, {
                        size: 16,
                        strokeWidth: 1.5,
                        className: g ? "text-p-d" : "text-muted",
                      }),
                      s.jsx("span", { children: u }),
                      (h || m || g) &&
                        s.jsxs("span", {
                          className: "ml-auto flex items-center gap-1.5",
                          children: [
                            h &&
                              n &&
                              s.jsxs("span", {
                                className:
                                  "flex items-center gap-1 text-2xs tabular-nums",
                                "data-testid": "task-nav-badge",
                                "aria-label": i(
                                  `${n.running} 个进行中任务，${n.failed} 个今日失败任务`,
                                  `${n.running} running, ${n.failed} failed today`,
                                ),
                                children: [
                                  n.running > 0 &&
                                    s.jsx("span", {
                                      className:
                                        "rounded-full bg-p-s px-1.5 py-0.5 text-p-d",
                                      children: n.running,
                                    }),
                                  n.failed > 0 &&
                                    s.jsx("span", {
                                      className:
                                        "rounded-full bg-bad-bg px-1.5 py-0.5 text-bad",
                                      children: n.failed,
                                    }),
                                ],
                              }),
                            m &&
                              s.jsx("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-bad",
                                "data-testid": "subscription-nav-alert",
                              }),
                            g &&
                              s.jsx("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-p-d",
                              }),
                          ],
                        }),
                    ],
                  }),
              }),
            },
            l.to,
          );
    }),
  });
}
function Ma({ id: e, children: t }) {
  return s.jsx("h2", {
    id: e,
    className: "px-3 pb-1.5 pt-3 text-2xs font-semibold text-muted",
    children: t,
  });
}
const Yu =
    "app-no-drag group flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg border px-1 py-1.5 text-center transition-all",
  CP = {
    violet: {
      idle: "border-transparent text-fg2 hover:bg-line2 hover:text-fg",
      active: "border-transparent bg-card text-p-d shadow-sm",
      icon: "",
    },
  };
function Ro({
  icon: e,
  title: t,
  hint: n,
  tone: r,
  testId: o,
  to: a,
  onClick: i,
}) {
  const l = CP[r],
    u = _((h) => h.uiLanguage) === "en-US" ? `${t}, ${n}` : `${t}，${n}`,
    f = s.jsxs(s.Fragment, {
      children: [
        s.jsx("span", {
          className: `grid h-5 w-5 flex-shrink-0 place-items-center rounded-md transition-colors ${l.icon}`,
          children: s.jsx(e, { size: 13, strokeWidth: 1.7 }),
        }),
        s.jsx("span", {
          className: "whitespace-nowrap text-2xs font-medium leading-4",
          children: t,
        }),
      ],
    });
  return a
    ? s.jsx(id, {
        to: a,
        className: ({ isActive: h }) => `${Yu} ${h ? l.active : l.idle}`,
        "aria-label": u,
        "data-testid": o,
        children: f,
      })
    : s.jsx("button", {
        type: "button",
        className: `${Yu} ${l.idle}`,
        "aria-label": u,
        onClick: i,
        "data-testid": o,
        children: f,
      });
}
function jP() {
  var nn;
  const e = F(),
    [t, n] = d.useState(""),
    r = Je(),
    o = De(),
    a = ne(or),
    i = ne((R) => R.openActivation),
    l = _((R) => R.currentPlatform),
    c = _((R) => R.uiLanguage),
    u = _((R) => R.uiTheme),
    f = _((R) => R.douyinAuthStatus),
    h = _((R) => R.setCurrentPlatform),
    m = _((R) => R.setUiTheme),
    g = _((R) => R.setUiLanguage),
    b = _((R) => R.clearHomeInput),
    p = ct((R) => R.snapshot),
    y = Jt((R) => R.snapshot),
    x = Jt((R) => R.authStatus),
    { capabilities: w, loading: k } = gl(),
    v = _P[c],
    T = mP(l),
    C = yP(l),
    j = Zn("telegram", p, w),
    M = Zn("x", p, w, y),
    $ = Oa(u) === "dark" ? "light" : "dark",
    V = $ === "light" ? Mv : uv,
    P = $ === "light" ? v.footer.themeLight : v.footer.themeDark,
    z = new Set([
      ...["douyin", "tiktok", "youtube"].filter((R) => Ge(p, R)),
      ...(j.available ? ["telegram"] : []),
      ...((nn = w.x) != null && nn.available ? ["instagram"] : []),
      ...(M.available ? ["x"] : []),
    ]),
    J = y.loadState === "ready" && y.panel.status === "open",
    te = l === "instagram" || l === "telegram" || (l === "x" ? J : z.has(l));
  l === "instagram" || l === "telegram" || l === "x" || em(p);
  const oe =
      l === "telegram"
        ? wP
        : l === "instagram"
          ? kP
          : l === "x"
            ? SP
            : l === "youtube"
              ? vP
              : l === "tiktok"
                ? Hu.filter((R) => R.to !== "/batch-download")
                : Hu,
    O = d.useCallback(
      (R) => {
        const He = R !== l;
        if (He) {
          (h(R),
            b(),
            MN(),
            Mu.setState({
              url: "",
              scan: null,
              selectedIds: new Set(),
              settingsOpen: !1,
            }),
            Mu.getState().bumpScanToken(),
            HN.getState().clearSelection());
          for (const Nt of ["collects", "collectmixes", "likes"])
            ZN.getState().clearSelection(Nt);
        }
        if (!(
          R === "instagram" ||
          R === "telegram" ||
          (R === "x" ? y.panel.status === "open" : Ge(p, R))
        )) {
          r(`/plugins?focus=${R}`);
          return;
        }
        if (
          ["/batch", "/history", "/settings", "/plugins"].includes(o.pathname)
        )
          return;
        He &&
          r(
            R === "instagram"
              ? "/instagram"
              : R === "youtube"
                ? "/youtube"
                : R === "telegram"
                  ? "/telegram"
                  : R === "x"
                    ? "/x"
                    : "/",
          );
      },
      [l, h, b, r, p, y, o.pathname],
    ),
    U = d.useCallback(async () => {
      await Wr(!0);
    }, []);
  d.useEffect(() => {
    Wr();
    const R = window.api.onCookiesChanged(() => {
      U();
    });
    return () => R();
  }, [U]);
  const [ae, q] = d.useState("checking"),
    _e = d.useCallback((R) => {
      if (!R) {
        q("failed");
        return;
      }
      if (R.logged_in) {
        q("verified");
        return;
      }
      q(R.status === "expired" ? "expired" : "unconfigured");
    }, []),
    ge = d.useRef(0),
    Be = d.useCallback(async () => {
      const R = ++ge.current;
      q("checking");
      try {
        const He = await zr(A.youtubeAuthStatus(), bP);
        R === ge.current && _e(He);
      } catch {
        R === ge.current && q("failed");
      }
    }, [_e]);
  (d.useEffect(() => {
    l === "youtube" && Be();
  }, [l, Be]),
    d.useEffect(() => {
      const R = (He) => {
        ((ge.current += 1), _e(He.detail ?? null));
      };
      return (
        window.addEventListener(_i, R),
        () => window.removeEventListener(_i, R)
      );
    }, [_e]));
  const Te = (() => {
      switch (f) {
        case "checking":
          return {
            statusLabel: v.account.checking,
            statusColor: "gray",
            actionLabel: "···",
            actionDisabled: !0,
          };
        case "logged-in":
          return {
            statusLabel: v.account.loggedIn,
            statusColor: "green",
            actionLabel: v.account.manage,
            onAction: () => r("/settings?section=account"),
          };
        case "logged-out":
          return {
            statusLabel: v.account.loggedOut,
            statusColor: "gray",
            actionLabel: v.account.loginShort,
            actionTitle: v.account.loginDouyin,
            onAction: () => {
              window.api.openLoginWindow();
            },
          };
        case "failed":
          return {
            statusLabel: v.account.failed,
            statusColor: "amber",
            actionLabel: v.account.retry,
            onAction: () => {
              U();
            },
          };
      }
    })(),
    et = (() => {
      switch (ae) {
        case "checking":
          return {
            statusLabel: v.account.checking,
            statusColor: "gray",
            actionLabel: "···",
            actionDisabled: !0,
          };
        case "verified":
          return {
            statusLabel: v.account.youtubeVerified,
            statusColor: "green",
            actionLabel: v.account.manage,
            onAction: () => r("/settings?section=youtube-account"),
          };
        case "expired":
          return {
            statusLabel: v.account.youtubeNeedsVerify,
            statusColor: "amber",
            actionLabel: v.account.verifyShort,
            actionTitle: v.account.verifyYouTubeLogin,
            onAction: () => r("/settings?section=youtube-account"),
          };
        case "unconfigured":
          return {
            statusLabel: v.account.youtubeNotVerified,
            statusColor: "gray",
            actionLabel: v.account.verifyShort,
            actionTitle: v.account.verifyYouTubeLogin,
            onAction: () => r("/settings?section=youtube-account"),
          };
        case "failed":
          return {
            statusLabel: v.account.failed,
            statusColor: "amber",
            actionLabel: v.account.retry,
            onAction: () => {
              Be();
            },
          };
      }
    })(),
    We = k
      ? {
          statusLabel: v.account.checking,
          statusColor: "gray",
          actionLabel: "···",
          actionDisabled: !0,
        }
      : j.available
        ? {
            statusLabel: v.account.telegramAvailable,
            statusColor: "cyan",
            actionLabel: v.account.manage,
            onAction: () => r("/telegram"),
          }
        : {
            statusLabel: v.account.telegramUnavailable,
            statusColor: "amber",
            actionLabel: v.account.diagnosticsShort,
            actionTitle: v.account.telegramDiagnostics,
            onAction: () => r("/settings?section=diagnostics"),
          },
    tt = k
      ? {
          statusLabel: v.account.checking,
          statusColor: "gray",
          actionLabel: "···",
          actionDisabled: !0,
        }
      : M.available
        ? {
            statusLabel:
              x === "connected"
                ? v.account.xConnected
                : x === "expired"
                  ? v.account.xExpired
                  : x === "failed"
                    ? v.account.failed
                    : v.account.xUnconfigured,
            statusColor: x === "connected" ? "green" : "amber",
            actionLabel: v.account.manage,
            onAction: () => r("/settings?section=x-account"),
          }
        : {
            statusLabel: v.account.telegramUnavailable,
            statusColor: "amber",
            actionLabel: v.account.diagnosticsShort,
            actionTitle: v.account.telegramDiagnostics,
            onAction: () => r("/settings?section=diagnostics"),
          },
    tn = {
      douyin: v.account.douyinTitle,
      tiktok: "TikTok",
      youtube: v.account.youtubeTitle,
      telegram: v.account.telegramTitle,
      instagram: "Instagram",
      x: v.account.xTitle,
    }[l];
  return (
    d.useEffect(() => {
      window.api
        .getAppVersion()
        .then(n)
        .catch(() => {});
    }, []),
    s.jsxs("nav", {
      className:
        "app-sidebar flex flex-shrink-0 flex-col border-r border-line2",
      children: [
        s.jsx("div", { className: "app-drag h-7 w-full" }),
        s.jsx("div", {
          className: "app-drag px-5 pb-2",
          children: s.jsxs("div", {
            className: "mt-1 flex items-center gap-2",
            children: [
              s.jsx(kl, { variant: "mark", size: 22, title: "" }),
              s.jsx("div", {
                className: "text-lg font-semibold leading-none text-fg",
                children: "视频下载工具",
              }),
            ],
          }),
        }),
        s.jsx("div", {
          className: "app-no-drag mt-2 px-3",
          children: s.jsx(dP, { current: l, onChange: O, enabledPlatforms: z }),
        }),
        s.jsxs("div", {
          className: "sidebar-middle mt-3 min-h-0 flex flex-1 flex-col",
          children: [
            s.jsx("div", {
              className:
                l === "douyin"
                  ? "mx-3 rounded-xl border border-transparent bg-p-s"
                  : "mx-3 rounded-lg border border-transparent bg-p-s",
              "data-testid": "sidebar-account-context",
              children: s.jsx("div", {
                className: l === "douyin" ? "px-3 pb-2 pt-3" : "px-3 py-2",
                children: te
                  ? l === "douyin"
                    ? s.jsx(Un, {
                        icon: s.jsx(Ka, { size: 16, strokeWidth: 1.5 }),
                        title: v.account.douyinTitle,
                        statusLabel: Te.statusLabel,
                        statusColor: Te.statusColor,
                        actionLabel: Te.actionLabel,
                        actionTitle: Te.actionTitle,
                        onAction: Te.onAction,
                        actionDisabled: Te.actionDisabled,
                        testIdPrefix: "douyin",
                        density: "compact",
                      })
                    : l === "youtube"
                      ? s.jsx(Un, {
                          icon: s.jsx(Vd, { size: 16, strokeWidth: 1.5 }),
                          title: v.account.youtubeTitle,
                          statusLabel: et.statusLabel,
                          statusColor: et.statusColor,
                          actionLabel: et.actionLabel,
                          actionTitle: et.actionTitle,
                          onAction: et.onAction,
                          actionDisabled: et.actionDisabled,
                          testIdPrefix: "youtube",
                          density: "compact",
                        })
                      : l === "telegram"
                        ? s.jsx(Un, {
                            icon: s.jsx(Hd, { size: 16, strokeWidth: 1.5 }),
                            title: v.account.telegramTitle,
                            statusLabel: We.statusLabel,
                            statusColor: We.statusColor,
                            actionLabel: We.actionLabel,
                            actionTitle: We.actionTitle,
                            onAction: We.onAction,
                            actionDisabled: We.actionDisabled,
                            testIdPrefix: "telegram",
                            density: "compact",
                          })
                        : l === "instagram"
                          ? s.jsx(Kt, {
                              to: "/instagram",
                              className: "text-sm text-p-d",
                              children: e(
                                "Instagram 登录来源",
                                "Instagram sign-in",
                              ),
                            })
                          : l === "x"
                            ? s.jsx(Un, {
                                icon: s.jsx(qm, { platform: "x", size: 16 }),
                                title: v.account.xTitle,
                                statusLabel: tt.statusLabel,
                                statusColor: tt.statusColor,
                                actionLabel: tt.actionLabel,
                                actionTitle: tt.actionTitle,
                                onAction: tt.onAction,
                                actionDisabled: tt.actionDisabled,
                                testIdPrefix: "x",
                                density: "compact",
                              })
                            : s.jsx(Un, {
                                icon: s.jsx(Ka, { size: 16, strokeWidth: 1.5 }),
                                title: "TikTok",
                                statusLabel: v.account.tiktokStatus,
                                statusColor: "gray",
                                showStatusDot: !1,
                                testIdPrefix: "tiktok",
                                density: "compact",
                              })
                  : s.jsx(Un, {
                      icon: s.jsx(gv, { size: 16, strokeWidth: 1.5 }),
                      title: tn,
                      statusLabel: v.account.panelClosed,
                      statusColor: "gray",
                      showStatusDot: !1,
                      actionLabel: v.account.openPanel,
                      actionTitle: v.account.openPanelTitle,
                      onAction: () => r(`/plugins?focus=${l}`),
                      testIdPrefix: l,
                      density: "compact",
                    }),
              }),
            }),
            s.jsxs("div", {
              className: "sidebar-navigation mt-2 px-3",
              children: [
                s.jsx(Ma, {
                  id: "sidebar-downloads-heading",
                  children: c === "en-US" ? "Download" : "下载",
                }),
                s.jsx(Da, {
                  items: oe.filter(
                    (R) => !["/batch", "/history"].includes(R.to),
                  ),
                  labels: v.nav,
                  labelledBy: "sidebar-downloads-heading",
                  lockedTo: te ? void 0 : `/plugins?focus=${l}`,
                }),
                l === "douyin" &&
                  s.jsxs(s.Fragment, {
                    children: [
                      s.jsx(Ma, {
                        id: "sidebar-account-heading",
                        children: v.groups.account,
                      }),
                      s.jsx(Da, {
                        items: xP,
                        labels: v.nav,
                        subAlert: C,
                        labelledBy: "sidebar-account-heading",
                        lockedTo: te ? void 0 : "/plugins?focus=douyin",
                      }),
                    ],
                  }),
                s.jsx(Ma, {
                  id: "sidebar-management-heading",
                  children: c === "en-US" ? "Manage" : "管理",
                }),
                s.jsx(Da, {
                  items: oe.filter((R) =>
                    ["/batch", "/history"].includes(R.to),
                  ),
                  labels: v.nav,
                  taskCounts: T,
                  labelledBy: "sidebar-management-heading",
                }),
              ],
            }),
            s.jsx(eP, {
              running: T.running,
              needsAttention: T.failed,
              english: c === "en-US",
            }),
          ],
        }),
        s.jsxs("div", {
          className: "space-y-2 border-t border-line2 px-2.5 py-2",
          "data-testid": "sidebar-account-area",
          children: [
            s.jsx(tP, { className: "w-full" }),
            s.jsxs("div", {
              className: "sidebar-footer-actions grid grid-cols-4 gap-1",
              "data-testid": "sidebar-footer-actions",
              children: [
                s.jsx(Ro, {
                  icon: Pv,
                  title: v.nav.设置,
                  hint: v.footer.settingsHint,
                  tone: "violet",
                  to: "/settings",
                  testId: "sidebar-settings-shortcut",
                }),
                s.jsx(Ro, {
                  icon: qb,
                  title: v.footer.diagnostics,
                  hint: v.footer.diagnosticsHint,
                  tone: "violet",
                  onClick: () => r("/settings?section=diagnostics&network=1"),
                  testId: "sidebar-network-diagnostics-shortcut",
                }),
                s.jsx(Ro, {
                  icon: V,
                  title: P,
                  hint: v.footer.themeHint,
                  tone: "violet",
                  onClick: () => m($),
                  testId: "sidebar-theme-shortcut",
                }),
                s.jsx(Ro, {
                  icon: Xx,
                  title: v.footer.languageTitle,
                  hint: v.footer.languageHint,
                  tone: "violet",
                  onClick: () => g(c === "en-US" ? "zh-CN" : "en-US"),
                  testId: "sidebar-language-shortcut",
                }),
              ],
            }),
            s.jsxs("div", {
              className:
                "flex items-center justify-between px-1 text-2xs text-muted",
              "data-testid": "sidebar-version",
              children: [
                s.jsx("span", { children: v.footer.versionPrefix }),
                s.jsxs("span", { children: ["v", t || "—"] }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function EP() {
  const [e, t] = d.useState({ phase: "idle" });
  return (
    d.useEffect(() => {
      let n = !1,
        r = !1;
      const o = window.api.onUpdateStatus((a) => {
        ((r = !0), t(a));
      });
      return (
        window.api
          .getUpdateStatus()
          .then((a) => {
            !n && !r && t(a);
          })
          .catch(() => {}),
        () => {
          ((n = !0), o());
        }
      );
    }, []),
    e
  );
}
const Xm = {
    "zh-CN": {
      update: "立即更新",
      download: "前往下载",
      cancel: "取消",
      restart: "重启完成更新",
      progress: "下载进度",
      verifying: "正在校验…",
    },
    "en-US": {
      update: "Update now",
      download: "Get update",
      cancel: "Cancel",
      restart: "Restart to update",
      progress: "Download progress",
      verifying: "Verifying…",
    },
  },
  NP = {
    primary: "rounded-full bg-p px-3 py-1 text-xs font-semibold text-p-ink",
    secondary:
      "rounded-full border border-line px-3 py-1 text-xs text-fg2 hover:bg-raised2",
  },
  Gm = {
    overlay: { track: "bg-track", fill: "bg-p", hint: "text-muted" },
    themed: { track: "bg-track", fill: "bg-p", hint: "text-muted" },
  };
function Mr({ tone: e, kind: t, onClick: n, children: r }) {
  if (e === "themed") {
    const o = t === "primary" ? "primary" : "ghost";
    return s.jsx(ke, {
      variant: o,
      accent: "amber",
      size: "sm",
      onClick: n,
      children: r,
    });
  }
  return s.jsx("button", {
    type: "button",
    className: NP[t],
    onClick: n,
    children: r,
  });
}
function PP({ percent: e, language: t, tone: n }) {
  const r = Xm[t],
    o = Gm[n],
    a = e >= 100;
  return s.jsxs("div", {
    className: "flex items-center gap-2",
    children: [
      s.jsx("div", {
        role: "progressbar",
        "aria-label": r.progress,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": e,
        className: `h-1.5 w-32 overflow-hidden rounded-full ${o.track}`,
        children: s.jsx("div", {
          className: `h-full ${o.fill}`,
          style: { width: `${e}%` },
        }),
      }),
      a
        ? s.jsx("span", {
            className: `text-xs ${o.hint}`,
            children: r.verifying,
          })
        : s.jsx(Mr, {
            tone: n,
            kind: "secondary",
            onClick: () => void window.api.cancelUpdate(),
            children: r.cancel,
          }),
    ],
  });
}
function RP({ status: e, language: t, tone: n = "overlay", os: r = Gu() }) {
  const o = Xm[t],
    a = Gm[n],
    i = () => void window.api.openExternal(gn);
  if (e.phase === "available")
    return e.canInstallInApp
      ? s.jsx(Mr, {
          tone: n,
          kind: "primary",
          onClick: () => void window.api.downloadUpdate(),
          children: o.update,
        })
      : s.jsx(Mr, {
          tone: n,
          kind: "primary",
          onClick: i,
          children: o.download,
        });
  if (e.phase === "downloading")
    return s.jsx(PP, { percent: e.percent ?? 0, language: t, tone: n });
  if (e.phase === "ready") {
    const l = s.jsx(Mr, {
      tone: n,
      kind: "primary",
      onClick: () => void window.api.installUpdate(),
      children: o.restart,
    });
    return r !== "windows"
      ? l
      : s.jsxs("div", {
          className: "flex flex-col items-end gap-1",
          children: [
            l,
            s.jsx("p", {
              className: `max-w-xs text-right text-xs leading-5 ${a.hint}`,
              children: Lp[t],
            }),
          ],
        });
  }
  return e.phase === "error"
    ? s.jsx(Mr, {
        tone: n,
        kind: "secondary",
        onClick: i,
        children: o.download,
      })
    : null;
}
const AP = {
    "zh-CN": {
      titles: {
        available: "发现新版本",
        downloading: "正在下载新版本",
        ready: "新版本已下载",
        installing: "正在安装新版本",
      },
      inAppBody:
        "新版本已就绪。点「立即更新」下载，完成后点「重启完成更新」即可。",
      manualBody: "请前往下载页获取并安装新版本。",
      readyBody: "点「重启完成更新」完成安装。",
      later: "稍后",
      close: "关闭",
      errorTitle: "更新检查失败",
      failedTitle: "更新未完成",
    },
    "en-US": {
      titles: {
        available: "Update available",
        downloading: "Downloading update",
        ready: "Update downloaded",
        installing: "Installing update",
      },
      inAppBody:
        'A new version is ready. Click "Update now" to download it, then "Restart to update".',
      manualBody: "Open the download page to get and install the new version.",
      readyBody: 'Click "Restart to update" to install it.',
      later: "Later",
      close: "Close",
      errorTitle: "Update check failed",
      failedTitle: "Update not completed",
    },
  },
  Jm = new Set(["downloading", "installing"]),
  LP = new Set(["available", "ready"]);
function IP(e, t, n) {
  if (e.phase === "idle") return { title: "", body: "" };
  if (e.phase === "error")
    return {
      title:
        !e.version && e.errorCode !== "install" ? t.errorTitle : t.failedTitle,
      body: Ip(e.errorCode, n),
    };
  const r = e.version ? ` v${e.version}` : "";
  let o = "";
  return (
    e.phase === "available" &&
      (o = e.canInstallInApp ? t.inAppBody : t.manualBody),
    e.phase === "ready" && (o = t.readyBody),
    { title: `${t.titles[e.phase]}${r}`, body: o }
  );
}
function DP({ status: e, copy: t, language: n, onDismiss: r }) {
  return s.jsxs("div", {
    className: "mt-3 flex items-baseline justify-end gap-2",
    children: [
      !Jm.has(e.phase) &&
        s.jsx("button", {
          type: "button",
          className:
            "rounded-full border border-line px-3 py-1 text-xs text-fg2 hover:bg-raised2",
          onClick: r,
          children: LP.has(e.phase) ? t.later : t.close,
        }),
      s.jsx(RP, { status: e, language: n }),
    ],
  });
}
function MP({ status: e, onDismiss: t }) {
  const n = _((a) => a.uiLanguage),
    r = AP[n],
    o = d.useMemo(() => IP(e, r, n), [r, e, n]);
  return s.jsxs("div", {
    role: "status",
    className:
      "fixed left-1/2 top-10 z-40 w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-line bg-raised p-4 pr-12 text-fg shadow-2xl",
    children: [
      !Jm.has(e.phase) &&
        s.jsx("button", {
          type: "button",
          "aria-label": r.close,
          title: r.close,
          className:
            "absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full text-muted transition hover:bg-raised2 hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-p-d",
          onClick: t,
          children: s.jsx(Ct, {
            size: 16,
            strokeWidth: 1.75,
            "aria-hidden": "true",
          }),
        }),
      s.jsx("p", { className: "text-sm font-semibold", children: o.title }),
      o.body &&
        s.jsx("p", {
          className: "mt-1 break-words text-xs leading-5 text-fg2",
          children: o.body,
        }),
      s.jsx(DP, { status: e, copy: r, language: n, onDismiss: t }),
    ],
  });
}
function OP() {
  const e = De(),
    t = EP(),
    [n, r] = d.useState(null);
  return e.pathname === "/settings" || t.phase === "idle" || n === t
    ? null
    : s.jsx(MP, { status: t, onDismiss: () => r(t) });
}
const $P = {
    "zh-CN": {
      fallbackTitle: "网页",
      reload: "重新加载",
      back: "返回上一页",
      backLabel: "返回",
      closeLabel: "关闭",
      openExternal: "在浏览器中打开",
      close: "关闭网页",
      loading: "正在加载",
      failedTitle: "页面没有打开",
      failedBody: "检查网络后重试，或改用浏览器打开。",
      retry: "重试",
    },
    "en-US": {
      fallbackTitle: "Web page",
      reload: "Reload",
      back: "Go back",
      backLabel: "Back",
      closeLabel: "Close",
      openExternal: "Open in browser",
      close: "Close page",
      loading: "Loading",
      failedTitle: "The page didn't open",
      failedBody:
        "Check your connection and try again, or open it in your browser.",
      retry: "Try again",
    },
  },
  UP = { open: !1 };
function FP() {
  const [e, t] = d.useState(UP);
  return (
    zP(),
    d.useEffect(() => {
      var i;
      const n = (i = window.api) == null ? void 0 : i.browserPopup;
      if (!n) return;
      let r = !1,
        o = !1;
      const a = n.onState((l) => {
        ((o = !0), t(l));
      });
      return (
        n
          .getState()
          .then((l) => {
            !r && !o && t(l);
          })
          .catch(() => {}),
        () => {
          ((r = !0), a());
        }
      );
    }, []),
    e
  );
}
function zP() {
  const e = De(),
    t = _((o) => o.currentPlatform),
    n = `${e.key}:${e.pathname}${e.search}:${t}`,
    r = d.useRef(n);
  d.useEffect(() => {
    var o, a;
    r.current !== n &&
      ((r.current = n),
      (a = (o = window.api) == null ? void 0 : o.browserPopup) == null ||
        a.close());
  }, [n]);
}
function BP({ children: e }) {
  const t = FP(),
    n = _((r) => r.uiLanguage);
  return s.jsxs("div", {
    className: "browser-workspace",
    children: [
      s.jsx("div", {
        className: "browser-workspace__content",
        hidden: t.open,
        children: e,
      }),
      t.open && s.jsx(WP, { state: t, copy: $P[n] }),
    ],
  });
}
function WP({ state: e, copy: t }) {
  var c;
  const n = d.useId(),
    r = d.useRef(null),
    o = d.useRef(null);
  (VP(o), qP(r));
  const a = (c = window.api) == null ? void 0 : c.browserPopup,
    i = () => void (a == null ? void 0 : a.reload()),
    l = () => void (a == null ? void 0 : a.openExternal());
  return s.jsx("div", {
    className: "browser-popup",
    children: s.jsxs("div", {
      ref: r,
      className: "browser-popup__panel",
      role: "region",
      "aria-labelledby": n,
      "aria-busy": e.loading,
      children: [
        s.jsx(HP, { state: e, copy: t, titleId: n }),
        s.jsx("div", {
          ref: o,
          className: "browser-popup__slot",
          children:
            e.failed && s.jsx(YP, { copy: t, onRetry: i, onOpenExternal: l }),
        }),
      ],
    }),
  });
}
function HP({ state: e, copy: t, titleId: n }) {
  var a;
  const r = (a = window.api) == null ? void 0 : a.browserPopup,
    o = e.secure ? Fd : Ox;
  return s.jsxs("header", {
    className: "browser-popup__head app-no-drag",
    children: [
      s.jsx(Ao, {
        Icon: Qb,
        label: t.back,
        text: t.backLabel,
        disabled: !e.canGoBack,
        onClick: () => void (r == null ? void 0 : r.back()),
      }),
      s.jsxs("p", {
        className: "browser-popup__site",
        children: [
          s.jsx(o, { "aria-hidden": !0 }),
          s.jsx("span", {
            className: "browser-popup__title",
            id: n,
            children: e.title || e.host || t.fallbackTitle,
          }),
          e.title &&
            e.host &&
            s.jsx("span", {
              className: "browser-popup__host",
              children: e.host,
            }),
        ],
      }),
      s.jsxs("div", {
        className: "browser-popup__actions",
        children: [
          s.jsx(Ao, {
            Icon: gs,
            label: t.reload,
            onClick: () => void (r == null ? void 0 : r.reload()),
          }),
          s.jsx(Ao, {
            Icon: Ai,
            label: t.openExternal,
            onClick: () => void (r == null ? void 0 : r.openExternal()),
          }),
          s.jsx(Ao, {
            Icon: Ct,
            label: t.close,
            text: t.closeLabel,
            onClick: () => void (r == null ? void 0 : r.close()),
          }),
        ],
      }),
      e.loading &&
        !e.failed &&
        s.jsx("span", {
          className: "browser-popup__progress",
          role: "progressbar",
          "aria-label": t.loading,
        }),
    ],
  });
}
function Ao({ Icon: e, label: t, onClick: n, text: r, disabled: o }) {
  return s.jsxs("button", {
    type: "button",
    className: "browser-popup__action",
    "aria-label": t,
    title: t,
    onClick: n,
    disabled: o,
    children: [
      s.jsx(e, { "aria-hidden": !0 }),
      r && s.jsx("span", { children: r }),
    ],
  });
}
function YP({ copy: e, onRetry: t, onOpenExternal: n }) {
  return s.jsxs("div", {
    className: "browser-popup__failure",
    role: "alert",
    children: [
      s.jsx(Sn, { "aria-hidden": !0 }),
      s.jsx("p", {
        className: "browser-popup__failure-title",
        children: e.failedTitle,
      }),
      s.jsx("p", {
        className: "browser-popup__failure-body",
        children: e.failedBody,
      }),
      s.jsxs("div", {
        className: "browser-popup__failure-actions",
        children: [
          s.jsx("button", {
            type: "button",
            className: "browser-popup__button is-primary",
            onClick: t,
            children: e.retry,
          }),
          s.jsx("button", {
            type: "button",
            className: "browser-popup__button",
            onClick: n,
            children: e.openExternal,
          }),
        ],
      }),
    ],
  });
}
function VP(e) {
  d.useLayoutEffect(() => {
    var a;
    const t = e.current,
      n = (a = window.api) == null ? void 0 : a.browserPopup;
    if (!t || !n) return;
    const r = () => {
      const i = t.getBoundingClientRect();
      n.setBounds({ x: i.left, y: i.top, width: i.width, height: i.height });
    };
    r();
    const o =
      typeof ResizeObserver == "function" ? new ResizeObserver(r) : null;
    return (
      o == null || o.observe(t),
      window.addEventListener("resize", r),
      () => {
        (o == null || o.disconnect(), window.removeEventListener("resize", r));
      }
    );
  }, [e]);
}
function qP(e) {
  d.useEffect(() => {
    const t =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null,
      n = e.current;
    return () => {
      const r = document.activeElement;
      t != null &&
        t.isConnected &&
        (r === document.body || (n != null && n.contains(r))) &&
        t.focus();
    };
  }, [e]);
}
const XP = {
    info: "border-line text-p-d",
    success: "border-line text-ok",
    warn: "border-line text-warn",
    error: "border-line text-bad",
  },
  GP = {
    info: s.jsx(Ii, { size: 18, strokeWidth: 1.5 }),
    success: s.jsx(bt, { size: 18, strokeWidth: 1.5 }),
    warn: s.jsx(Sn, { size: 18, strokeWidth: 1.5 }),
    error: s.jsx(Sn, { size: 18, strokeWidth: 1.5 }),
  };
function JP({ toast: e, onDismiss: t }) {
  const [n, r] = d.useState(!1),
    o = F();
  return s.jsxs("div", {
    role: "status",
    className: `pointer-events-auto flex flex-col gap-2 rounded-lg border-[1.5px] bg-raised px-4 py-3 shadow-lg ${XP[e.variant]}`,
    children: [
      s.jsxs("div", {
        className: "flex items-start gap-3",
        children: [
          s.jsx("div", {
            className: "mt-0.5 flex-shrink-0",
            children: GP[e.variant],
          }),
          s.jsxs("div", {
            className: "min-w-0 flex-1 text-sm text-fg2",
            children: [
              e.title &&
                s.jsx("div", {
                  className: "mb-0.5 font-semibold text-fg",
                  children: o(e.title),
                }),
              s.jsx("div", {
                className: "break-words",
                children: o(e.message),
              }),
            ],
          }),
          s.jsxs("div", {
            className: "flex flex-shrink-0 items-center gap-1.5",
            children: [
              e.primaryAction &&
                s.jsx("button", {
                  type: "button",
                  className:
                    "rounded-md border border-current px-2 py-0.5 text-xs font-medium transition-colors hover:bg-raised2",
                  onClick: e.primaryAction.onClick,
                  children: o(e.primaryAction.label),
                }),
              s.jsx("button", {
                type: "button",
                "aria-label": o("关闭", "Close"),
                className: "text-muted transition-colors hover:text-fg2",
                onClick: t,
                children: s.jsx(Ct, { size: 16, strokeWidth: 1.5 }),
              }),
            ],
          }),
        ],
      }),
      e.expandable &&
        s.jsxs("div", {
          children: [
            s.jsxs("button", {
              type: "button",
              className:
                "inline-flex items-center gap-1 text-2xs text-muted transition-colors hover:text-fg2",
              onClick: () => r((a) => !a),
              "aria-expanded": n,
              children: [
                n
                  ? s.jsx(hx, { size: 12, strokeWidth: 1.5 })
                  : s.jsx(ux, { size: 12, strokeWidth: 1.5 }),
                s.jsx("span", { children: o(e.expandable.label) }),
              ],
            }),
            n &&
              s.jsx("pre", {
                className:
                  "mt-2 max-h-[60vh] overflow-auto whitespace-pre-wrap rounded-md border border-transparent bg-raised2 px-3 py-2 font-mono text-2xs leading-snug text-fg2",
                children: e.expandable.body,
              }),
          ],
        }),
    ],
  });
}
function KP() {
  const e = Xe((n) => n.toasts),
    t = Xe((n) => n.dismiss);
  return e.length === 0
    ? null
    : s.jsx("div", {
        className:
          "pointer-events-none fixed bottom-6 right-6 z-50 flex w-[min(420px,calc(100vw-2rem))] flex-col gap-2",
        children: e.map((n) =>
          s.jsx(JP, { toast: n, onDismiss: () => t(n.id) }, n.id),
        ),
      });
}
function hn(e) {
  const t = [],
    n = /\*\*([^*]+)\*\*/g;
  let r = 0,
    o;
  for (; (o = n.exec(e)) !== null;)
    (o.index > r && t.push(e.slice(r, o.index)),
      t.push(
        s.jsx(
          "strong",
          { className: "text-fg", children: o[1] },
          `b${o.index}`,
        ),
      ),
      (r = n.lastIndex));
  return (r < e.length && t.push(e.slice(r)), t);
}
function QP(e) {
  return !!(
    e.startsWith("# ") ||
    e.startsWith("## ") ||
    e.startsWith("### ") ||
    e.startsWith("- ") ||
    e.startsWith("> ") ||
    e.trim() === "---" ||
    /^\d+\.\s/.test(e)
  );
}
function ZP(e) {
  const t = e.split(/\r?\n/),
    n = [];
  let r = 0;
  for (; r < t.length;) {
    const o = t[r] ?? "";
    if (o.trim() === "") {
      r++;
      continue;
    }
    if (o.startsWith("# ")) {
      (n.push({ type: "h1", content: o.slice(2).trim() }), r++);
      continue;
    }
    if (o.startsWith("## ")) {
      (n.push({ type: "h2", content: o.slice(3).trim() }), r++);
      continue;
    }
    if (o.startsWith("### ")) {
      (n.push({ type: "h3", content: o.slice(4).trim() }), r++);
      continue;
    }
    if (o.trim() === "---") {
      (n.push({ type: "hr" }), r++);
      continue;
    }
    if (o.startsWith("> ")) {
      const i = [];
      for (; r < t.length && (t[r] ?? "").startsWith("> ");)
        (i.push((t[r] ?? "").slice(2)), r++);
      n.push({ type: "quote", content: i.join(" ") });
      continue;
    }
    if (o.startsWith("- ")) {
      const i = [];
      for (; r < t.length && (t[r] ?? "").startsWith("- ");)
        (i.push((t[r] ?? "").slice(2)), r++);
      n.push({ type: "ul", items: i });
      continue;
    }
    if (/^\d+\.\s/.test(o)) {
      const i = [];
      for (; r < t.length && /^\d+\.\s/.test(t[r] ?? "");)
        (i.push((t[r] ?? "").replace(/^\d+\.\s+/, "")), r++);
      n.push({ type: "ol", items: i });
      continue;
    }
    const a = [o];
    for (r++; r < t.length && (t[r] ?? "").trim() !== "" && !QP(t[r] ?? "");)
      (a.push(t[r] ?? ""), r++);
    n.push({ type: "p", content: a.join(" ") });
  }
  return n;
}
function eR({ source: e }) {
  const t = d.useMemo(() => ZP(e), [e]);
  return s.jsx("article", {
    className: "space-y-4 text-sm leading-relaxed text-fg2",
    children: t.map((n, r) => {
      switch (n.type) {
        case "h1":
          return s.jsx(
            "h1",
            {
              className: "text-2xl font-bold text-fg",
              children: hn(n.content ?? ""),
            },
            r,
          );
        case "h2":
          return s.jsx(
            "h2",
            {
              className: "mt-6 text-lg font-bold text-fg",
              children: hn(n.content ?? ""),
            },
            r,
          );
        case "h3":
          return s.jsx(
            "h3",
            {
              className: "mt-4 text-base font-bold text-fg",
              children: hn(n.content ?? ""),
            },
            r,
          );
        case "hr":
          return s.jsx("hr", { className: "border-line" }, r);
        case "quote":
          return s.jsx(
            "blockquote",
            {
              className:
                "border-l-2 border-pink-d bg-card2 px-4 py-2 text-muted",
              children: hn(n.content ?? ""),
            },
            r,
          );
        case "ul":
          return s.jsx(
            "ul",
            {
              className: "list-disc space-y-1 pl-6",
              children: (n.items ?? []).map((o, a) =>
                s.jsx("li", { children: hn(o) }, a),
              ),
            },
            r,
          );
        case "ol":
          return s.jsx(
            "ol",
            {
              className: "list-decimal space-y-1 pl-6",
              children: (n.items ?? []).map((o, a) =>
                s.jsx("li", { children: hn(o) }, a),
              ),
            },
            r,
          );
        case "p":
        default:
          return s.jsx("p", { children: hn(n.content ?? "") }, r);
      }
    }),
  });
}
let ls = null,
  Sl = !0;
const Ti = new Set();
function tR() {
  for (const e of Ti) e();
}
async function _l() {
  try {
    ls = await window.api.consent.getSnapshot();
  } catch {
    ls = {
      needsInitial: !0,
      needsMajorUpdate: !1,
      current: null,
      currentVersions: {
        eula: "unknown",
        privacy: "unknown",
        disclaimer: "unknown",
        effectiveAt: "unknown",
      },
    };
  }
  ((Sl = !1), tR());
}
let Vu = !1;
function nR() {
  Vu || ((Vu = !0), _l());
}
function rR(e) {
  return (Ti.add(e), () => Ti.delete(e));
}
function oR() {
  return { loading: Sl, snapshot: ls };
}
function sR() {
  const e = d.useRef({ loading: Sl, snapshot: ls });
  return (
    d.useSyncExternalStore(
      rR,
      () => {
        const t = oR();
        return (
          (e.current.loading !== t.loading ||
            e.current.snapshot !== t.snapshot) &&
            (e.current = t),
          e.current
        );
      },
      () => e.current,
    ),
    d.useEffect(() => {
      nR();
    }, []),
    { loading: e.current.loading, snapshot: e.current.snapshot, refresh: _l }
  );
}
async function aR() {
  const e = await window.api.consent.recordInitial("accepted");
  if (!e.ok) throw new Error(e.error ?? "consent_record_failed");
  await _l();
}
async function iR() {
  const e = await window.api.consent.recordInitial("rejected");
  if (!e.ok) throw new Error(e.error ?? "consent_record_failed");
}
const lR = `# 视频下载工具使用说明与隐私说明

**本地工具版**

## 使用说明

视频下载工具是在您的设备上运行的任务管理与文件保存工具，不是任何内容平台的官方客户端。抖音、TikTok、YouTube 等能力由您启用的第三方组件提供；其他平台能力按各自页面说明运行。

请仅处理本人创作、已获授权、平台明确允许或适用法律允许保存的内容。账号权限、内容保护、网络环境、第三方平台规则和适用法律仍然适用。不要规避访问控制、隐私设置或技术保护，也不要分享完整 Cookie、登录凭据或其他秘密。

## 本地数据

下载文件、任务记录、设置、缓存和界面状态保存在本机用户数据目录或您指定的位置。平台 Cookie 和登录会话属于敏感信息，请妥善保管；清除登录状态或删除应用数据前，请确认不再需要相关任务记录。

访问第三方平台时，相应平台会按照自身规则处理必要请求。工具不会把完整 Cookie、媒体文件或原始任务链接作为产品分析数据上传。法律同意记录按首次使用页面的提示处理。

## 第三方组件

第三方插件、运行库和其他开源组件由其各自许可证约束。平台名称和商标归相应权利人所有，本工具与这些平台不存在隶属或官方背书关系。

## 安全与您的选择

本地后台服务仅监听 \`127.0.0.1\`；除健康检查外，本地 API 使用每次启动生成的随机访问凭据。您可以在本机删除配置、历史、缓存、插件、导出文件和应用数据，也可以卸载本工具。删除数据可能影响设置、任务恢复和登录状态。

继续使用即表示您理解上述使用边界，并会对输入来源、保存行为和后续用途负责。
`;
function cR({ children: e }) {
  const { loading: t, snapshot: n } = sR();
  return t
    ? s.jsx("div", {
        className: "flex h-full w-full items-center justify-center bg-bg",
        children: s.jsx("div", {
          className: "text-muted",
          children: "正在加载…",
        }),
      })
    : (n == null ? void 0 : n.needsInitial) ||
        (n == null ? void 0 : n.needsMajorUpdate)
      ? s.jsx(uR, {
          kind: n != null && n.needsMajorUpdate ? "major_update" : "initial",
        })
      : s.jsx(s.Fragment, { children: e });
}
function uR({ kind: e }) {
  const [t, n] = d.useState(!1),
    [r, o] = d.useState(null),
    [a, i] = d.useState(null);
  async function l(c) {
    (o(c), i(null));
    try {
      c === "accept" ? await aR() : await iR();
    } catch (u) {
      i(u instanceof Error ? u.message : String(u));
    } finally {
      o(null);
    }
  }
  return s.jsxs("div", {
    className: "fixed inset-0 z-50 flex flex-col bg-bg",
    children: [
      s.jsxs("header", {
        className: "border-b border-line px-8 py-5",
        children: [
          s.jsx("div", {
            className: "text-lg font-semibold text-fg",
            children:
              e === "major_update" ? "用户协议已更新" : "使用前请阅读用户协议",
          }),
          s.jsx("div", {
            className: "mt-1 text-xs text-muted",
            children:
              "Renderer 本体不包含平台下载逻辑；Douyin、TikTok、YouTube 使用第三方插件，Telegram 使用本机 TDLib，X 使用本机 X 能力。",
          }),
        ],
      }),
      s.jsx("div", {
        className: "flex-1 overflow-auto px-8 py-6",
        "data-testid": "eula-scroll",
        children: s.jsxs("div", {
          className: "mx-auto max-w-3xl",
          children: [
            s.jsx(eR, { source: lR }),
            s.jsx("div", {
              "data-testid": "legal-doc-end",
              className: "mt-6 text-xs text-muted",
              children: "— 文末 —",
            }),
          ],
        }),
      }),
      s.jsx("footer", {
        className: "border-t border-line px-8 py-4",
        children: s.jsxs("div", {
          className: "mx-auto flex max-w-3xl flex-col gap-3",
          children: [
            s.jsx(dR, {}),
            s.jsxs("label", {
              className: "flex items-start gap-3 text-sm text-fg2",
              children: [
                s.jsx("input", {
                  type: "checkbox",
                  checked: t,
                  onChange: (c) => n(c.target.checked),
                  className: "mt-0.5 h-4 w-4 shrink-0 accent-p-d",
                  "data-testid": "eula-agree-checkbox",
                }),
                s.jsxs("span", {
                  children: [
                    "我已完整阅读并同意 ",
                    s.jsx("strong", {
                      className: "text-fg",
                      children: "《用户协议与隐私政策》",
                    }),
                    " ",
                    "的全部条款及上述使用承诺。我理解 Douyin、TikTok、YouTube 由我启用的第三方插件提供，Telegram 使用本机 TDLib，X 使用本机 X 能力，并由我自行确认输入来源、账号权限、内容保护、保存行为和后续用途。",
                  ],
                }),
              ],
            }),
            a &&
              s.jsx("div", {
                className: "text-xs text-bad",
                role: "alert",
                children: a,
              }),
            s.jsxs("div", {
              className: "flex items-center justify-end gap-3",
              children: [
                s.jsx(ke, {
                  variant: "ghost",
                  size: "sm",
                  disabled: r !== null,
                  onClick: () => l("reject"),
                  children: "不同意并退出",
                }),
                s.jsx(ke, {
                  variant: "primary",
                  size: "sm",
                  disabled: !t || r !== null,
                  onClick: () => l("accept"),
                  children: r === "accept" ? "记录中…" : "同意并继续",
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function dR() {
  return s.jsxs("section", {
    className: "rounded-lg border border-line2 bg-card px-4 py-3",
    "aria-labelledby": "eula-commitments",
    children: [
      s.jsx("h2", {
        id: "eula-commitments",
        className: "mb-2 text-xs font-semibold text-pink-d",
        children: "使用承诺",
      }),
      s.jsxs("ul", {
        className: "list-disc space-y-2 pl-4 text-sm text-fg2",
        children: [
          s.jsxs("li", {
            children: [
              "我承诺",
              s.jsx("strong", {
                className: "text-fg",
                children: "仅出于个人非商业用途",
              }),
              "使用本软件、已启用第三方插件和设备内 TDLib，不用于舆情监测、账号情报、商业数据分析或任何竞争性用途。",
            ],
          }),
          s.jsxs("li", {
            children: [
              "我承诺",
              s.jsx("strong", {
                className: "text-fg",
                children:
                  "只提交本人创作、已获授权、平台明确允许或适用法律允许的内容入口",
              }),
              "，不将本地保存内容上传/搬运至任何平台。",
            ],
          }),
          s.jsxs("li", {
            children: [
              "我承诺",
              s.jsx("strong", {
                className: "text-fg",
                children:
                  "不将通过本软件、第三方插件或 TDLib 处理的内容用于训练 AI 模型、构建数据集或任何机器学习用途",
              }),
              "，亦不会转交或公开分享本机凭证、完整 Cookie 或其他敏感信息。",
            ],
          }),
        ],
      }),
    ],
  });
}
const Km = 300,
  qu = "激活码无效。",
  fR = {
    license_revoked: "此激活码已被停用，请联系客服。",
    license_expired:
      "激活码已过期。在激活过这枚码的设备上点「续费」即可恢复，也可以购买新的激活码。",
    invalid_license: qu,
    invalid_format: qu,
    bad_signature: "服务端响应校验失败，请联系客服。",
    upgrade_required: en["zh-CN"].upgrade_required.body,
  };
function hR(e) {
  switch (e.code) {
    case "device_limit_reached":
      return e.devices
        ? "设备数已达上限。如需释放其它设备，请通过下方联系方式联系我们。"
        : e.message;
    case "rate_limited":
      return `尝试过于频繁，请 ${e.retryAfterSec ?? Km} 秒后重试。`;
    case "network_error":
      return e.message || "网络错误，请检查网络后重试。";
    default:
      return fR[e.code] ?? e.message;
  }
}
const Xu = "Invalid activation code.",
  mR = {
    license_revoked:
      "This activation code has been disabled. Please contact support.",
    license_expired:
      'This activation code has expired. Click "Renew" on a device where it was activated to restore it, or buy a new activation code.',
    invalid_license: Xu,
    invalid_format: Xu,
    bad_signature:
      "Could not verify the server response. Please contact support.",
    upgrade_required: en["en-US"].upgrade_required.body,
    network_error:
      "Could not reach the activation server. Please try again later.",
    server_error:
      "The activation server returned an unexpected response. Update to the latest version or try again later.",
    device_revoked:
      "This device has been removed from this activation code. Please contact support.",
    fingerprint_collision:
      "This device is already bound to another activation code. Please contact support to resolve or transfer it.",
    stale_token:
      "The activation server returned an outdated credential. Please try again later.",
  };
function pR(e) {
  switch (e.code) {
    case "device_limit_reached":
      return e.devices
        ? "Device limit reached. To free up a device, contact us using the details below."
        : "Device limit reached.";
    case "rate_limited":
      return `Too many attempts. Try again in ${e.retryAfterSec ?? Km} seconds.`;
    default:
      return mR[e.code];
  }
}
function gR(e, t) {
  return t === "en-US" ? pR(e) : hR(e);
}
const yR = {
    title: "激活 视频下载工具",
    description: "输入激活码，解锁批量队列等高级功能。",
    close: "关闭激活窗口",
    revoked: "此激活码已被停用。请联系客服重新获取。",
    deviceRevoked: "当前设备已被移除。请重新启用。",
    tampered: "校验失败。请重新输入激活码。",
    expired: "激活码已过期；续费后自动恢复，不用重新输入激活码。",
    codeLabel: "激活码",
    boundDevices: "当前已绑定设备：",
    activate: "激活",
    activating: "激活中…",
    noCode: "还没有激活码？",
    afterPayment:
      "付款后自动激活；在网页购买的，把页面显示的激活码粘贴到上方。",
  },
  bR = {
    "zh-CN": yR,
    "en-US": {
      title: "Activate Video Download Tool",
      description:
        "Enter your activation code to unlock batch queues and other advanced features.",
      close: "Close activation dialog",
      revoked:
        "This activation code has been disabled. Contact support to get a new one.",
      deviceRevoked: "This device has been removed. Please activate it again.",
      tampered: "Verification failed. Enter your activation code again.",
      expired:
        "Your activation code has expired. Access returns automatically after renewal; no need to re-enter the code.",
      codeLabel: "Activation code",
      boundDevices: "Devices bound to this code:",
      activate: "Activate",
      activating: "Activating…",
      noCode: "Don't have an activation code?",
      afterPayment:
        "In-app purchases activate automatically. If you bought on the website, paste the code shown there into the field above.",
    },
  };
function xR(e) {
  const t = e.replace(/-/g, "").toUpperCase();
  return !(!t.startsWith("DYDL") || t.length !== 20 || !/^[A-Z0-9]+$/.test(t));
}
function vR() {
  const e = ne((I) => I.status),
    t = ne((I) => I.activate),
    n = ne((I) => I.loading),
    r = ne((I) => I.activationModalOpen),
    o = ne((I) => I.closeActivation),
    a = _((I) => I.uiLanguage),
    i = bR[a],
    [l, c] = d.useState(""),
    [u, f] = d.useState(null),
    [h, m] = d.useState(null),
    [g, b] = d.useState(!1),
    [p, y] = d.useState(!1),
    x = d.useRef(null),
    w = d.useRef(null),
    k = d.useRef(null),
    v = d.useRef(!1),
    T = d.useId(),
    C = d.useId(),
    j = d.useId(),
    M = d.useId(),
    Y = d.useMemo(() => xR(l), [l]),
    $ = Ns(e),
    V =
      r &&
      ((e == null ? void 0 : e.kind) !== "active" || $ === "rebind_required");
  if (
    (d.useEffect(() => {
      if (!V) {
        v.current = !1;
        return;
      }
      v.current ||
        ((v.current = !0),
        $t("activation_prompted", {
          edition:
            (e == null ? void 0 : e.kind) === "unactivated"
              ? "standard"
              : "beta",
          entryPoint: "activation_modal",
        }));
    }, [e == null ? void 0 : e.kind, V]),
    d.useEffect(() => {
      var O;
      if (!V) return;
      k.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const I = document.body.style.overflow;
      ((document.body.style.overflow = "hidden"),
        (O = w.current) == null || O.focus());
      function oe(U) {
        if (U.key === "Escape") {
          (U.preventDefault(), o());
          return;
        }
        if (U.key !== "Tab" || !x.current) return;
        const ae = Array.from(
          x.current.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((ge) => !ge.hasAttribute("hidden"));
        if (ae.length === 0) return;
        const q = ae[0],
          _e = ae[ae.length - 1];
        U.shiftKey && document.activeElement === q
          ? (U.preventDefault(), _e.focus())
          : !U.shiftKey &&
            document.activeElement === _e &&
            (U.preventDefault(), q.focus());
      }
      return (
        document.addEventListener("keydown", oe),
        () => {
          var U;
          (document.removeEventListener("keydown", oe),
            (document.body.style.overflow = I),
            (U = k.current) != null && U.isConnected && k.current.focus());
        }
      );
    }, [o, V]),
    !V)
  )
    return null;
  async function P() {
    (f(null), m(null), b(!1), y(!1));
    const I = await t(l);
    I.ok ||
      (b(I.code === "upgrade_required"),
      I.code === "device_limit_reached" && I.devices && m(I.devices),
      y(I.networkSuspected === !0),
      f(gR(I, a)));
  }
  const z = (e == null ? void 0 : e.kind) === "blocked" ? e.reason : null,
    J = z === "expired" ? "renewal" : "initial",
    te =
      !g &&
      ((e == null ? void 0 : e.kind) === "unactivated" || z === "expired");
  return s.jsx("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center bg-scrim p-4 backdrop-blur-sm",
    children: s.jsxs("div", {
      ref: x,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": T,
      "aria-describedby": C,
      "aria-busy": n,
      className:
        "max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[440px] overflow-y-auto rounded-2xl border border-line bg-raised p-6 shadow-2xl",
      children: [
        s.jsxs("div", {
          className: "mb-4 flex items-start justify-between gap-4",
          children: [
            s.jsxs("div", {
              className: "flex items-center gap-3",
              children: [
                s.jsx(kl, { variant: "mark", size: 36, title: "" }),
                s.jsxs("div", {
                  children: [
                    s.jsx("h2", {
                      id: T,
                      className: "text-xl font-bold text-fg",
                      children: i.title,
                    }),
                    s.jsx("p", {
                      id: C,
                      className: "mt-1 text-xs leading-relaxed text-fg2",
                      children: i.description,
                    }),
                  ],
                }),
              ],
            }),
            s.jsx("button", {
              type: "button",
              "aria-label": i.close,
              className:
                "rounded-lg p-2 text-muted hover:bg-card2 hover:text-fg",
              onClick: o,
              children: s.jsx(Ct, { size: 18, strokeWidth: 1.5 }),
            }),
          ],
        }),
        z === "revoked" &&
          s.jsx("div", {
            className: "mb-4 rounded bg-bad-bg p-3 text-sm text-bad",
            children: i.revoked,
          }),
        z === "device_revoked" &&
          s.jsx("div", {
            className: "mb-4 rounded bg-bad-bg p-3 text-sm text-bad",
            children: i.deviceRevoked,
          }),
        z === "tampered" &&
          s.jsx("div", {
            className: "mb-4 rounded bg-bad-bg p-3 text-sm text-bad",
            children: i.tampered,
          }),
        z === "expired" &&
          s.jsx("div", {
            className: "mb-4 rounded bg-warn-bg p-3 text-sm text-warn",
            children: i.expired,
          }),
        $ && s.jsx(HS, { verdict: $, language: a }),
        s.jsx("label", {
          htmlFor: j,
          className: "mb-2 block text-sm text-fg2",
          children: i.codeLabel,
        }),
        s.jsx("input", {
          ref: w,
          id: j,
          value: l,
          onChange: (I) => c(I.target.value),
          placeholder: "DYDL-XXXX-XXXX-XXXX-XXXX",
          "aria-invalid": !!u,
          "aria-describedby": u ? `${C} ${M}` : C,
          className: "ui-input w-full font-mono",
        }),
        u &&
          s.jsxs("div", {
            id: M,
            role: "alert",
            "aria-live": "assertive",
            className: "mt-3 text-sm text-bad",
            children: [
              u,
              p &&
                s.jsx("p", {
                  className: "mt-1 text-xs text-muted",
                  children: kn[a],
                }),
            ],
          }),
        g &&
          $ !== "upgrade_required" &&
          s.jsx("div", {
            className: "mt-3",
            children: s.jsx(ll, { language: a }),
          }),
        h &&
          h.length > 0 &&
          s.jsxs("div", {
            className: "mt-4 rounded bg-raised2 p-3",
            children: [
              s.jsx("div", {
                className: "mb-2 text-sm text-fg2",
                children: i.boundDevices,
              }),
              s.jsx("ul", {
                className: "space-y-2",
                children: h.map((I) =>
                  s.jsxs(
                    "li",
                    {
                      className: "text-sm text-fg",
                      children: [I.hostname ?? "(unnamed)", " · ", I.os],
                    },
                    I.deviceId,
                  ),
                ),
              }),
            ],
          }),
        s.jsx("button", {
          type: "button",
          disabled: !Y || n,
          onClick: P,
          className:
            "ui-button ui-button-primary ui-button-lg mt-3 w-full disabled:cursor-not-allowed",
          children: n ? i.activating : i.activate,
        }),
        te &&
          s.jsxs("div", {
            className: "mt-5 space-y-3 border-t border-line pt-4",
            children: [
              s.jsx("p", { className: "text-sm text-fg2", children: i.noCode }),
              s.jsx(al, { target: J, secondary: Y }),
              s.jsx("p", {
                className: "text-center text-xs leading-relaxed text-muted",
                children: i.afterPayment,
              }),
            ],
          }),
        s.jsx("div", {
          className: "mt-5 flex justify-center",
          children: s.jsx(Nh, {}),
        }),
      ],
    }),
  });
}
var wR = Object.defineProperty,
  $e = (e, t) => wR(e, "name", { value: t, configurable: !0 }),
  Tl = "Dialog",
  [Qm, LA] = bs(Tl),
  [kR, ht] = Qm(Tl),
  SR = $e((e) => {
    const {
        __scopeDialog: t,
        children: n,
        open: r,
        defaultOpen: o,
        onOpenChange: a,
        modal: i = !0,
      } = e,
      l = d.useRef(null),
      c = d.useRef(null),
      { nodes: u, registry: f } = zi(),
      [h, m] = Gi({ prop: r, defaultProp: o ?? !1, onChange: a, caller: Tl }),
      [g, b] = d.useState(0),
      [p, y] = d.useState(0);
    return s.jsx(kR, {
      scope: t,
      triggerRef: l,
      contentRef: c,
      contentId: xn(),
      titleId: xn(),
      descriptionId: xn(),
      titlePresent: g > 0,
      descriptionPresent: p > 0,
      setTitleCount: b,
      setDescriptionCount: y,
      open: h,
      onOpenChange: m,
      onOpenToggle: d.useCallback(() => m((x) => !x), [m]),
      modal: i,
      branchNodes: u,
      branchRegistry: f,
      children: n,
    });
  }, "Dialog"),
  Zm = "DialogPortal",
  [_R, ep] = Qm(Zm, { forceMount: void 0 }),
  TR = $e((e) => {
    const { __scopeDialog: t, forceMount: n, children: r, container: o } = e,
      a = ht(Zm, t);
    return s.jsx(_R, {
      scope: t,
      forceMount: n,
      children: d.Children.map(r, (i) =>
        s.jsx(ro, {
          present: n || a.open,
          children: s.jsx(zf, { asChild: !0, container: o, children: i }),
        }),
      ),
    });
  }, "DialogPortal"),
  Ci = "DialogOverlay",
  CR = d.forwardRef(
    $e(function (t, n) {
      const r = ep(Ci, t.__scopeDialog),
        { forceMount: o = r.forceMount, ...a } = t,
        i = ht(Ci, t.__scopeDialog);
      return i.modal
        ? s.jsx(ro, {
            present: o || i.open,
            children: s.jsx(ER, { ...a, ref: n }),
          })
        : null;
    }, "DialogOverlay"),
  ),
  jR = xs("DialogOverlay.RemoveScroll"),
  ER = d.forwardRef(
    $e(function (t, n) {
      const { __scopeDialog: r, ...o } = t,
        a = ht(Ci, r),
        i = df(),
        l = Qe(n, i);
      return s.jsx(Ji, {
        as: jR,
        allowPinchZoom: !0,
        shards: d.useMemo(
          () => [a.contentRef, ...a.branchNodes.map((c) => ({ current: c }))],
          [a.contentRef, a.branchNodes],
        ),
        children: s.jsx(Ze.div, {
          "data-state": Cl(a.open),
          ...o,
          ref: l,
          style: { pointerEvents: "auto", ...o.style },
        }),
      });
    }, "DialogOverlayImpl"),
  ),
  Qr = "DialogContent",
  NR = d.forwardRef(
    $e(function (t, n) {
      const r = ep(Qr, t.__scopeDialog),
        { forceMount: o = r.forceMount, ...a } = t,
        i = ht(Qr, t.__scopeDialog);
      return s.jsx(ro, {
        present: o || i.open,
        children: i.modal
          ? s.jsx(PR, { ...a, ref: n })
          : s.jsx(RR, { ...a, ref: n }),
      });
    }, "DialogContent"),
  ),
  PR = d.forwardRef(
    $e(function (t, n) {
      const r = ht(Qr, t.__scopeDialog),
        o = d.useRef(null),
        a = Qe(n, r.contentRef, o);
      return (
        d.useEffect(() => {
          const i = o.current;
          if (i) return Jf(i);
        }, []),
        s.jsx(tp, {
          ...t,
          ref: a,
          trapFocus: r.open,
          disableOutsidePointerEvents: r.open,
          onCloseAutoFocus: Ie(t.onCloseAutoFocus, (i) => {
            var l;
            (i.preventDefault(),
              (l = r.triggerRef.current) == null || l.focus());
          }),
          onPointerDownOutside: Ie(t.onPointerDownOutside, (i) => {
            const l = i.detail.originalEvent,
              c = l.button === 0 && l.ctrlKey === !0;
            (l.button === 2 || c) && i.preventDefault();
          }),
          onFocusOutside: Ie(t.onFocusOutside, (i) => i.preventDefault()),
        })
      );
    }, "DialogContentModal"),
  ),
  RR = d.forwardRef(
    $e(function (t, n) {
      const r = ht(Qr, t.__scopeDialog),
        o = d.useRef(!1),
        a = d.useRef(!1);
      return s.jsx(tp, {
        ...t,
        ref: n,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (i) => {
          var l, c;
          ((l = t.onCloseAutoFocus) == null || l.call(t, i),
            i.defaultPrevented ||
              (o.current || (c = r.triggerRef.current) == null || c.focus(),
              i.preventDefault()),
            (o.current = !1),
            (a.current = !1));
        },
        onInteractOutside: (i) => {
          var u, f;
          ((u = t.onInteractOutside) == null || u.call(t, i),
            i.defaultPrevented ||
              ((o.current = !0),
              i.detail.originalEvent.type === "pointerdown" &&
                (a.current = !0)));
          const l = i.target;
          (((f = r.triggerRef.current) == null ? void 0 : f.contains(l)) &&
            i.preventDefault(),
            i.detail.originalEvent.type === "focusin" &&
              a.current &&
              i.preventDefault());
        },
      });
    }, "DialogContentNonModal"),
  ),
  tp = d.forwardRef(
    $e(function (t, n) {
      const {
          __scopeDialog: r,
          trapFocus: o,
          onOpenAutoFocus: a,
          onCloseAutoFocus: i,
          "aria-describedby": l,
          children: c,
          ...u
        } = t,
        f = ht(Qr, r);
      return (
        vs(),
        s.jsx(Fi, {
          registry: f.branchRegistry,
          children: s.jsx(mf, {
            asChild: !0,
            loop: !0,
            trapped: o,
            branches: f.branchNodes,
            onMountAutoFocus: a,
            onUnmountAutoFocus: i,
            children: s.jsx(uf, {
              role: "dialog",
              id: f.contentId,
              "aria-labelledby": f.titlePresent ? f.titleId : void 0,
              "aria-describedby": f.descriptionPresent
                ? np(l, f.descriptionId)
                : l,
              "data-state": Cl(f.open),
              ...u,
              ref: n,
              deferPointerDownOutside: !0,
              onDismiss: () => f.onOpenChange(!1),
              children: c,
            }),
          }),
        })
      );
    }, "DialogContentImpl"),
  ),
  AR = d.forwardRef(
    $e(function (t, n) {
      const { __scopeDialog: r, ...o } = t,
        a = ht("DialogTitle", r),
        { setTitleCount: i } = a;
      return (
        Le(() => (i((l) => l + 1), () => i((l) => l - 1)), [i]),
        s.jsx(Ze.h2, { id: a.titleId, ...o, ref: n })
      );
    }, "DialogTitle"),
  ),
  LR = d.forwardRef(
    $e(function (t, n) {
      const { __scopeDialog: r, ...o } = t,
        a = ht("DialogDescription", r),
        { setDescriptionCount: i } = a;
      return (
        Le(() => (i((l) => l + 1), () => i((l) => l - 1)), [i]),
        s.jsx(Ze.p, { id: a.descriptionId, ...o, ref: n })
      );
    }, "DialogDescription"),
  ),
  IR = "DialogClose",
  DR = d.forwardRef(
    $e(function (t, n) {
      const { __scopeDialog: r, ...o } = t,
        a = ht(IR, r);
      return s.jsx(Ze.button, {
        type: "button",
        ...o,
        ref: n,
        onClick: Ie(t.onClick, () => a.onOpenChange(!1)),
      });
    }, "DialogClose"),
  );
function np(...e) {
  const t = new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/)) r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
$e(np, "concatAriaDescribedby");
function Cl(e) {
  return e ? "open" : "closed";
}
$e(Cl, "getState");
function MR({
  open: e,
  onOpenChange: t,
  title: n,
  description: r,
  children: o,
  wide: a = !1,
  onCloseAutoFocus: i,
}) {
  const l = d.useId(),
    c = F();
  return s.jsx(SR, {
    open: e,
    onOpenChange: t,
    children: s.jsxs(TR, {
      children: [
        s.jsx(CR, { className: "ui-modal-overlay" }),
        s.jsxs(NR, {
          "aria-modal": "true",
          className: `ui-modal ${a ? "ui-modal-wide" : ""}`,
          "aria-describedby": r ? l : void 0,
          onCloseAutoFocus: i,
          children: [
            s.jsxs("div", {
              className: "flex items-center justify-between gap-4",
              children: [
                s.jsx(AR, { className: "text-lg font-bold", children: n }),
                s.jsx(DR, {
                  className: "ui-icon-button",
                  "aria-label": c("关闭 / Close", "Close"),
                  children: s.jsx(Ct, { size: 18 }),
                }),
              ],
            }),
            r &&
              s.jsx(LR, {
                id: l,
                className: "mt-2 text-sm text-muted",
                children: r,
              }),
            s.jsx("div", { className: "mt-4", children: o }),
          ],
        }),
      ],
    }),
  });
}
const rp = 24 * 60 * 60 * 1e3;
function IA({ now: e, currentExpiry: t, validityDays: n }) {
  return n === null ? null : Math.max(e, t ?? e) + n * rp;
}
function OR(e, t) {
  return Math.max(0, Math.ceil((t - e) / rp));
}
function DA(e, t) {
  return new Date(e).toLocaleDateString(t);
}
const $R = 7,
  UR = 3,
  op = "douzy.license.expiryNotice.shownFor.v1";
function FR(e, t) {
  if (
    (e == null ? void 0 : e.kind) !== "active" ||
    typeof e.entitlementExpiresAt != "number"
  )
    return null;
  const n = e.entitlementExpiresAt,
    r = OR(t, n);
  return r > 0 && r <= $R ? { days: r, expiresAt: n } : null;
}
function zR() {
  try {
    return localStorage.getItem(op);
  } catch {
    return null;
  }
}
function BR(e) {
  return !e || e.days > UR ? !1 : zR() !== String(e.expiresAt);
}
function WR(e) {
  try {
    localStorage.setItem(op, String(e));
  } catch {}
}
const HR = 60 * 60 * 1e3;
function YR({ days: e }) {
  const t = Es[_.getState().uiLanguage],
    r = Xe.getState().push({
      variant: "warn",
      title: t.reminder.notice(e),
      message: t.reminder.noticeBody,
      timeout: 0,
      primaryAction: {
        label: t.entry.renew,
        onClick: () => {
          (Xe.getState().dismiss(r), me.getState().openEntry("extend"));
        },
      },
    });
}
function VR() {
  const e = ne((f) => f.status),
    t = me((f) => {
      var h;
      return ((h = f.catalog) == null ? void 0 : h.appRenewal) === !0;
    }),
    n = me((f) => f.setExpiring),
    [r, o] = d.useState(() => Date.now()),
    [a, i] = d.useState(null);
  d.useEffect(() => {
    const f = window.setInterval(() => o(Date.now()), HR);
    return () => window.clearInterval(f);
  }, []);
  const l = FR(e, r),
    c = (l == null ? void 0 : l.expiresAt) ?? null;
  d.useEffect(() => {
    var h;
    if (c === null || !((h = window.api) != null && h.purchase)) return;
    let f = !1;
    return (
      Promise.all([jh(), me.getState().loadCatalog()]).then(() => {
        f || i(c);
      }),
      () => {
        f = !0;
      }
    );
  }, [c, r]);
  const u = l && t && a === l.expiresAt ? l.days : null;
  d.useEffect(() => {
    const f = u === null || c === null ? null : { days: u, expiresAt: c };
    (n(f), !(!BR(f) || !f) && (WR(f.expiresAt), YR(f)));
  }, [u, c, n]);
}
const JR = Me()(
  eo(
    (e) => ({
      reduceMotion: !1,
      archiveView: "list",
      contentView: "grid",
      setReduceMotion: (t) => e({ reduceMotion: t }),
      setArchiveView: (t) => e({ archiveView: t }),
      setContentView: (t) => e({ contentView: t }),
    }),
    {
      name: "douzy.ui.preferences.v1",
      storage: sr(() => localStorage),
      partialize: ({ reduceMotion: e, archiveView: t, contentView: n }) => ({
        reduceMotion: e,
        archiveView: t,
        contentView: n,
      }),
    },
  ),
);
function KR() {
  const e = _((t) => t.uiTheme);
  d.useEffect(() => {
    if ((Bl(Oa(e), e), e !== "system")) return;
    const t = Dp();
    if (!t) return;
    const n = () => {
      Bl(Oa("system"), "system");
    };
    return (
      t.addEventListener("change", n),
      () => t.removeEventListener("change", n)
    );
  }, [e]);
}
const QR = "/plugins";
function ZR() {
  const e = Je(),
    t = De(),
    n = _((l) => l.currentPlatform),
    r = JR((l) => l.reduceMotion);
  (d.useEffect(() => {
    ((document.documentElement.dataset.platform = n),
      (document.documentElement.dataset.reduceMotion = String(r)));
  }, [n, r]),
    sN());
  const o = d.useRef(null),
    [a, i] = rN();
  return (
    KR(),
    eN(e),
    nN(e),
    oN(e),
    tN(o, t.pathname, n),
    s.jsx(cR, {
      children: s.jsxs("div", {
        className: "app-shell flex h-full w-full flex-col bg-bg",
        children: [
          s.jsx("div", {
            className: "app-drag fixed left-0 right-0 top-0 h-7 z-10",
            "aria-hidden": !0,
          }),
          s.jsxs("div", {
            className: "flex h-full w-full",
            children: [
              s.jsx(jP, {}),
              s.jsxs(BP, {
                children: [
                  s.jsx("main", {
                    ref: o,
                    "data-testid": "app-scroll-container",
                    className: "app-main flex-1 overflow-auto",
                    children: s.jsxs("div", {
                      className: "app-page",
                      children: [s.jsx(NN, {}), s.jsx(_N, {}), s.jsx(zE, {})],
                    }),
                  }),
                  s.jsx(OP, {}),
                  a && t.pathname !== QR && s.jsx(yN, { onComplete: i }),
                ],
              }),
            ],
          }),
          s.jsx(KP, {}),
        ],
      }),
    })
  );
}
Mp();
window.__APP_STORE__ = _;
Op.createRoot(document.getElementById("root")).render(
  s.jsx(ji.StrictMode, { children: s.jsx(Og, { children: s.jsx(ZR, {}) }) }),
);
export {
  Io as $,
  Ut as A,
  Wm as B,
  gx as C,
  ir as D,
  cb as E,
  at as F,
  ZC as G,
  Hm as H,
  Ii as I,
  Tx as J,
  to as K,
  Sr as L,
  Bn as M,
  ke as N,
  $d as O,
  hv as P,
  Ux as Q,
  wv as R,
  Uu as S,
  KS as T,
  Ka as U,
  rx as V,
  qd as W,
  Ct as X,
  HN as Y,
  A as Z,
  Xe as _,
  F as a,
  Mv as a$,
  NA as a0,
  Ke as a1,
  VN as a2,
  fl as a3,
  ON as a4,
  Ex as a5,
  Ix as a6,
  JR as a7,
  no as a8,
  YC as a9,
  rA as aA,
  ts as aB,
  ZN as aC,
  Ja as aD,
  Ud as aE,
  PA as aF,
  bh as aG,
  kl as aH,
  $t as aI,
  R_ as aJ,
  fS as aK,
  rS as aL,
  nA as aM,
  gv as aN,
  bv as aO,
  qm as aP,
  Kn as aQ,
  ct as aR,
  Jt as aS,
  gl as aT,
  _v as aU,
  mA as aV,
  Ox as aW,
  Kt as aX,
  Pv as aY,
  ze as aZ,
  we as a_,
  uj as aa,
  PT as ab,
  vA as ac,
  _A as ad,
  um as ae,
  vi as af,
  YT as ag,
  CA as ah,
  wA as ai,
  SA as aj,
  kA as ak,
  xA as al,
  TA as am,
  gA as an,
  jv as ao,
  bA as ap,
  yA as aq,
  Me as ar,
  Xd as as,
  Bg as at,
  jA as au,
  De as av,
  ET as aw,
  ym as ax,
  id as ay,
  RA as az,
  a_ as b,
  gf as b$,
  Hd as b0,
  RP as b1,
  Sn as b2,
  Td as b3,
  Hv as b4,
  sA as b5,
  bx as b6,
  Od as b7,
  db as b8,
  fb as b9,
  sv as bA,
  Es as bB,
  rc as bC,
  ll as bD,
  MR as bE,
  ZS as bF,
  tx as bG,
  Ge as bH,
  EP as bI,
  zr as bJ,
  AA as bK,
  Po as bL,
  Qe as bM,
  bs as bN,
  xs as bO,
  Le as bP,
  xn as bQ,
  Ze as bR,
  Ie as bS,
  Gi as bT,
  _n as bU,
  Of as bV,
  j0 as bW,
  N0 as bX,
  ro as bY,
  zf as bZ,
  Jf as b_,
  Li as ba,
  Di as bb,
  Xx as bc,
  QE as bd,
  vx as be,
  lv as bf,
  Bd as bg,
  J_ as bh,
  om as bi,
  Q_ as bj,
  Ns as bk,
  WS as bl,
  ol as bm,
  me as bn,
  tP as bo,
  al as bp,
  OR as bq,
  DA as br,
  es as bs,
  rl as bt,
  uA as bu,
  cA as bv,
  fA as bw,
  en as bx,
  dA as by,
  Nh as bz,
  ie as c,
  bd as c$,
  zi as c0,
  vs as c1,
  Fi as c2,
  Ji as c3,
  mf as c4,
  uf as c5,
  R0 as c6,
  lf as c7,
  X2 as c8,
  G2 as c9,
  e_ as cA,
  oA as cB,
  Va as cC,
  Vh as cD,
  xe as cE,
  Mu as cF,
  Zr as cG,
  ps as cH,
  IA as cI,
  sl as cJ,
  Bc as cK,
  Yk as cL,
  Wk as cM,
  Bk as cN,
  kS as cO,
  gR as cP,
  lA as cQ,
  SR as cR,
  TR as cS,
  CR as cT,
  NR as cU,
  AR as cV,
  LR as cW,
  hA as cX,
  _m as cY,
  wi as cZ,
  pA as c_,
  xl as ca,
  H2 as cb,
  Xr as cc,
  hm as cd,
  Md as ce,
  Cm as cf,
  JC as cg,
  Is as ch,
  lj as ci,
  os as cj,
  Ds as ck,
  Bo as cl,
  Ht as cm,
  Jn as cn,
  LC as co,
  kj as cp,
  EA as cq,
  l_ as cr,
  DC as cs,
  mT as ct,
  Rx as cu,
  fT as cv,
  aT as cw,
  Z2 as cx,
  Ou as cy,
  MN as cz,
  ph as d,
  Cd as d0,
  Tt as e,
  Kx as f,
  Qt as g,
  X1 as h,
  qr as i,
  ne as j,
  Nd as k,
  Je as l,
  yh as m,
  hx as n,
  ux as o,
  zd as p,
  QS as q,
  Wr as r,
  or as s,
  D as t,
  _ as u,
  XS as v,
  E as w,
  ys as x,
  Yd as y,
  bt as z,
};
