document.getElementById("panels").innerHTML =
  '<div id="pg" style="display:none;background:#1e293b;' +
  'padding:10px;border-radius:8px;margin-bottom:10px">' +
  '<div style="display:flex;gap:6px;margin-bottom:6px">' +
  '<select id="sx" style="width:50%;padding:8px;' +
  'background:#0f172a;color:#fff;border:1px solid #334155">' +
  '<option value="m">Male</option>' +
  '<option value="f">Female</option></select>' +
  '<input id="ag" type="number" placeholder="Age" ' +
  'style="width:50%;padding:8px;background:#0f172a;' +
  'color:#fff;border:1px solid #334155"></div>' +
  '<div style="display:flex;gap:6px;margin-bottom:6px">' +
  '<input id="ht" type="number" placeholder="Height cm" ' +
  'style="width:50%;padding:8px;background:#0f172a;' +
  'color:#fff;border:1px solid #334155">' +
  '<input id="wt" type="number" placeholder="Weight kg" ' +
  'style="width:50%;padding:8px;background:#0f172a;' +
  'color:#fff;border:1px solid #334155"></div>' +
  '<div style="display:flex;gap:6px;margin-bottom:6px">' +
  '<select id="ac" style="width:50%;padding:8px;' +
  'background:#0f172a;color:#fff;border:1px solid #334155">' +
  '<option value="1.2">Sedentary</option>' +
  '<option value="1.375">Light</option>' +
  '<option value="1.55" selected>Moderate</option>' +
  '<option value="1.725">Heavy</option></select>' +
  '<select id="gl" style="width:50%;padding:8px;' +
  'background:#0f172a;color:#fff;border:1px solid #334155">' +
  '<option value="-500">Fat Loss</option>' +
  '<option value="0">Maintain</option>' +
  '<option value="300">Muscle Gain</option></select></div>' +
  '<button id="sg" style="width:100%;padding:9px;' +
  'background:#10b981;color:#052e16;font-weight:bold;' +
  'border:0;border-radius:6px">Save My Targets</button></div>';
document.getElementById("panels").innerHTML +=
  '<div id="pp" style="display:none;background:#1e293b;' +
  'padding:10px;border-radius:8px;margin-bottom:10px">' +
  '<div style="display:flex;justify-content:space-between;' +
  'margin-bottom:8px"><b style="color:#10b981">Smart Diet Plan</b>' +
  '<select id="pd" style="padding:5px;background:#0f172a;' +
  'color:#fff;border:1px solid #334155;border-radius:6px">' +
  '<option value="eg">Veg + Eggs</option>' +
  '<option value="vg">Pure Veg</option>' +
  '<option value="nv">Non-Veg</option></select></div>' +
  '<div id="pl"></div></div>' +
  '<div id="pf" style="display:none;background:#1e293b;' +
  'padding:10px;border-radius:8px;margin-bottom:10px">' +
  '<input id="fn" placeholder="Food name" style="width:100%;' +
  'padding:8px;margin-bottom:6px;background:#0f172a;color:#fff;' +
  'border:1px solid #334155;box-sizing:border-box">' +
  '<select id="fu" style="width:100%;padding:8px;' +
  'margin-bottom:6px;background:#0f172a;color:#fff;' +
  'border:1px solid #334155"><option value="p">Per 1 Piece</option>' +
  '<option value="g">Per 100g</option></select>' +
  '<div style="display:flex;gap:6px;margin-bottom:6px">' +
  '<input id="fp" type="number" placeholder="Pro" style="width:33%;' +
  'padding:8px;background:#0f172a;color:#fff;border:1px solid #334155">' +
  '<input id="fc" type="number" placeholder="Carb" style="width:33%;' +
  'padding:8px;background:#0f172a;color:#fff;border:1px solid #334155">' +
  '<input id="ff" type="number" placeholder="Fat" style="width:33%;' +
  'padding:8px;background:#0f172a;color:#fff;border:1px solid #334155">' +
  '</div><button id="sf" style="width:100%;padding:8px;' +
  'background:#10b981;color:#052e16;font-weight:bold;border:0;' +
  'border-radius:6px">Save Food</button></div>';
