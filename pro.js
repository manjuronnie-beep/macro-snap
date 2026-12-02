var liftLog = {};
try { liftLog = JSON.parse(localStorage.getItem("ms_lift") || "{}"); } catch(e){}

var restSec = 0, restInt = null;
var tBar = document.createElement("div");
tBar.style.cssText = "display:flex;align-items:center;gap:6px;" +
  "margin-bottom:8px;flex-wrap:wrap";
woHead.parentNode.insertBefore(tBar, woList);

function drawTimer() {
  tBar.innerHTML = '<span style="font-size:0.74rem;color:#b8b4aa">' +
    'Rest Timer:</span>';
  [[60,"60s"],[90,"90s"]].forEach(function(it) {
    var s = +it.shift(), lbl = it.pop();
    var b = document.createElement("button");
    b.textContent = lbl;
    b.style.cssText = "background:#233330;color:#a7dfd4;" +
      "border:1px solid #354f4a;border-radius:99px;" +
      "padding:4px 10px;font-size:0.72rem";
    b.onclick = function() {
      clearInterval(restInt); restSec = s; drawTimer();
      restInt = setInterval(function() {
        restSec--;
        if (restSec <= 0) {
          clearInterval(restInt); restSec = 0;
          if (navigator.vibrate) navigator.vibrate([300,150,300]);
        }
        drawTimer();
      }, 1000);
    };
    tBar.appendChild(b);
  });
  if (restSec > 0) {
    var badge = document.createElement("b");
    badge.textContent = restSec + "s left";
    badge.style.cssText = "color:#e6c78c;font-size:0.78rem;margin-left:4px";
    tBar.appendChild(badge);
    var stop = document.createElement("button");
    stop.textContent = "Stop";
    stop.style.cssText = "background:#2c2523;color:#e6c78c;" +
      "border:1px solid #4d403b;border-radius:99px;" +
      "padding:3px 8px;font-size:0.7rem";
    stop.onclick = function() { clearInterval(restInt); restSec = 0; drawTimer(); };
    tBar.appendChild(stop);
  }
}
drawTimer();
var origWo = drawWorkout;
drawWorkout = function() {
  origWo();
  woList.querySelectorAll("label").forEach(function(row) {
    var name = row.querySelector("span").textContent.split("—")[0].trim();
    var box = document.createElement("input");
    box.placeholder = "kg x reps";
    box.value = liftLog[name] || "";
    box.style.cssText = "width:76px;padding:4px 6px;font-size:0.7rem;" +
      "margin-left:auto;text-align:center;border-radius:8px";
    box.onclick = function(e) { e.preventDefault(); };
    box.onchange = function() {
      liftLog[name] = box.value.trim();
      localStorage.setItem("ms_lift", JSON.stringify(liftLog));
    };
    row.appendChild(box);
  });
};
drawWorkout();

var bakRow = document.createElement("div");
bakRow.style.cssText = "display:flex;gap:6px;margin-top:8px;" +
  "padding-top:8px;border-top:1px solid #2c313a";
var expB = document.createElement("button");
expB.textContent = "Backup Data";
expB.style.cssText = "flex:1;padding:7px;background:#1e2938;" +
  "color:#bdd7f5;border:1px solid #334155;border-radius:99px;font-size:0.74rem";
expB.onclick = function() {
  var data = JSON.stringify({
    c: localStorage.getItem("ms_c"), g: localStorage.getItem("ms_g"),
    m: localStorage.getItem("ms_m"), h: localStorage.getItem("ms_h"),
    l: localStorage.getItem("ms_lift")
  });
  if (navigator.share) navigator.share({title:"Macro Snap Backup", text:data}).catch(function(){});
  else if (navigator.clipboard) { navigator.clipboard.writeText(data); alert("Backup copied!"); }
  else prompt("Copy backup:", data);
};
var impB = document.createElement("button");
impB.textContent = "Restore Data";
impB.style.cssText = "flex:1;padding:7px;background:#2c2523;" +
  "color:#e6c78c;border:1px solid #4d403b;border-radius:99px;font-size:0.74rem";
impB.onclick = function() {
  var raw = prompt("Paste backup code:");
  if (!raw) return;
  try {
    var d = JSON.parse(raw);
    if (d.c) localStorage.setItem("ms_c", d.c);
    if (d.g) localStorage.setItem("ms_g", d.g);
    if (d.m) localStorage.setItem("ms_m", d.m);
    if (d.h) localStorage.setItem("ms_h", d.h);
    if (d.l) localStorage.setItem("ms_lift", d.l);
    alert("Restored! Reopening..."); location.reload();
  } catch(e) { alert("Invalid backup code."); }
};
bakRow.appendChild(expB); bakRow.appendChild(impB);
ph.appendChild(bakRow);
var tipBox = document.getElementById("tip");
var gapDraw = draw;
draw = function() {
  gapDraw();
  var c = +document.getElementById("vc").textContent || 0;
  var p = parseFloat(document.getElementById("vp").textContent) || 0;
  var rc = Math.round(goals.c - c);
  var rp = Math.round(goals.p - p);
  tipBox.innerHTML = "";
  var msg = document.createElement("div");
  msg.style.cssText = "display:flex;justify-content:space-between;" +
    "align-items:center;gap:8px;font-size:0.78rem";
  var sug = "", label = "";
  if (rc <= 80 && rp <= 5) {
    label = "Daily targets complete! (" + Math.max(0, rc) + " kcal left)";
  } else if (rp > 10) {
    var ew = Math.min(8, Math.ceil(rp / 3.6));
    var rt = Math.max(0, Math.min(3, Math.floor((rc - ew * 17) / 115)));
    sug = ew + " egg white" + (rt > 0 ? ", " + rt + " jowar roti" : "");
    label = "Gap: " + rp + "g P & " + rc + " kcal → Try " + sug;
  } else {
    var r2 = Math.max(1, Math.min(3, Math.round(rc / 160)));
    sug = r2 + " jowar roti, 1 tsp ghee";
    label = "Protein hit! Fill " + rc + " kcal → Try " + sug;
  }
  var sp = document.createElement("span");
  sp.textContent = label;
  msg.appendChild(sp);
  if (sug) {
    var b = document.createElement("button");
    b.textContent = "+ Add";
    b.style.cssText = "background:#233330;color:#a7dfd4;border:1px solid " +
      "#354f4a;border-radius:99px;padding:4px 10px;font-size:0.72rem;white-space:nowrap";
    b.onclick = function() { logText(sug); draw(); };
    msg.appendChild(b);
  }
  tipBox.appendChild(msg);
};
draw();
var tBox = document.getElementById("in") || document.querySelector("textarea");
var sugBar = document.createElement("div");
sugBar.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:6px 0";
tBox.parentNode.insertBefore(sugBar, tBox);

