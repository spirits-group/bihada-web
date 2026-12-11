(function () {
if (window.__bihada) { try { window.__bihada.toggle(); } catch (e) {} return; }
var OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
var LEYE = [263,249,390,373,374,380,381,382,362,398,384,385,386,387,388,466];
var REYE = [33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246];
var LBROW = [276,283,282,295,285,300,293,334,296,336];
var RBROW = [46,53,52,65,55,70,63,105,66,107];
var LIPS = [61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185];
var LIPIN = [78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191];
var CFG = { smooth: 0.5, bright: 0.06, lip: 0.30, maxW: 1080, fore: 0.32, face: 0.03, jaw: 0.06, nose: 0.10 };
try { var sv = JSON.parse(localStorage.getItem("bihadaCfg") || "null"); if (sv) for (var k0 in CFG) if (typeof sv[k0] === "number") CFG[k0] = sv[k0]; } catch (e0) {}
function saveCfg() { try { localStorage.setItem("bihadaCfg", JSON.stringify(CFG)); } catch (e1) {} }
var VER = "mobile-test-6";
var TMAP = {};
var state = { on: true, msg: "準備中", fps: 0, face: false };
var md = navigator.mediaDevices;
if (!md || !md.getUserMedia) { alert("このブラウザではカメラが使えません"); return; }
var orig = md.getUserMedia.bind(md);
var A = window.__BHA || null;
var allowed = false, checking = true, authMsg = "", forcedOff = false;
function devId() {
var s = [navigator.platform, Math.min(screen.width, screen.height) + "x" + Math.max(screen.width, screen.height), window.devicePixelRatio, navigator.hardwareConcurrency || 0, navigator.language].join("|");
var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
return "m" + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}
function okStore(v) { try { if (v) localStorage.setItem("bihadaOk", JSON.stringify(v)); else localStorage.removeItem("bihadaOk"); } catch (e3) {} }
function okLoad() { try { return JSON.parse(localStorage.getItem("bihadaOk") || "null"); } catch (e4) { return null; } }
function authCall() {
if (!A) return Promise.resolve({ ok: false, msg: "ログイン情報がありません。ページの手順で、ブックマークを作り直してください" });
var u = A[0] + "?action=login&id=" + encodeURIComponent(A[1]) + "&pw=" + encodeURIComponent(A[2]) + "&dev=" + devId();
var ac = window.AbortController ? new AbortController() : null;
var to = setTimeout(function () { try { ac && ac.abort(); } catch (e5) {} }, 15000);
return fetch(u, ac ? { signal: ac.signal } : {}).then(function (r) { return r.json(); }).then(function (j) {
clearTimeout(to);
return (j && typeof j.ok === "boolean") ? j : { net: true };
}).catch(function () { clearTimeout(to); return { net: true }; });
}
function authCheck() {
return authCall().then(function (j) {
if (j.net) {
var s = okLoad();
if (s && A && s.i === A[1] && Date.now() - s.t < 86400000) { allowed = true; authMsg = ""; }
else { allowed = false; authMsg = "ログインを確認できません(ネットの接続、またはサイトの制限)"; }
} else if (j.ok) { allowed = true; authMsg = ""; okStore({ t: Date.now(), i: A[1], d: j.daysLeft }); }
else { allowed = false; authMsg = j.msg || "ログインできません"; okStore(null); }
checking = false;
if (!allowed && state.on) { state.on = false; forcedOff = true; }
else if (allowed && forcedOff) { state.on = true; forcedOff = false; }
paint();
});
}
var badge = document.createElement("div");
badge.style.cssText = "position:fixed;left:6px;top:6px;z-index:2147483647;padding:4px 9px;border-radius:12px;background:rgba(0,0,0,.65);color:#fff;font:12px/1.3 sans-serif;pointer-events:auto";
function paint() {
if (!allowed) { try { badge.textContent = "美肌 " + (checking ? "ログイン確認中" : "使えません・" + authMsg); onBtn.textContent = "ログインできていません"; } catch (e6) {} return; }
try { onBtn.textContent = state.on ? "加工 ON(タップでOFF)" : "加工 OFF(タップでON)"; } catch (e2) {}
badge.textContent = "美肌 " + (state.on ? "ON" : "OFF") + " · " + state.msg + (state.fps ? " · " + state.fps + "fps" : "") + (state.on && state.msg === "加工中" ? (state.face ? " · 顔OK" : " · 顔なし") : "");
}
badge.addEventListener("click", function (e) { e.stopPropagation(); panel.style.display = panel.style.display === "none" ? "block" : "none"; });
var panel = document.createElement("div");
panel.style.cssText = "position:fixed;left:6px;top:40px;z-index:2147483647;width:min(88vw,330px);padding:10px 12px;border-radius:14px;background:rgba(0,0,0,.74);color:#fff;font:13px/1.4 sans-serif;display:none;box-sizing:border-box";
["click", "touchstart", "pointerdown"].forEach(function (ev) { panel.addEventListener(ev, function (e) { e.stopPropagation(); }); });
function mkBtn(txt, fn) { var b = document.createElement("button"); b.textContent = txt; b.style.cssText = "margin:3px 4px 3px 0;padding:6px 10px;border-radius:8px;border:1px solid #fff;background:rgba(255,255,255,.15);color:#fff;font:13px sans-serif"; b.addEventListener("click", function (e) { e.stopPropagation(); fn(); }); return b; }
var onBtn = mkBtn("", function () { if (allowed) state.on = !state.on; paint(); });
panel.appendChild(onBtn);
panel.appendChild(mkBtn("とじる", function () { panel.style.display = "none"; }));
function slider(label, key, min, max, step) {
var row = document.createElement("div"); row.style.cssText = "margin-top:6px";
var lb = document.createElement("div"); var inp = document.createElement("input");
inp.type = "range"; inp.min = min; inp.max = max; inp.step = step; inp.value = CFG[key]; inp.style.cssText = "width:100%";
function show() { lb.textContent = label + "  " + Math.round(CFG[key] / max * 100) + "%"; }
inp.addEventListener("input", function () { CFG[key] = parseFloat(inp.value); show(); saveCfg(); });
show(); row.appendChild(lb); row.appendChild(inp); panel.appendChild(row);
}
slider("肌のなめらかさ", "smooth", 0, 0.8, 0.02);
slider("肌の明るさ", "bright", 0, 0.15, 0.01);
slider("リップの色", "lip", 0, 0.5, 0.02);
slider("おでこの広さ", "fore", 0, 0.5, 0.02);
slider("小顔(顔全体を小さく)", "face", 0, 0.12, 0.005);
slider("えらを小さく", "jaw", 0, 0.2, 0.01);
slider("鼻を小さく", "nose", 0, 0.35, 0.01);
var qrow = document.createElement("div"); qrow.style.cssText = "margin-top:8px"; qrow.textContent = "画質(重いときは軽いに)"; panel.appendChild(qrow);
[["軽い", 720], ["ふつう", 1080], ["高画質", 4000]].forEach(function (q) { panel.appendChild(mkBtn(q[0], function () { CFG.maxW = q[1]; saveCfg(); paint(); })); });
panel.appendChild(mkBtn("初期値に戻す", function () { CFG.smooth = 0.5; CFG.bright = 0.06; CFG.lip = 0.30; CFG.maxW = 1080; CFG.fore = 0.32; CFG.face = 0.03; CFG.jaw = 0.06; CFG.nose = 0.10; saveCfg(); location.hash === "" ; panel.style.display = "none"; }));
(document.body || document.documentElement).appendChild(badge);
(document.body || document.documentElement).appendChild(panel);
paint();
var landmarker = null, loading = null;
function defaultLoader() {
var base = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
return import(base + "/vision_bundle.mjs").then(function (m) {
return m.FilesetResolver.forVisionTasks(base + "/wasm").then(function (v) {
var mk = function (d) {
return m.FaceLandmarker.createFromOptions(v, {
baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task", delegate: d },
runningMode: "VIDEO", numFaces: 1
});
};
return mk("GPU").catch(function () { return mk("CPU"); });
});
});
}
function ensureLandmarker() {
if (!loading) {
state.msg = "顔認識を読み込み中"; paint();
loading = (window.__bihadaLoader || defaultLoader)().then(function (l) { landmarker = l; state.msg = "加工中"; paint(); })
.catch(function (e) { state.msg = "読み込み失敗(サイトの制限)"; paint(); try { console.warn("bihada", e); } catch (x) {} });
}
return loading;
}
function pathOf(ctx, pts, idx, w, h) {
ctx.moveTo(pts[idx[0]].x * w, pts[idx[0]].y * h);
for (var i = 1; i < idx.length; i++) ctx.lineTo(pts[idx[i]].x * w, pts[idx[i]].y * h);
ctx.closePath();
}
var GX = 28, GY = 36, gl = null, glc = null, glProg = null, glTex = null, glPos = null, glIdx = null, glOk = true;
function sstep(a, b, x) { var u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); }
function initGL() {
glc = document.createElement("canvas");
gl = glc.getContext("webgl", { premultipliedAlpha: false, preserveDrawingBuffer: true }) || glc.getContext("experimental-webgl");
if (!gl) { glOk = false; return; }
function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
glProg = gl.createProgram();
gl.attachShader(glProg, sh(gl.VERTEX_SHADER, "attribute vec2 p;attribute vec2 t;varying vec2 vt;void main(){gl_Position=vec4(p,0.,1.);vt=t;}"));
gl.attachShader(glProg, sh(gl.FRAGMENT_SHADER, "precision mediump float;uniform sampler2D tex;varying vec2 vt;void main(){gl_FragColor=texture2D(tex,vt);}"));
gl.linkProgram(glProg);
if (!gl.getProgramParameter(glProg, gl.LINK_STATUS)) { glOk = false; return; }
gl.useProgram(glProg);
var uv = new Float32Array((GX + 1) * (GY + 1) * 2), k = 0;
for (var j = 0; j <= GY; j++) for (var i = 0; i <= GX; i++) { uv[k++] = i / GX; uv[k++] = j / GY; }
var idx = new Uint16Array(GX * GY * 6), m = 0;
for (var j2 = 0; j2 < GY; j2++) for (var i2 = 0; i2 < GX; i2++) {
var a = j2 * (GX + 1) + i2, b = a + 1, c = a + GX + 1, d = c + 1;
idx[m++] = a; idx[m++] = b; idx[m++] = c; idx[m++] = b; idx[m++] = d; idx[m++] = c;
}
var tb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tb); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
var tl = gl.getAttribLocation(glProg, "t"); gl.enableVertexAttribArray(tl); gl.vertexAttribPointer(tl, 2, gl.FLOAT, false, 0, 0);
glPos = gl.createBuffer();
glIdx = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, glIdx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
glTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, glTex);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
}
function makeDisp(pts, w, h) {
function P(i) { return [pts[i].x * w, pts[i].y * h]; }
var L = P(234), R = P(454), T = P(10), B = P(152), N4 = P(4), N6 = P(6);
var W = Math.hypot(R[0] - L[0], R[1] - L[1]) || 1, H = Math.hypot(T[0] - B[0], T[1] - B[1]) || 1;
var rx = (R[0] - L[0]) / W, ry = (R[1] - L[1]) / W, ux = (T[0] - B[0]) / H, uy = (T[1] - B[1]) / H;
var cx = (L[0] + R[0] + T[0] + B[0]) / 4, cy = (L[1] + R[1] + T[1] + B[1]) / 4;
var nx = (N4[0] + N6[0]) / 2, ny = (N4[1] + N6[1]) / 2, Rn = 0.30 * W;
return function (x, y) {
var dx = x - cx, dy = y - cy;
var xr = (dx * rx + dy * ry) / (W / 2), yu = (dx * ux + dy * uy) / (H / 2);
var d = Math.sqrt(xr * xr + yu * yu);
var out0 = 0, out1 = 0;
if (d < 1.6) {
var g = 1 - sstep(0.95, 1.6, d);
out0 -= dx * CFG.face * g; out1 -= dy * CFG.face * g;
var t = -yu;
var wj = sstep(0.1, 0.5, t) * (1 - sstep(0.95, 1.25, t)) * (1 - sstep(1.0, 1.6, d));
var mv = -xr * (W / 2) * CFG.jaw * wj;
out0 += mv * rx; out1 += mv * ry;
}
var ex = x - nx, ey = y - ny, tn = Math.sqrt(ex * ex + ey * ey) / Rn;
if (tn < 1) { var f = CFG.nose * (1 - sstep(0, 1, tn)); out0 -= ex * f; out1 -= ey * f; }
return [out0, out1];
};
}
function warpActive() { return glOk && (CFG.face > 0.001 || CFG.jaw > 0.001 || CFG.nose > 0.001); }
function renderWarp(v, w, h, disp) {
if (!gl) initGL();
if (!glOk) return null;
if (glc.width !== w || glc.height !== h) { glc.width = w; glc.height = h; }
gl.viewport(0, 0, w, h);
var pos = new Float32Array((GX + 1) * (GY + 1) * 2), k = 0;
for (var j = 0; j <= GY; j++) for (var i = 0; i <= GX; i++) {
var x = i / GX * w, y = j / GY * h, o = disp(x, y);
pos[k++] = (x + o[0]) / w * 2 - 1; pos[k++] = 1 - (y + o[1]) / h * 2;
}
gl.bindBuffer(gl.ARRAY_BUFFER, glPos); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
var pl = gl.getAttribLocation(glProg, "p"); gl.enableVertexAttribArray(pl); gl.vertexAttribPointer(pl, 2, gl.FLOAT, false, 0, 0);
gl.bindTexture(gl.TEXTURE_2D, glTex);
try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); } catch (e) { glOk = false; return null; }
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, glIdx);
gl.drawElements(gl.TRIANGLES, GX * GY * 6, gl.UNSIGNED_SHORT, 0);
return glc;
}
var TOP = { 21: .2, 54: .45, 103: .7, 67: .9, 109: 1, 10: 1, 338: 1, 297: .9, 332: .7, 284: .45, 251: .2 };
function skinPath(ctx, pts, w, h) {
var a = pts[10], c = pts[152];
var ux = (a.x - c.x) * w, uy = (a.y - c.y) * h, ul = Math.sqrt(ux * ux + uy * uy) || 1;
ux /= ul; uy /= ul;
var ext = CFG.fore * ul;
for (var i = 0; i < OVAL.length; i++) {
var k = OVAL[i], q = pts[k], f = TOP[k] ? TOP[k] * ext : 0;
var x = q.x * w + ux * f, y = q.y * h + uy * f;
if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
}
ctx.closePath();
}
function makeStream(src) {
var vt = src.getVideoTracks()[0];
var v = document.createElement("video");
v.muted = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.autoplay = true;
v.style.cssText = "position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0";
v.srcObject = new MediaStream([vt]);
(document.body || document.documentElement).appendChild(v);
var cv = document.createElement("canvas"), ctx = cv.getContext("2d");
var sm = document.createElement("canvas"), sctx = sm.getContext("2d");
var pts = null, lastT = 0, frames = 0, t0 = performance.now();
var out = cv.captureStream ? cv.captureStream(30) : null;
if (!out) return src;
var res = new MediaStream();
res.__bh = true;
out.getVideoTracks().forEach(function (t) { res.addTrack(t); TMAP[vt.id] = t; });
src.getAudioTracks().forEach(function (t) { res.addTrack(t); });
var stopOrig = vt.stop.bind(vt);
res.getVideoTracks().forEach(function (t) {
var s = t.stop.bind(t);
t.stop = function () { s(); stopOrig(); try { v.remove(); } catch (e) {} alive = false; };
});
var alive = true;
v.play().catch(function () {});
ensureLandmarker();
function frame() {
if (!alive) return;
var w0 = v.videoWidth, h0 = v.videoHeight;
if (w0 && h0 && v.readyState >= 2) {
var sc = Math.min(1, CFG.maxW / w0), w = Math.round(w0 * sc), h = Math.round(h0 * sc);
if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; sm.width = Math.max(2, Math.round(w / 3)); sm.height = Math.max(2, Math.round(h / 3)); }
var face = false, srcEl = v, dpts = null;
if (state.on && landmarker) {
var now = performance.now();
if (now > lastT) {
lastT = now;
try {
var r = landmarker.detectForVideo(v, now);
var p = r && r.faceLandmarks && r.faceLandmarks[0];
if (p) {
if (pts && pts.length === p.length) { for (var i = 0; i < p.length; i++) { pts[i] = { x: pts[i].x * 0.4 + p[i].x * 0.6, y: pts[i].y * 0.4 + p[i].y * 0.6 }; } }
else pts = p.map(function (q) { return { x: q.x, y: q.y }; });
face = true;
} else pts = null;
} catch (e) { pts = null; }
} else face = !!pts;
}
if (face && pts && warpActive()) {
var disp = makeDisp(pts, w, h);
var gc = renderWarp(v, w, h, disp);
if (gc) {
srcEl = gc;
dpts = pts.map(function (q) { var o = disp(q.x * w, q.y * h); return { x: q.x + o[0] / w, y: q.y + o[1] / h }; });
}
}
ctx.drawImage(srcEl, 0, 0, w, h);
state.face = face;
if (face && pts) {
var dp = dpts || pts;
sctx.drawImage(srcEl, 0, 0, sm.width, sm.height);
ctx.save();
ctx.beginPath(); skinPath(ctx, dp, w, h); ctx.clip();
ctx.globalAlpha = CFG.smooth; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
ctx.drawImage(sm, 0, 0, w, h);
ctx.globalAlpha = 1;
ctx.fillStyle = "rgba(255,238,228," + CFG.bright + ")"; ctx.fillRect(0, 0, w, h);
ctx.restore();
[LEYE, REYE, LBROW, RBROW].forEach(function (idx) {
ctx.save(); ctx.beginPath(); pathOf(ctx, dp, idx, w, h); ctx.clip(); ctx.drawImage(srcEl, 0, 0, w, h); ctx.restore();
});
ctx.save(); ctx.beginPath(); pathOf(ctx, dp, LIPS, w, h); pathOf(ctx, dp, LIPIN, w, h);
ctx.clip("evenodd"); ctx.globalCompositeOperation = "multiply";
ctx.fillStyle = "rgba(235,110,135," + CFG.lip + ")"; ctx.fillRect(0, 0, w, h); ctx.restore();
}
frames++;
var t = performance.now();
if (t - t0 > 1000) { state.fps = Math.round(frames * 1000 / (t - t0)); frames = 0; t0 = t; paint(); }
}
if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(frame); else requestAnimationFrame(frame);
}
if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(frame); else requestAnimationFrame(frame);
return res;
}
function sub(t) { return (t && TMAP[t.id]) || t; }
var P = window.RTCPeerConnection;
if (P) {
var oAdd = P.prototype.addTrack;
if (oAdd) P.prototype.addTrack = function (t) { var a = Array.prototype.slice.call(arguments); a[0] = sub(t); return oAdd.apply(this, a); };
var oTr = P.prototype.addTransceiver;
if (oTr) P.prototype.addTransceiver = function (a0) { var a = Array.prototype.slice.call(arguments); if (a0 && typeof a0 !== "string") a[0] = sub(a0); return oTr.apply(this, a); };
var oSt = P.prototype.addStream;
if (oSt) P.prototype.addStream = function (st) {
if (st && st.getVideoTracks && st.getVideoTracks().some(function (t) { return TMAP[t.id]; })) st = new MediaStream(st.getTracks().map(sub));
return oSt.call(this, st);
};
}
if (window.RTCRtpSender && RTCRtpSender.prototype.replaceTrack) {
var oRep = RTCRtpSender.prototype.replaceTrack;
RTCRtpSender.prototype.replaceTrack = function (t) { return oRep.call(this, t ? sub(t) : t); };
}
function adopt() {
var n = 0, vids = document.querySelectorAll("video");
for (var i = 0; i < vids.length; i++) {
var v = vids[i], s = v.srcObject;
if (!s || s.__bh || !s.getVideoTracks) continue;
var vt = s.getVideoTracks()[0];
if (!vt || vt.readyState !== "live" || TMAP[vt.id]) continue;
try { var ns = makeStream(s); v.srcObject = ns; v.play && v.play().catch(function () {}); n++; } catch (e) {}
}
return n;
}
var gate = authCheck().then(function () { if (!allowed) return; var n = adopt(); if (n) { state.msg = "いまのカメラを加工に切替"; paint(); } });
setInterval(authCheck, 30 * 60 * 1000);
md.getUserMedia = function (c) {
if (!c || !c.video) return orig(c);
return orig(c).then(function (s) {
return gate.then(function () {
if (!allowed) return s;
try { return makeStream(s); } catch (e) { state.msg = "エラー(元の映像を使用)"; paint(); return s; }
});
});
};
window.__bihada = { version: VER, toggle: function () { if (allowed) state.on = !state.on; paint(); }, cfg: CFG, state: state };
state.msg = "待機中(配信を開始すると加工されます)"; paint();
})();