document.getElementById("panels").innerHTML +=
  '<div id="pi" style="display:none;background:#1e293b;' +
  'padding:10px;border-radius:8px;margin-bottom:10px">' +
  '<b style="color:#10b981;display:block;margin-bottom:6px">' +
  'Nutrition Guide</b><input id="is" placeholder="Search food..." ' +
  'style="width:100%;padding:8px;margin-bottom:8px;background:#0f172a;' +
  'color:#fff;border:1px solid #334155;box-sizing:border-box">' +
  '<div id="il" style="max-height:180px;overflow-y:auto"></div></div>' +
  '<div id="ph" style="display:none;background:#1e293b;' +
  'padding:10px;border-radius:8px;margin-bottom:10px">' +
  '<b style="display:block;margin-bottom:6px">7-Day Log</b>' +
  '<div id="stk" style="display:flex;gap:6px;margin-bottom:8px"></div>' +
  '<div style="display:flex;gap:6px;margin-bottom:8px">' +
  '<input id="mw" type="number" step="0.1" placeholder="Weight kg" ' +
  'style="width:55%;padding:8px;background:#0f172a;color:#fff;' +
  'border:1px solid #334155"><button id="svw" style="width:45%;' +
  'padding:8px;background:#10b981;color:#052e16;font-weight:bold;' +
  'border:0;border-radius:6px">Save Day</button></div>' +
  '<div id="hl" style="max-height:140px;overflow-y:auto"></div></div>';

var items = [], goals = {c:1850, p:130, k:195, f:60};
var combos = [], hist = [];
try {
  var sc = JSON.parse(localStorage.getItem("ms_c") || "{}");
  for (var x in sc) DB[x] = sc[x];
  items = JSON.parse(localStorage.getItem("ms_i") || "[]");
  var sg = JSON.parse(localStorage.getItem("ms_g") || "null");
  if (sg && sg.c) goals = sg;
  combos = JSON.parse(localStorage.getItem("ms_m") || "[]");
  hist = JSON.parse(localStorage.getItem("ms_h") || "[]");
} catch(e) {}
function qty(s) {
  var isG = /\d+(\.\d+)?\s*(g|gm|gms|gram|grams|ml)\b/.test(s);
  var isTb = /\b(tbsp|tablespoon|tablespoons)\b/.test(s);
  if (/\bhalf\b|\b1\/2\b/.test(s)) {
    return {q: isTb ? 1.5 : 0.5, g: false, tb: isTb, rq: 0.5};
  }
  var d = "", on = false;
  for (var i = 0; i < s.length; i++) {
    var ch = s.charAt(i);
    if ((ch >= "0" && ch <= "9") || (ch === "." && on)) {
      d += ch; on = true;
    } else if (on) break;
  }
  var n = parseFloat(d), b = (!isNaN(n) && n > 0) ? n : 1;
  return {q: isTb ? b * 3 : b, g: isG, tb: isTb, rq: b};
}