function runAuto() {
  sugBar.innerHTML = "";
  var seg = tBox.value.toLowerCase().split(/,|\band\b|\+|&/).pop();
  var q = seg.trim().replace(/^[\d.\s]+(g|gm|gms|ml)?\s*/i, "");
  if (q.length < 2) return;
  Object.keys(DB).filter(function(k) {
    return k.indexOf(q) !== -1;
  }).sort(function(a, b) {
    return (a.indexOf(q) === 0 ? -1 : 1) - (b.indexOf(q) === 0 ? -1 : 1);
  }).slice(0, 6).forEach(function(m) {
    var p = document.createElement("button");
    p.type = "button"; p.textContent = m;
    p.style.cssText = "background:#233330;color:#a7dfd4;border:1px solid " +
      "#354f4a;border-radius:99px;padding:5px 11px;font-size:0.75rem";
    p.onclick = function() {
      var v = tBox.value, i = v.toLowerCase().lastIndexOf(q);
      if (i !== -1) tBox.value = v.slice(0, i) + m + ", ";
      sugBar.innerHTML = ""; tBox.focus();
    };
    sugBar.appendChild(p);
  });
}
tBox.addEventListener("input", runAuto);
tBox.addEventListener("keyup", runAuto);
var cvBox = document.createElement("div");
cvBox.style.cssText = "display:none;background:#191c22;border:1px solid " +
  "#2c313a;border-radius:18px;padding:12px;margin-bottom:10px";
document.getElementById("panels").appendChild(cvBox);

var cvBtn = document.createElement("button");
cvBtn.textContent = "ml→g";
cvBtn.style.cssText = "background:#1c2026;color:#9cd5c9;border:1px solid " +
  "#333842;border-radius:99px;padding:6px 10px;font-size:0.74rem";
cvBtn.onclick = function() {
  cvBox.style.display = cvBox.style.display === "none" ? "block" : "none";
};
document.querySelector("h2 div").appendChild(cvBtn);

var DENS = [
  ["milk", 1.03, "Milk (1.03 g/ml)"],
  ["curd", 1.04, "Curd / Dahi (1.04 g/ml)"],
  ["ghee", 0.91, "Ghee (0.91 g/ml)"],
  ["oil", 0.92, "Cooking Oil (0.92 g/ml)"],
  ["honey", 1.42, "Honey (1.42 g/ml)"],
  ["skimmed milk powder", 0.56, "Skimmed Milk Powder (0.56 g/ml)"],
  ["oats", 0.42, "Rolled Oats (0.42 g/ml)"],
  ["rice", 0.85, "Uncooked Rice (0.85 g/ml)"],
  ["whey", 0.45, "Whey / Pea Protein (0.45 g/ml)"]
];
cvBox.innerHTML = '<b style="color:#e6c78c;font-size:0.86rem">ml to Grams Converter</b>' +
  '<div style="display:flex;gap:6px;margin:8px 0">' +
  '<input id="cv-ml" type="number" placeholder="ml" style="width:32%;padding:8px">' +
  '<select id="cv-it" style="width:68%;padding:8px"></select></div>' +
  '<div style="display:flex;justify-content:space-between;align-items:center">' +
  '<b id="cv-res" style="color:#9cd5c9;font-size:0.86rem">0 ml = 0g</b>' +
  '<button id="cv-log" style="background:#233330;color:#a7dfd4;border:1px solid ' +
  '#354f4a;border-radius:99px;padding:6px 12px;font-size:0.74rem">+ Log Grams</button></div>';

var cvSel = document.getElementById("cv-it");
DENS.forEach(function(d) {
  var op = document.createElement("option");
  op.value = d.join("|"); op.textContent = d.pop();
  cvSel.appendChild(op);
});
function calcCv() {
  var ml = +document.getElementById("cv-ml").value || 0;
  var p = cvSel.value.split("|"), gm = Math.round(ml * (+p.pop()));
  document.getElementById("cv-res").textContent = ml + " ml = " + gm + "g (" + p.pop() + ")";
  return {gm: gm, key: cvSel.value.split("|").shift()};
}
document.getElementById("cv-ml").oninput = calcCv;
cvSel.onchange = calcCv;
document.getElementById("cv-log").onclick = function() {
  var r = calcCv();
  if (r.gm > 0) { logText(r.gm + "g " + r.key); draw(); cvBox.style.display = "none"; }
};

