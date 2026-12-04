var SLOTS = ["Pre-Workout", "Post-Workout", "Breakfast",
  "Lunch", "Snacks", "Dinner"];
var hr = new Date().getHours();
var curMeal = hr < 8 ? "Pre-Workout" : hr < 11 ? "Breakfast" :
  hr < 15 ? "Lunch" : hr < 19 ? "Snacks" : "Dinner";

var mBar = document.createElement("div");
mBar.style.cssText = "display:flex;gap:5px;flex-wrap:wrap;" +
  "margin:8px 0 6px";
var goBtn = document.getElementById("go");
goBtn.parentNode.insertBefore(mBar, goBtn);

function drawMealBar() {
  mBar.innerHTML = "";
  SLOTS.forEach(function(s) {
    var on = s === curMeal;
    var b = document.createElement("button");
    b.type = "button"; b.textContent = s;
    b.style.cssText = "border-radius:99px;padding:4px 10px;" +
      "font-size:0.72rem;border:1px solid " + (on ?
      "#e6c78c;background:#302a1f;color:#e6c78c;font-weight:bold" :
      "#333842;background:#191c22;color:#b8b4aa");
    b.onclick = function() { curMeal = s; drawMealBar(); };
    mBar.appendChild(b);
  });
}
drawMealBar();

var oldLog = logText;
logText = function(raw) {
  var prev = items.length;
  var res = oldLog(raw);
  var added = items.length - prev;
  for (var i = 0; i < added; i++) {
    items[i].m = curMeal;
  }
  return res;
};
var openSlots = {};
var baseDraw = draw;
draw = function() {
  baseDraw();
  var box = document.getElementById("ls");
  if (!items.length) return;
  box.innerHTML = "";
  var groups = {};
  SLOTS.forEach(function(s) { groups[s] = []; });
  items.forEach(function(it, idx) {
    var m = it.m && groups[it.m] ? it.m : "Breakfast";
    groups[m].push({it: it, idx: idx});
  });
  SLOTS.forEach(function(s) {
    if (!groups[s].length) return;
    var sc = 0, sp = 0;
    groups[s].forEach(function(x) { sc += x.it.c; sp += x.it.p; });
    var isOpen = !!openSlots[s];
    var card = document.createElement("div");
    card.style.cssText = "background:#191c22;border:1px solid " +
      "#2c313a;border-radius:14px;padding:9px 12px;margin-bottom:6px";
    var hd = document.createElement("div");
    hd.style.cssText = "display:flex;justify-content:space-between;" +
      "align-items:center;font-size:0.8rem;cursor:pointer;" +
      (isOpen ? "border-bottom:1px solid #2c313a;padding-bottom:6px;margin-bottom:6px" : "");
    hd.innerHTML = "<b style='color:#e6c78c'>" + s + " <small style='color:#94a3b8'>(" +
      groups[s].length + ")</small></b><span style='color:#9cd5c9'>" +
      Math.round(sc) + " kcal | " + sp.toFixed(1) + "g P " + (isOpen ? "▴" : "▾") + "</span>";
    hd.onclick = function() { openSlots[s] = !isOpen; draw(); };
    card.appendChild(hd);
    if (isOpen) {
      groups[s].forEach(function(x) {
        var r = document.createElement("div");
        r.style.cssText = "display:flex;justify-content:space-between;" +
          "align-items:center;padding:4px 0;font-size:0.75rem";
        r.innerHTML = "<span><b style='text-transform:capitalize'>" +
          x.it.n + "</b> <span style='color:#94a3b8'>(" + x.it.c +
          " kcal | " + x.it.p + "g P)</span></span>";
        var del = document.createElement("button");
        del.textContent = "X";
        del.style.cssText = "background:none;border:0;color:#ef4444;" +
          "font-weight:bold;padding:2px 6px";
        del.onclick = function() { items.splice(x.idx, 1); draw(); };
        r.appendChild(del); card.appendChild(r);
      });
    }
    box.appendChild(card);
  });
};
draw();