function logText(raw) {
  var keys = Object.keys(DB).sort(function(a,b){return b.length-a.length;});
  var parts = raw.toLowerCase().split(/,|\band\b|\+|&/), found = 0;
  parts.forEach(function(pt) {
    var cl = pt.trim(); if (!cl) return;
    var pq = qty(cl);
    for (var i = 0; i < keys.length; i++) {
      var key = keys.slice(i, i + 1).toString();
      if (cl.indexOf(key) !== -1) {
        var fd = DB[key], m = pq.q;
        var lbl = (pq.tb ? pq.rq + " tbsp " : pq.q + " x ") + key;
        if (fd.u === "g") {
          var gm = pq.g ? pq.q : pq.q * 100;
          m = gm / 100; lbl = gm + "g " + key;
        }
        items.unshift({
          n: lbl, c: Math.round(fd.c * m),
          p: +(fd.p * m).toFixed(1), k: +(fd.k * m).toFixed(1),
          f: +(fd.f * m).toFixed(1)
        });
        found++; break;
      }
    }
  });
  return found;
}
function drawPlan() {
  var mode = document.getElementById("pd").value;
  var sc = goals.c / 1850;
  var r = Math.max(1, Math.round(2 * sc));
  var rc = Math.max(100, Math.round((150 * sc) / 25) * 25);
  var ch = Math.max(100, Math.round((150 * sc) / 25) * 25);
  var sy = Math.max(40, Math.round((50 * sc) / 10) * 10);
  var pn = Math.max(75, Math.round((100 * sc) / 25) * 25);
  var ew = Math.max(4, Math.round(6 * sc));
  var meals = mode === "eg" ? [
    {t:"Breakfast", txt: ew + " egg white, 2 whole egg, " + r + " jowar roti"},
    {t:"Lunch", txt: "1 dal, " + rc + "g rice, 100g curd, 1 tsp ghee"},
    {t:"Snack", txt: "1 pea protein, 1 banana"},
    {t:"Dinner", txt: sy + "g soya chunks, " + r + " chapati, 1 tsp oil"}
  ] : mode === "vg" ? [
    {t:"Breakfast", txt: "2 besan chilla, 100g curd, 1 tsp ghee"},
    {t:"Lunch", txt: "1 dal, " + rc + "g rice, " + sy + "g soya chunks, 1 tsp oil"},
    {t:"Snack", txt: "1 pea protein, 50g sprouts"},
    {t:"Dinner", txt: pn + "g paneer, " + r + " jowar roti, 1 tsp oil"}
  ] : [
    {t:"Breakfast", txt: "4 egg white, 2 whole egg, " + r + " chapati"},
    {t:"Lunch", txt: ch + "g chicken breast, " + rc + "g rice, 1 tsp ghee"},
    {t:"Snack", txt: "1 whey, 1 banana"},
    {t:"Dinner", txt: ch + "g chicken breast, " + r + " jowar roti, 1 tsp oil"}
  ];
  var box = document.getElementById("pl"); box.innerHTML = "";
  meals.forEach(function(m) {
    var card = document.createElement("div");
    card.style.cssText = "background:#0f172a;padding:8px 10px;" +
      "border-radius:6px;margin-bottom:6px;display:flex;" +
      "justify-content:space-between;align-items:center;gap:8px";
    card.innerHTML = "<div><b style='font-size:0.78rem;color:#10b981'>" +
      m.t + "</b><div style='font-size:0.76rem;color:#cbd5e1'>" +
      m.txt + "</div></div>";
    var btn = document.createElement("button");
    btn.textContent = "+ Log";
    btn.style.cssText = "background:#10b981;color:#052e16;border:0;" +
      "padding:5px 9px;border-radius:6px;font-weight:bold;font-size:0.72rem";
    btn.onclick = function() {
      logText(m.txt); draw();
      document.getElementById("st").textContent = "Logged " + m.t + "!";
    };
    card.appendChild(btn); box.appendChild(card);
  });
}
function draw() {
  try {
    localStorage.setItem("ms_i", JSON.stringify(items));
    localStorage.setItem("ms_g", JSON.stringify(goals));
  } catch(e) {}
  document.getElementById("lc").textContent = "Kcal/" + goals.c;
  document.getElementById("lp").textContent = "Pro/" + goals.p + "g";
  document.getElementById("lk").textContent = "Carb/" + goals.k + "g";
  document.getElementById("lf").textContent = "Fat/" + goals.f + "g";
  var c=0, p=0, k=0, f=0, box=document.getElementById("ls");
  box.innerHTML = "";
  items.forEach(function(it, idx) {
    c += it.c; p += it.p; k += it.k; f += it.f;
    var r = document.createElement("div");
    r.style.cssText = "background:#1e293b;padding:10px;" +
      "border-radius:8px;margin-bottom:6px;display:flex;" +
      "justify-content:space-between;align-items:center";
    r.innerHTML = "<div><b style='text-transform:capitalize'>" + it.n +
      "</b><div style='font-size:0.8rem;color:#94a3b8'>" + it.c +
      " kcal | P:" + it.p + "g | C:" + it.k + "g | F:" + it.f + "g</div></div>";
    var b = document.createElement("button"); b.textContent = "X";
    b.style.cssText = "background:none;border:0;color:#ef4444;font-weight:bold";
    b.onclick = function() { items.splice(idx, 1); draw(); };
    r.appendChild(b); box.appendChild(r);
  });
  document.getElementById("vc").textContent = Math.round(c);
  document.getElementById("vp").textContent = Math.round(p) + "g";
  document.getElementById("vk").textContent = Math.round(k) + "g";
  document.getElementById("vf").textContent = Math.round(f) + "g";
  var rc = Math.round(goals.c - c), rp = Math.round(goals.p - p);
  document.getElementById("tip").textContent = rp <= 0 ?
    "Protein goal hit! " + Math.max(0, rc) + " kcal left." :
    "Need " + rp + "g protein in " + rc + " kcal: try " +
    Math.ceil(rp / 3.6) + " egg whites or " + Math.round((rp / 52) * 100) + "g soya.";
}
function drawInfo(q) {
  var box = document.getElementById("il"); box.innerHTML = "";
  q = (q || "").trim().toLowerCase();
  Object.keys(DB).filter(function(k) { return !q || k.indexOf(q) !== -1; })
  .forEach(function(k) {
    var it = DB[k], d = document.createElement("div");
    d.style.cssText = "background:#0f172a;padding:8px;border-radius:6px;" +
      "margin-bottom:6px;border-left:2px solid #10b981";
    d.innerHTML = "<div style='display:flex;justify-content:space-between'>" +
      "<b style='text-transform:capitalize;font-size:0.84rem'>" + k + "</b>" +
      "<span style='color:#10b981;font-size:0.75rem'>" + it.c + " kcal/" +
      (it.u === "g" ? "100g" : "svg") + "</span></div>" +
      "<div style='font-size:0.74rem;color:#94a3b8'>P:" + it.p + "g | C:" +
      it.k + "g | F:" + it.f + "g</div><div style='font-size:0.73rem;" +
      "color:#cbd5e1'>" + (it.d || "Custom item") + "</div>";
    box.appendChild(d);
  });
}
function drawHist() {
  try { localStorage.setItem("ms_h", JSON.stringify(hist)); } catch(e) {}
  var stk = document.getElementById("stk"); stk.innerHTML = "";
  for (var i = 6; i >= 0; i--) {
    var e = hist.slice(i, i + 1).pop(), d = document.createElement("div");
    var hit = e && e.p >= goals.p * 0.9 && e.c <= goals.c + 100;
    d.style.cssText = "flex:1;padding:6px 2px;border-radius:6px;text-align:center;" +
      "font-size:0.68rem;background:" + (e ? (hit ? "#10b981;color:#052e16;" +
      "font-weight:bold" : "#f59e0b;color:#0f172a") : "#0f172a;color:#64748b");
    d.textContent = e ? e.d.slice(0, 6) : "-"; stk.appendChild(d);
  }
  var hl = document.getElementById("hl"); hl.innerHTML = "";
  hist.forEach(function(h, idx) {
    var r = document.createElement("div");
    r.style.cssText = "display:flex;justify-content:space-between;background:#0f172a;" +
      "padding:6px 8px;border-radius:6px;margin-bottom:4px;font-size:0.76rem";
    r.innerHTML = "<span><b>" + h.d + "</b>" + (h.w ? " (" + h.w + "kg)" : "") +
      ": " + h.c + " kcal | " + h.p + "g P</span>";
    var dl = document.createElement("button"); dl.textContent = "X";
    dl.style.cssText = "background:none;border:0;color:#ef4444;font-weight:bold";
    dl.onclick = function() { hist.splice(idx, 1); drawHist(); };
    r.appendChild(dl); hl.appendChild(r);
  });
}
function drawCombos() {
  try { localStorage.setItem("ms_m", JSON.stringify(combos)); } catch(e) {}
  var box = document.getElementById("cb"); box.innerHTML = "";
  combos.forEach(function(cm, idx) {
    var w = document.createElement("div");
    w.style.cssText = "display:inline-flex;background:#1e293b;" +
      "border:1px solid #334155;border-radius:99px";
    var b = document.createElement("button"); b.textContent = "+ " + cm.name;
    b.style.cssText = "background:none;border:0;color:#f8fafc;padding:5px 9px;font-size:0.75rem";
    b.onclick = function() {
      cm.list.forEach(function(x) { items.unshift({n:x.n, c:x.c, p:x.p, k:x.k, f:x.f}); });
      draw();
    };
    var d = document.createElement("button"); d.textContent = "x";
    d.style.cssText = "background:none;border:0;color:#94a3b8;padding:5px 7px;font-size:0.72rem";
    d.onclick = function() { combos.splice(idx, 1); drawCombos(); };
    w.appendChild(b); w.appendChild(d); box.appendChild(w);
  });
}
["0.5 ","1 ","2 ","50g ","100g ","150g ","1 tsp "].forEach(function(q) {
  var b = document.createElement("button"); b.textContent = q.trim();
  b.style.cssText = "background:#1e293b;color:#cbd5e1;border:1px solid #334155;" +
    "padding:4px 8px;border-radius:6px;font-size:0.74rem";
  b.onclick = function() {
    var bx = document.getElementById("in"), v = bx.value;
    bx.value = v + (v && !/[\s,]$/.test(v) ? ", " : "") + q; bx.focus();
  };
  document.getElementById("qb").appendChild(b);
});
document.getElementById("in").oninput = function() {
  var ac = document.getElementById("ac-box"); ac.innerHTML = "";
  var last = this.value.toLowerCase().split(/,|\band\b|\+|&/).pop().trim().replace(/^[\d.\s]+/, "");
  if (last.length < 2) return;
  Object.keys(DB).filter(function(k) { return k.indexOf(last) !== -1; }).slice(0, 5)
  .forEach(function(m) {
    var p = document.createElement("button"); p.textContent = m;
    p.style.cssText = "background:#334155;color:#10b981;border:0;" +
      "padding:4px 9px;border-radius:99px;font-size:0.75rem";
    p.onclick = function() {
      var bx = document.getElementById("in"), i = bx.value.toLowerCase().lastIndexOf(last);
      if (i !== -1) bx.value = bx.value.slice(0, i) + m + ", ";
      ac.innerHTML = ""; bx.focus();
    };
    ac.appendChild(p);
  });
};
document.getElementById("is").oninput = function() { drawInfo(this.value); };
document.getElementById("pd").onchange = drawPlan;
document.getElementById("go").onclick = function() {
  var st = document.getElementById("st"); st.textContent = "";
  document.getElementById("ac-box").innerHTML = "";
  var inp = document.getElementById("in"), raw = inp.value.trim();
  if (!raw) { st.textContent = "Enter a food."; return; }
  if (!logText(raw)) { st.textContent = "Not in list. Tap + Food!"; return; }
  inp.value = ""; draw();
};
function tog(id) {
  ["pg","pp","pf","pi","ph"].forEach(function(x) {
    var e = document.getElementById(x);
    e.style.display = (x === id && e.style.display === "none") ? "block" : "none";
  });
}
document.getElementById("bg").onclick = function() { tog("pg"); };
document.getElementById("bp").onclick = function() { tog("pp"); drawPlan(); };
document.getElementById("bf").onclick = function() { tog("pf"); };
document.getElementById("bi").onclick = function() { tog("pi"); drawInfo(""); };
document.getElementById("bh").onclick = function() { tog("ph"); drawHist(); };
document.getElementById("br").onclick = function() {
  items = []; try { localStorage.setItem("ms_i", "[]"); } catch(e) {}
  document.getElementById("in").value = "";
  document.getElementById("ac-box").innerHTML = "";
  document.getElementById("st").textContent = "Day reset!"; draw();
};
document.getElementById("svw").onclick = function() {
  var c=0, p=0; items.forEach(function(it) { c += it.c; p += it.p; });
  var w = parseFloat(document.getElementById("mw").value) || 0;
  var d = new Date().toLocaleDateString("en-IN", {day:"numeric", month:"short"});
  hist.unshift({d:d, c:Math.round(c), p:Math.round(p), w:w});
  document.getElementById("mw").value = ""; drawHist();
};
document.getElementById("bc").onclick = function() {
  if (!items.length) return; var n = prompt("Combo name:"); if (!n) return;
  combos.push({name:n.trim(), list:JSON.parse(JSON.stringify(items))}); drawCombos();
};
document.getElementById("bs").onclick = function() {
  var c=0, p=0, k=0, f=0, l=[];
  items.forEach(function(it) {
    c += it.c; p += it.p; k += it.k; f += it.f;
    l.push("- " + it.n + " (" + it.c + " kcal)");
  });
  var m = "Macro Snap:\nCal: " + Math.round(c) + "/" + goals.c +
    "\nPro: " + Math.round(p) + "/" + goals.p + "g\nCarb: " +
    Math.round(k) + "/" + goals.k + "g\nFat: " + Math.round(f) + "/" + goals.f + "g\n\n" + l.join("\n");
  if (navigator.share) navigator.share({title:"Macro Snap", text:m}).catch(function(){});
  else alert(m);
};
document.getElementById("sg").onclick = function() {
  var sx = document.getElementById("sx").value, ag = +document.getElementById("ag").value;
  var ht = +document.getElementById("ht").value, wt = +document.getElementById("wt").value;
  var ac = +document.getElementById("ac").value, gl = +document.getElementById("gl").value;
  if (!ag || !ht || !wt) return;
  var bmr = (10 * wt) + (6.25 * ht) - (5 * ag) + (sx === "m" ? 5 : -161);
  var cal = Math.max(sx === "m" ? 1500 : 1200, Math.round((bmr * ac) + gl));
  var pro = Math.round(wt * 1.8), fat = Math.max(40, Math.round((cal * 0.27) / 9));
  goals = {c:cal, p:pro, k:Math.round(Math.max(100, cal - (pro * 4) - (fat * 9)) / 4), f:fat};
  document.getElementById("pg").style.display = "none"; draw(); drawPlan();
};
document.getElementById("sf").onclick = function() {
  var n = document.getElementById("fn").value.trim().toLowerCase();
  var u = document.getElementById("fu").value, p = +document.getElementById("fp").value || 0;
  var k = +document.getElementById("fc").value || 0, f = +document.getElementById("ff").value || 0;
  if (!n) return;
  DB[n] = {u:u, c:Math.round(p*4 + k*4 + f*9), p:p, k:k, f:f, d:"Custom item"};
  try {
    var sc = JSON.parse(localStorage.getItem("ms_c") || "{}");
    sc[n] = DB[n]; localStorage.setItem("ms_c", JSON.stringify(sc));
  } catch(e) {}
  document.getElementById("fn").value = ""; document.getElementById("fp").value = "";
  document.getElementById("fc").value = ""; document.getElementById("ff").value = "";
  document.getElementById("pf").style.display = "none";
};
drawCombos();
draw();
document.getElementById("st").textContent = "Ready!";
