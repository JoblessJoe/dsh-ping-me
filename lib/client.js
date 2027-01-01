// dsh-ping-me client bundle (esbuild CJS + __ModuleLoader__ wrapper). Generated from src/client: do not edit.
window.__ModuleLoader__.load({id:"dsh-ping-me",factory:Pt=>{
var module={exports:{}},exports=module.exports,require=Pt;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/dsh-update-kit/src/api.js
function createApi(manager, newId = () => globalThis.crypto.randomUUID()) {
  return {
    /** Newest stable update for `name`: { installed, registry, target, blocked } or null when none/not updatable. */
    async latest(name) {
      var _a;
      const answer = await manager.listVersions(name, {});
      if (!answer.ok || answer.value.status !== "listed") return null;
      const { installed, registry, versions } = answer.value;
      const stable = versions.filter((v) => !v.prerelease && v.bundle && !v.deprecated);
      if (stable.length === 0) return null;
      const usable = stable.find((v) => !v.incompatible);
      return { installed, registry, target: (_a = usable == null ? void 0 : usable.version) != null ? _a : null, newest: stable[0].version, blocked: usable === void 0 };
    },
    /** Install `version` over the installed copy. Resolves { ok, restart, message }; never throws. */
    async update(name, version, registry) {
      var _a;
      try {
        const answer = await manager.updateBundle(name, version, { registry, requestId: newId() });
        if (!answer.ok) return { ok: false, message: answer.error.message };
        const { step, result } = answer.value;
        const failed = result.application === "failed" || result.application === "cancelled";
        if (step !== "install" || failed) return { ok: false, message: `Update ${(_a = result.application) != null ? _a : "failed"} (${step})` };
        return { ok: true, restart: result.application === "restart-required" };
      } catch (e) {
        return { ok: false, message: `Update failed (${e.message})` };
      }
    }
  };
}
var init_api = __esm({
  "node_modules/dsh-update-kit/src/api.js"() {
  }
});

// node_modules/dsh-update-kit/src/css.js
function ensureCardStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const el2 = document.createElement("style");
  el2.id = STYLE_ID;
  el2.textContent = CSS;
  document.head.appendChild(el2);
}
var STYLE_ID, CSS;
var init_css = __esm({
  "node_modules/dsh-update-kit/src/css.js"() {
    STYLE_ID = "dsuk-style";
    CSS = `
.dsuk-card { --dsuk-line: color-mix(in srgb, var(--dsw-alias-label-primary, #888) 12%, transparent);
  position: fixed; right: 16px; bottom: 16px; z-index: 9999; box-sizing: border-box; width: 348px; max-width: calc(100vw - 32px);
  max-height: min(60vh, 520px); overflow: auto; padding: 6px; border-radius: 16px; font: 13px/1.4 inherit; font-family: inherit;
  color: var(--dsw-alias-label-primary, #111); background: var(--dsw-alias-bg-base, #fff);
  border: 1px solid var(--dsuk-line); box-shadow: 0 12px 40px rgba(0,0,0,.22), 0 2px 8px rgba(0,0,0,.08);
  animation: dsuk-in 220ms cubic-bezier(.2,.8,.2,1); }
@keyframes dsuk-in { from { opacity: 0; transform: translateY(8px) scale(.98); } }
@media (prefers-reduced-motion: reduce) { .dsuk-card, .dsuk-spin, .dsuk-bar::after { animation: none !important; } }
.dsuk-head { display: flex; align-items: center; gap: 8px; padding: 8px 10px 6px; font-weight: 600; font-size: 13px; }
.dsuk-head svg { flex: none; color: var(--dsw-alias-label-secondary, #666); }
.dsuk-count { margin-left: auto; min-width: 18px; padding: 0 6px; border-radius: 9px; text-align: center; font-size: 11.5px; font-weight: 600;
  background: var(--dsw-alias-bg-skeleton, rgba(127,127,127,.15)); color: var(--dsw-alias-label-secondary, #666); }
.dsuk-row { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 12px; }
.dsuk-row + .dsuk-row { border-top: 1px solid var(--dsuk-line); border-radius: 0; }
.dsuk-main { display: flex; align-items: center; gap: 10px; min-width: 0; }
.dsuk-icon { flex: none; display: inline-flex; color: var(--dsw-alias-label-secondary, #666); }
.dsuk-ok { color: var(--dsw-alias-state-success-primary, #1a9d55); }
.dsuk-warn { color: var(--dsw-alias-state-warning-primary, #c77d0a); }
.dsuk-err { color: var(--dsw-alias-state-error-primary, #d33); }
.dsuk-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.dsuk-name { font-weight: 550; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsuk-sub { font-size: 12px; color: var(--dsw-alias-label-caption, #888); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsuk-sub b { font-weight: 550; color: var(--dsw-alias-label-secondary, #666); font-variant-numeric: tabular-nums; }
.dsuk-actions { display: flex; justify-content: flex-end; gap: 6px; }
.dsuk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 6px 12px; border-radius: 9px; border: 1px solid transparent;
  font: inherit; font-size: 12.5px; font-weight: 550; line-height: 1.2; cursor: pointer; white-space: nowrap;
  transition: background 120ms ease, opacity 120ms ease, color 120ms ease; }
.dsuk-btn:focus-visible { outline: 2px solid var(--dsw-alias-label-secondary, #666); outline-offset: 2px; }
.dsuk-btn:disabled { opacity: .4; cursor: default; }
.dsuk-primary { background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-label-primary, #111)); color: var(--dsw-alias-label-primary-inverted, var(--dsw-alias-bg-base, #fff)); }
.dsuk-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-label-primary, #111)); opacity: .88; }
.dsuk-ghost { background: transparent; color: var(--dsw-alias-label-secondary, #666); }
.dsuk-ghost:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.12)); color: var(--dsw-alias-label-primary, #111); }
.dsuk-bar-actions { padding: 0 10px 8px; }
.dsuk-bar { position: relative; height: 3px; border-radius: 2px; overflow: hidden; background: var(--dsw-alias-bg-skeleton, rgba(127,127,127,.15)); }
.dsuk-bar::after { content: ''; position: absolute; inset: 0 auto 0 0; width: 38%; border-radius: 2px; background: var(--dsw-alias-label-primary, #111); opacity: .75;
  animation: dsuk-slide 1.1s ease-in-out infinite; }
@keyframes dsuk-slide { from { transform: translateX(-100%); } to { transform: translateX(270%); } }
.dsuk-spin { animation: dsuk-rot 900ms linear infinite; }
@keyframes dsuk-rot { to { transform: rotate(360deg); } }
.dsuk-note { font-size: 12px; color: var(--dsw-alias-label-secondary, #666); }
.dsuk-msg { font-size: 12px; color: var(--dsw-alias-state-error-primary, #d33); }
`;
  }
});

// node_modules/dsh-update-kit/src/icons.js
function icon(name, cls = "") {
  const s = document.createElementNS(NS, "svg");
  for (const [k, v] of Object.entries({ width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) s.setAttribute(k, v);
  if (cls) s.setAttribute("class", cls);
  for (const d of PATHS[name]) {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    s.append(p);
  }
  return s;
}
var NS, PATHS;
var init_icons = __esm({
  "node_modules/dsh-update-kit/src/icons.js"() {
    NS = "http://www.w3.org/2000/svg";
    PATHS = {
      up: ["M12 19V5", "m5 12 7-7 7 7"],
      check: ["M20 6 9 17l-5-5"],
      spin: ["M21 12a9 9 0 1 1-6.2-8.55"],
      warn: ["M12 9v4", "M12 17h.01", "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"],
      restart: ["M21 12a9 9 0 1 1-2.64-6.36", "M21 3v6h-6"],
      error: ["M12 8v4", "M12 16h.01", "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"]
    };
  }
});

// node_modules/dsh-update-kit/src/card.js
function describe(name, r, a) {
  const later = button("Later", () => a.dismiss(name));
  switch (r.phase) {
    case "running":
      return { icon: ["spin", "", "dsuk-spin"], sub: sub("Updating\u2026"), bar: true };
    case "restarting":
      return { icon: ["spin", "", "dsuk-spin"], sub: sub("Restarting dsh\u2026"), bar: true };
    case "error":
      return { icon: ["error", "dsuk-err"], sub: sub(r.msg), foot: [later, button("Retry", () => a.update(name), "primary")] };
    case "done":
      return { icon: ["check", "dsuk-ok"], sub: sub("Updated to ", { b: r.from }, ". Reload to use it."), foot: [button("Reload", a.reload, "primary")] };
    case "restart":
      return {
        icon: ["restart", "dsuk-warn"],
        sub: sub("Updated to ", { b: r.from }, ". ", r.msg || "Restart dsh to apply it."),
        // With several waiting, one shared button in the header restarts for all of them.
        foot: a.sharedRestart ? void 0 : r.canRestart ? [button("Restart now", a.restartNow, "primary")] : [el("span", "dsuk-note", "Restart dsh yourself to apply this update.")]
      };
    default:
      if (r.blocked) return { icon: ["warn", "dsuk-warn"], sub: sub("Version ", { b: r.newest }, " needs a different dsh"), foot: [later] };
      return { icon: ["up", ""], sub: sub({ b: r.from }, " \u2192 ", { b: r.to }), foot: [later, button("Update", () => a.update(name), "primary")] };
  }
}
function buildRow(name, r, a) {
  var _a;
  const d = describe(name, r, a);
  const row = el("div", "dsuk-row");
  const main = el("div", "dsuk-main");
  const ic = el("span", `dsuk-icon ${(_a = d.icon[1]) != null ? _a : ""}`);
  ic.append(icon(d.icon[0], d.icon[2]));
  const title = el("span", "dsuk-name", name);
  title.title = name;
  const text = el("div", "dsuk-text");
  text.append(title, d.sub);
  main.append(ic, text);
  row.append(main);
  if (d.bar) row.append(el("div", "dsuk-bar"));
  if (d.foot) {
    const f = el("div", "dsuk-actions");
    f.append(...d.foot);
    row.append(f);
  }
  return row;
}
function headerActions(rows, a) {
  const all = [...rows.values()];
  const idle = all.filter((r) => r.phase === "idle" && !r.blocked).length;
  const restartable = all.filter((r) => r.phase === "restart");
  const out = [];
  if (idle >= 2) out.push(button("Update all", a.updateAll, "primary"));
  if (restartable.length >= 2 && restartable.every((r) => r.canRestart)) out.push(button("Restart now", a.restartNow, "primary"));
  return out;
}
function createCard() {
  let host = null;
  return {
    render({ rows, ...actions }) {
      if (rows.size === 0) {
        host == null ? void 0 : host.remove();
        host = null;
        return;
      }
      if (!host) {
        ensureCardStyles();
        host = el("div", "dsuk-card");
        host.setAttribute("role", "status");
        host.setAttribute("aria-live", "polite");
        host.dataset.dshUpdateKit = "";
        document.body.appendChild(host);
      }
      const head = el("div", "dsuk-head");
      head.append(icon("up"), el("span", "", "Plugin updates"), el("span", "dsuk-count", String(rows.size)));
      const bar = headerActions(rows, actions);
      const sharedRestart = bar.length > 0 && [...rows.values()].filter((r) => r.phase === "restart").length >= 2;
      const rowActions = { ...actions, sharedRestart };
      const toolbar = bar.length ? Object.assign(el("div", "dsuk-actions dsuk-bar-actions"), {}) : null;
      toolbar == null ? void 0 : toolbar.append(...bar);
      host.replaceChildren(head, ...toolbar ? [toolbar] : [], ...[...rows].map(([name, r]) => buildRow(name, r, rowActions)));
    },
    destroy() {
      host == null ? void 0 : host.remove();
      host = null;
    }
  };
}
var el, button, sub;
var init_card = __esm({
  "node_modules/dsh-update-kit/src/card.js"() {
    init_css();
    init_icons();
    el = (tag, cls, text) => {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text !== void 0) e.textContent = text;
      return e;
    };
    button = (label, onClick, kind = "ghost") => {
      const b = el("button", `dsuk-btn dsuk-${kind}`, label);
      b.type = "button";
      b.onclick = onClick;
      return b;
    };
    sub = (...parts) => {
      const s = el("span", "dsuk-sub");
      for (const p of parts) s.append(typeof p === "string" ? p : Object.assign(el("b"), { textContent: p.b }));
      return s;
    };
  }
});

// node_modules/dsh-update-kit/src/constants.js
var GLOBAL_KEY, DISMISS_KEY, FIRST_CHECK_MS, CHECK_EVERY_MS;
var init_constants = __esm({
  "node_modules/dsh-update-kit/src/constants.js"() {
    GLOBAL_KEY = "__dshUpdateKit";
    DISMISS_KEY = "dshUpdateKit.dismissed";
    FIRST_CHECK_MS = 3e3;
    CHECK_EVERY_MS = 6 * 36e5;
  }
});

// node_modules/dsh-update-kit/src/dismissed.js
function createDismissed(storage = globalThis.localStorage) {
  const read = () => {
    try {
      return JSON.parse(storage.getItem(DISMISS_KEY) || "{}");
    } catch {
      return {};
    }
  };
  return {
    has: (name, version) => read()[name] === version,
    add: (name, version) => {
      try {
        storage.setItem(DISMISS_KEY, JSON.stringify({ ...read(), [name]: version }));
      } catch {
      }
    }
  };
}
var init_dismissed = __esm({
  "node_modules/dsh-update-kit/src/dismissed.js"() {
    init_constants();
  }
});

// node_modules/dsh-update-kit/src/kit.js
function createKit({ api, restart, dismissed, view, reload = () => location.reload() }) {
  const names = /* @__PURE__ */ new Set();
  const rows = /* @__PURE__ */ new Map();
  let timer = 0;
  let dead = false;
  const render = () => {
    if (!dead) view.render({ rows, update, updateAll, dismiss, restartNow, reload });
  };
  const schedule = (ms) => {
    if (!dead) {
      clearTimeout(timer);
      timer = setTimeout(check, ms);
    }
  };
  async function checkOne(name) {
    var _a;
    const row = rows.get(name);
    if (row && row.phase !== "idle") return;
    const found = await api.latest(name).catch(() => null);
    if (!found) return rows.delete(name);
    const shown = (_a = found.target) != null ? _a : found.newest;
    if (dismissed.has(name, shown)) return rows.delete(name);
    rows.set(name, { from: found.installed, to: found.target, newest: found.newest, registry: found.registry, blocked: found.blocked, phase: "idle" });
  }
  async function check() {
    if (dead) return;
    for (const name of [...names]) await checkOne(name);
    render();
    schedule(CHECK_EVERY_MS);
  }
  async function update(name) {
    const row = rows.get(name);
    if (!row || row.phase === "running" || row.blocked) return;
    Object.assign(row, { phase: "running", msg: "" });
    render();
    const result = await api.update(name, row.to, row.registry);
    if (!result.ok) Object.assign(row, { phase: "error", msg: result.message });
    else Object.assign(row, { from: row.to, phase: result.restart ? "restart" : "done", canRestart: result.restart && await restart.supported() });
    render();
  }
  async function updateAll() {
    for (const [name, row] of [...rows]) if (row.phase === "idle" && !row.blocked) await update(name);
  }
  async function restartNow() {
    const waiting = [...rows.values()].filter((r) => r.phase === "restart");
    for (const r of waiting) Object.assign(r, { phase: "restarting", msg: "" });
    render();
    const result = await restart.run();
    if (result.ok) return reload();
    for (const r of waiting) Object.assign(r, { phase: "restart", msg: result.message });
    render();
  }
  function dismiss(name) {
    var _a;
    const row = rows.get(name);
    dismissed.add(name, (_a = row.to) != null ? _a : row.newest);
    rows.delete(name);
    render();
  }
  return {
    names,
    rows,
    check,
    render,
    add(name) {
      names.add(name);
      schedule(FIRST_CHECK_MS);
    },
    remove(name) {
      names.delete(name);
      rows.delete(name);
      render();
    },
    destroy() {
      dead = true;
      clearTimeout(timer);
      view.destroy();
    }
  };
}
var init_kit = __esm({
  "node_modules/dsh-update-kit/src/kit.js"() {
    init_constants();
  }
});

// node_modules/dsh-update-kit/src/restart.js
function createRestart(fetchFn = (...a) => fetch(...a), sleep = (ms) => new Promise((r) => setTimeout(r, ms))) {
  const info = async () => {
    try {
      const r = await fetchFn(RESTART_ROUTE, { cache: "no-store" });
      return r.ok ? await r.json() : null;
    } catch {
      return null;
    }
  };
  return {
    /** Does the host half exist and know how to restart this dsh? */
    supported: async () => {
      var _a;
      return ((_a = await info()) == null ? void 0 : _a.supported) === true;
    },
    /** Restart, then wait until a server with a different boot id answers. Resolves { ok, message? }. */
    async run() {
      var _a;
      const before = await info();
      let res;
      try {
        res = await fetchFn(RESTART_ROUTE, { method: "POST" });
      } catch (e) {
        return { ok: false, message: e.message };
      }
      if (!res.ok) return { ok: false, message: (_a = (await res.json().catch(() => ({}))).error) != null ? _a : `HTTP ${res.status}` };
      for (let i = 0; i < WAIT_TRIES; i++) {
        await sleep(1e3);
        const now = await info();
        if ((now == null ? void 0 : now.boot) && now.boot !== (before == null ? void 0 : before.boot)) return { ok: true };
      }
      return { ok: false, message: "dsh did not come back within 2 minutes" };
    }
  };
}
var RESTART_ROUTE, WAIT_TRIES;
var init_restart = __esm({
  "node_modules/dsh-update-kit/src/restart.js"() {
    RESTART_ROUTE = "api/dsh-update-kit/restart";
    WAIT_TRIES = 120;
  }
});

// node_modules/dsh-update-kit/src/index.js
var src_exports = {};
__export(src_exports, {
  registerUpdateNotice: () => registerUpdateNotice
});
function registerUpdateNotice(ctx, packageName) {
  var _a, _b, _c;
  const manager = (_a = ctx == null ? void 0 : ctx.remote) == null ? void 0 : _a.pluginManager;
  if (typeof document === "undefined" || !manager) return () => {
  };
  const kit = (_c = window[_b = GLOBAL_KEY]) != null ? _c : window[_b] = createKit({ api: createApi(manager), restart: createRestart(), dismissed: createDismissed(), view: createCard() });
  kit.add(packageName);
  return () => {
    kit.remove(packageName);
    if (kit.names.size === 0) {
      kit.destroy();
      delete window[GLOBAL_KEY];
    }
  };
}
var init_src = __esm({
  "node_modules/dsh-update-kit/src/index.js"() {
    init_api();
    init_card();
    init_constants();
    init_dismissed();
    init_kit();
    init_restart();
  }
});

// src/client/index.js
var react = require("react");
var { registerUpdateNotice: registerUpdateNotice2 } = (init_src(), __toCommonJS(src_exports));
var h = react.createElement;
var NS2 = "dsh-ping-me";
var TOKEN_REF = "DSH_PING_ME_TOKEN";
var ROUTE = "api/dsh-ping-me";
var CSS2 = `
.pm{display:flex;flex-direction:column;gap:16px;max-width:620px;color:var(--dsw-alias-label-primary);font-size:14px}
.pm-card{background:var(--dsw-alias-settings-card-fill);border:1px solid var(--dsw-alias-settings-card-stroke);border-radius:var(--dsw-radius-xl,12px);padding:16px 18px;display:flex;flex-direction:column;gap:14px}
.pm-h{font-size:15px;font-weight:600;margin:0}
.pm-sub{color:var(--dsw-alias-label-tertiary);font-size:13px;margin:-8px 0 0}
.pm-hint{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:1.45}
.pm-seg{display:inline-flex;align-self:flex-start;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l3);border-radius:999px;padding:3px}
.pm-seg button{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;padding:5px 16px;border-radius:999px;cursor:pointer}
.pm-seg button[aria-pressed=true]{background:var(--dsw-alias-bg-layer-3,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.12)}
.pm-connect{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.pm-qr{width:156px;height:156px;background:#fff;border-radius:12px;padding:6px;flex:none}
.pm-steps{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px;counter-reset:s;flex:1;min-width:240px}
.pm-steps li{counter-increment:s;display:flex;gap:10px;align-items:baseline;line-height:1.45}
.pm-steps li::before{content:counter(s);flex:none;width:20px;height:20px;border-radius:50%;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l3);font-size:11px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;transform:translateY(-1px)}
.pm-topic{display:flex;align-items:center;gap:8px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l3);border-radius:8px;padding:6px 6px 6px 10px}
.pm-topic code{flex:1;font-family:var(--ds-font-family-code,monospace);font-size:13px;font-weight:600;word-break:break-all}
.pm-btn{font:inherit;font-size:13px;border-radius:8px;padding:7px 14px;cursor:pointer;border:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-primary);white-space:nowrap}
.pm-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.pm-btn:disabled{opacity:.5;cursor:default}
.pm-btn.sm{padding:4px 10px;font-size:12px}
.pm-btn.primary{background:var(--dsw-alias-button-primary-fill);border-color:transparent;color:var(--dsw-alias-label-primary-foreground)}
.pm-btn.primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-button-primary-fill))}
.pm-btn.danger{color:var(--dsw-alias-state-error-primary)}
.pm-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.pm-list{display:flex;flex-direction:column}
.pm-item{display:flex;gap:16px;align-items:center;justify-content:space-between;padding:11px 0;border-top:1px solid var(--dsw-alias-border-l4)}
.pm-item:first-child{border-top:0;padding-top:0}
.pm-item:last-child{padding-bottom:0}
.pm-item b{font-weight:500;display:block}
.pm-sw{flex:none;width:36px;height:20px;border-radius:999px;border:0;padding:2px;cursor:pointer;background:var(--dsw-alias-border-l2);transition:background .15s}
.pm-sw[aria-checked=true]{background:var(--dsw-alias-state-business-primary)}
.pm-sw span{display:block;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
.pm-sw[aria-checked=true] span{transform:translateX(16px)}
.pm-field{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:500}
.pm-field input{font:inherit;font-size:14px;font-weight:400;padding:8px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:inherit}
.pm-field input:focus{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-1px}
.pm details>summary{cursor:pointer;font-size:14px;font-weight:600;list-style:none;display:flex;justify-content:space-between}
.pm details>summary::after{content:"\u203A";transition:transform .15s;color:var(--dsw-alias-label-tertiary)}
.pm details[open]>summary::after{transform:rotate(90deg)}
.pm details[open]>summary{margin-bottom:14px}
.pm-bar{position:sticky;bottom:0;display:flex;gap:12px;align-items:center;justify-content:flex-end;padding:10px 0}
.pm-note{font-size:13px;color:var(--dsw-alias-label-secondary)}
.pm-note.err{color:var(--dsw-alias-state-error-primary)}
.pm-log{margin:0;padding:0;list-style:none;font-size:12px;display:flex;flex-direction:column;gap:6px;color:var(--dsw-alias-label-secondary)}
.pm-log .bad{color:var(--dsw-alias-state-error-primary)}
`;
var SWITCHES = [
  ["turnDone", true, "Turn finished", "The reply, when a turn you started is done."],
  ["needsYou", true, "Needs you", "An approval or a question is waiting. Loud."],
  ["failures", true, "Failures", "Errors, output limit, policy blocks. Your own Stop stays silent."],
  ["automationDone", false, "Automation runs finished", "Off: automation tasks only reach you through ping_me, failures and questions."],
  ["heartbeat", false, "Live status while a turn runs", "One silent notification, updated in place. Costs one message per update; free ntfy.sh allows about 250 a day."]
];
var BAR_CSS = `
.pm-bar-sw{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 8px;border:0;border-radius:var(--dsw-radius-sm,6px);background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap}
.pm-bar-sw:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.pm-bar-sw:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.pm-bar-sw:disabled{opacity:.6;cursor:default}
.pm-bar-sw[aria-checked=true]{color:var(--dsw-alias-label-secondary)}
.pm-bar-sw i{position:relative;flex:none;width:24px;height:14px;border-radius:999px;background:var(--dsw-alias-border-l2);transition:background .15s}
.pm-bar-sw i::after{content:"";position:absolute;top:2px;left:2px;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
.pm-bar-sw[aria-checked=true] i{background:var(--dsw-alias-state-success-primary,#22a559)}
.pm-bar-sw[aria-checked=true] i::after{transform:translateX(10px)}
@media (max-width:640px){.pm-bar-sw span{display:none}}
`;
function BarSwitch(props) {
  const form = props.form;
  const snap = react.useSyncExternalStore((fn) => form.subscribe(fn), () => form.getSnapshot());
  const [busy, setBusy] = react.useState(false);
  const on = !(snap && snap.value && snap.value.enabled === false);
  const toggle = async () => {
    setBusy(true);
    try {
      await form.mutate([{ op: "set", path: ["enabled"], value: !on }], form.getSnapshot().revision);
    } catch (e) {
      console.warn("dsh-ping-me:", e);
    }
    setBusy(false);
  };
  const tip = on ? "Phone notifications on (Ping Me). Click to mute." : "Phone notifications off (Ping Me). Click to turn on.";
  return h(
    react.Fragment,
    null,
    h("style", null, BAR_CSS),
    h("button", {
      type: "button",
      role: "switch",
      "aria-checked": on,
      "aria-label": "Phone notifications",
      title: tip,
      className: "pm-bar-sw",
      disabled: busy || !snap,
      onClick: toggle
    }, h("i"), h("span", null, "Notify"))
  );
}
function Switch(p) {
  return h("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!p.on,
    "aria-label": p.label,
    className: "pm-sw",
    onClick: () => p.set(!p.on)
  }, h("span"));
}
function Field(p) {
  return h(
    "label",
    { className: "pm-field" },
    p.label,
    h("input", {
      type: p.type || "text",
      value: p.value,
      placeholder: p.placeholder,
      autoComplete: p.type === "password" ? "new-password" : "off",
      onChange: (e) => p.set(e.target.value)
    }),
    p.hint ? h("span", { className: "pm-hint" }, p.hint) : null
  );
}
function Card(props) {
  const form = props.form, ctx = props.ctx;
  const snap = react.useSyncExternalStore((fn) => form.subscribe(fn), () => form.getSnapshot());
  const v = snap && snap.value || {};
  const [draft, setDraft] = react.useState({});
  const [token, setToken] = react.useState("");
  const [hasToken, setHasToken] = react.useState(false);
  const [info, setInfo] = react.useState(null);
  const [qr, setQr] = react.useState(0);
  const [notice, setNotice] = react.useState({ text: "" });
  const [busy, setBusy] = react.useState(false);
  const [phone, setPhone] = react.useState("android");
  const val = (k, d) => k in draft ? draft[k] : v[k] !== void 0 ? v[k] : d;
  const set = (k) => (x) => setDraft(Object.assign({}, draft, { [k]: x }));
  const say = (text, err) => setNotice({ text, err: !!err });
  const refresh = () => {
    ctx.remote.credentials.describe([TOKEN_REF]).then((r) => setHasToken(!!(r.ok && r.value[TOKEN_REF] && r.value[TOKEN_REF].configured)), () => {
    });
    fetch(ROUTE, { cache: "no-store" }).then((r) => r.ok ? r.json() : null).then(setInfo, () => {
    });
    setQr(Date.now());
  };
  react.useEffect(refresh, []);
  const save = async () => {
    setBusy(true);
    say("");
    try {
      const ops = Object.keys(draft).map((k) => ({ op: "set", path: [k], value: k === "heartbeatSec" ? Number(draft[k]) : draft[k] }));
      if (ops.length && !await form.mutate(ops, form.getSnapshot().revision)) throw new Error("dsh refused the settings");
      if (token) {
        const r = await ctx.remote.credentials.set(TOKEN_REF, token);
        if (!r.ok) throw new Error(r.error && r.error.message || "could not save the token");
        setToken("");
      }
      setDraft({});
      say("Saved.");
    } catch (e) {
      say("Not saved: " + (e && e.message || e), true);
    }
    setBusy(false);
    refresh();
  };
  const post = async (what, confirmText) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(true);
    say(what === "test" ? "Sending\u2026" : "");
    try {
      const r = await (await fetch(ROUTE + "?do=" + what, { method: "POST" })).json();
      if (what === "test") say(r.ok ? "Sent. Check your phone." : "Not sent: " + r.error, !r.ok);
      else say("New topic created. Subscribe to it again on your phone.");
    } catch (e) {
      say("Failed: " + (e && e.message || e), true);
    }
    setBusy(false);
    refresh();
  };
  const copy = () => navigator.clipboard.writeText(info.topic).then(() => say("Topic name copied."), () => say("Copy failed: select the name and copy it.", true));
  const dirty = Object.keys(draft).length > 0 || !!token;
  const custom = info && info.server !== "https://ntfy.sh";
  const topicBox = h(
    "div",
    { className: "pm-topic" },
    h("code", null, info ? info.topic : "\u2026"),
    h("button", { type: "button", className: "pm-btn sm", disabled: !info, onClick: copy }, "Copy")
  );
  const serverStep = custom ? h("li", null, h("span", null, "Turn on ", h("b", null, "Use another server"), " and enter ", h("code", null, info.server), ".")) : h("li", null, h("span", null, "Leave ", h("b", null, "Use another server"), " off."));
  return h(
    "div",
    { className: "pm" },
    h("style", null, CSS2),
    // 1. Connect a phone
    h(
      "section",
      { className: "pm-card" },
      h(
        "div",
        { className: "pm-row", style: { justifyContent: "space-between" } },
        h("h3", { className: "pm-h" }, "Connect your phone"),
        h("div", { className: "pm-seg", role: "group", "aria-label": "Phone" }, [["android", "Android"], ["iphone", "iPhone"]].map(([k, l]) => h("button", { key: k, type: "button", "aria-pressed": phone === k, onClick: () => setPhone(k) }, l)))
      ),
      h("p", { className: "pm-sub" }, "Install the free ntfy app first: ", phone === "android" ? "Play Store or F-Droid." : "App Store."),
      phone === "android" ? h(
        "div",
        { className: "pm-connect" },
        h("img", { className: "pm-qr", src: ROUTE + "?do=qr&t=" + qr, alt: "QR code that opens the topic in the ntfy app" }),
        h(
          "ol",
          { className: "pm-steps" },
          h("li", null, h("span", null, "Scan the code with your phone camera. The topic opens in the ntfy app.")),
          h("li", null, h("span", null, "Tap ", h("b", null, "Subscribe"), " if it asks.")),
          h("li", null, h("span", null, "No luck? In the app tap ", h("b", null, "+"), " (bottom right) and paste this name:")),
          topicBox
        )
      ) : h(
        "ol",
        { className: "pm-steps" },
        h("li", null, h("span", null, "Open the ntfy app and tap ", h("b", null, "+"), " (top right).")),
        h("li", null, h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 8, flex: 1 } },
          h("span", null, "Enter this name as the topic:"),
          topicBox
        )),
        serverStep,
        h("li", null, h("span", null, "Tap ", h("b", null, "Subscribe"), ".")),
        h("p", { className: "pm-hint", style: { margin: 0 } }, "The iPhone app can't be opened by a QR code, so the name has to be entered by hand.")
      ),
      h(
        "div",
        { className: "pm-row", style: { justifyContent: "space-between" } },
        h("button", { type: "button", className: "pm-btn primary", disabled: busy, onClick: () => post("test") }, "Send test notification"),
        h("button", {
          type: "button",
          className: "pm-btn sm danger",
          disabled: busy,
          onClick: () => post("rotate", "Create a new topic? Phones subscribed to the current one stop getting notifications.")
        }, "New topic")
      ),
      h("span", { className: "pm-hint" }, "Push only: nothing sent to this topic can reach dsh. Keep the name private: anyone who has it can read your notifications.")
    ),
    // 2. What to send
    h(
      "section",
      { className: "pm-card" },
      h("h3", { className: "pm-h" }, "Notify me about"),
      h("div", { className: "pm-list" }, SWITCHES.map(([k, d, label, why]) => h(
        "div",
        { key: k, className: "pm-item" },
        h("div", null, h("b", null, label), h("span", { className: "pm-hint" }, why)),
        h(Switch, { on: val(k, d), set: set(k), label })
      ))),
      val("heartbeat", false) ? h(Field, { label: "Update every (seconds)", type: "number", value: String(val("heartbeatSec", 60)), set: set("heartbeatSec") }) : null
    ),
    // 3. Advanced
    h(
      "section",
      { className: "pm-card" },
      h(
        "details",
        null,
        h("summary", null, "Advanced"),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 14 } },
          h(Field, {
            label: '"Open dsh" button goes to',
            value: val("dshUrl", ""),
            set: set("dshUrl"),
            placeholder: info && info.detectedDshUrl ? "auto: " + info.detectedDshUrl : "auto: open dsh once in your browser",
            hint: "Empty = the address you open dsh with, detected automatically. Fill in to override."
          }),
          h(Field, { label: "ntfy server", value: val("server", "https://ntfy.sh"), set: set("server"), hint: "ntfy.sh or your own server." }),
          h(Field, {
            label: "Access token (optional)",
            type: "password",
            value: token,
            set: setToken,
            placeholder: hasToken ? "saved, type to replace" : "not set",
            hint: "For a server with access control, or a reserved topic on ntfy.sh."
          })
        )
      )
    ),
    // 4. Activity
    info && info.recent.length ? h(
      "section",
      { className: "pm-card" },
      h(
        "details",
        null,
        h("summary", null, "Recent notifications"),
        h("ul", { className: "pm-log" }, info.recent.map((e, i) => h(
          "li",
          { key: i, className: e.result === "sent" ? "" : "bad" },
          e.at.slice(11, 16) + "  " + (e.title || e.what) + (e.result === "sent" ? "" : " \xB7 " + e.result + (e.reason ? ": " + e.reason : ""))
        )))
      )
    ) : null,
    // Save bar: only when there's something to save, or something to say
    dirty || notice.text ? h(
      "div",
      { className: "pm-bar" },
      notice.text ? h("span", { className: "pm-note" + (notice.err ? " err" : "") }, notice.text) : null,
      dirty ? h("button", { type: "button", className: "pm-btn", disabled: busy, onClick: () => {
        setDraft({});
        setToken("");
      } }, "Discard") : null,
      dirty ? h("button", { type: "button", className: "pm-btn primary", disabled: busy, onClick: save }, "Save") : null
    ) : null
  );
}
module.exports.inject = ["slots", "configForms", "remote", "remote:pluginManager", "remote.credentials"];
module.exports.apply = function(ctx) {
  ctx.effect(() => registerUpdateNotice2(ctx, "dsh-ping-me"), "dsh-ping-me: update notice");
  fetch(ROUTE + "?do=seen", { method: "POST", body: window.location.origin }).catch(() => {
  });
  ctx.effect(() => {
    const form = ctx.configForms.get(NS2);
    const View = (p) => p.view === "summary" ? null : h(Card, { form, ctx });
    return ctx.configForms.whileServed([NS2], () => {
      const offs = [
        ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({ name: "plugins.bundle.config", key: NS2 }, View)),
        ctx.slots.inject("conversation.input.left", () => ctx.slots.register({ name: "conversation.input.left", id: NS2, order: 0, label: "Ping Me" }, () => h(BarSwitch, { form })))
      ];
      return () => offs.forEach((off) => off());
    });
  }, "dsh-ping-me: settings card");
};

return module.exports;
}});
