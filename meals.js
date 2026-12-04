var SLOTS = ["Pre-Workout", "Post-Workout", "Breakfast",
  "Lunch", "Snacks", "Dinner"];
var hr = new Date().getHours();
var curMeal = hr < 8 ? "Pre-Workout" : hr < 11 ? "Breakfast" :
  hr < 15 ? "Lunch" : hr < 19 ? "Snacks" : "Dinner";
var showDrop = false;
var mBar = document.createElement("div");
mBar.style.cssText = "display:flex;gap:5px;flex-wrap:wrap;" +
  "margin:8px 0 6px";
var anchor = document.getElementById("input-bar") || document.getElementById("go");
anchor.parentNode.insertBefore(mBar, anchor.nextSibling);
var lsBox = document.getElementById("ls");
if (lsBox) mBar.parentNode.insertBefore(lsBox, mBar.nextSibling);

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
var baseDraw = draw;
draw = function() {
  baseDraw();
  var groups = {};
  SLOTS.forEach(function(s) { groups[s] = []; });
  items.forEach(function(it, idx) {
    var m = it.m && groups[it.m] ? it.m : "Breakfast";
    groups[m].push({it: it, idx: idx});
  });

  mBar.innerHTML = "";
  SLOTS.forEach(function(s) {
    var list = groups[s], sc = 0;
    list.forEach(function(x) { sc += x.it.c; });
    var on = s === curMeal;
    var b = document.createElement("button");
    b.type = "button";
    b.innerHTML = s + (list.length ? " <b style='color:#9cd5c9'>(" +
      list.length + " · " + Math.round(sc) + ")</b>" : "");
    b.style.cssText = "border-radius:99px;padding:5px 10px;" +
      "font-size:0.72rem;border:1px solid " + (on ?
      "#e6c78c;background:#302a1f;color:#e6c78c;font-weight:bold" :
      "#333842;background:#191c22;color:#b8b4aa");
    b.onclick = function() {
      showDrop = (curMeal === s) ? !showDrop : (list.length > 0);
      curMeal = s;
      draw();
    };
    mBar.appendChild(b);
  });

  var box = document.getElementById("ls");
  box.innerHTML = "";
  var activeList = groups[curMeal] || [];
  if (showDrop && activeList.length) {
    var sp = 0, sc2 = 0;
    activeList.forEach(function(x) { sc2 += x.it.c; sp += x.it.p; });
    var card = document.createElement("div");
    card.style.cssText = "background:#191c22;border:1px solid #354f4a;" +
      "border-radius:14px;padding:9px 12px;margin:6px 0";
    var hd = document.createElement("div");
    hd.style.cssText = "display:flex;justify-content:space-between;" +
      "border-bottom:1px solid #2c313a;padding-bottom:5px;margin-bottom:5px;font-size:0.78rem";
    hd.innerHTML = "<b style='color:#e6c78c'>" + curMeal + "</b>" +
      "<span style='color:#9cd5c9'>" + Math.round(sc2) + " kcal | " +
      sp.toFixed(1) + "g P</span>";
    card.appendChild(hd);
    activeList.forEach(function(x) {
      var r = document.createElement("div");
      r.style.cssText = "display:flex;justify-content:space-between;" +
        "align-items:center;padding:3px 0;font-size:0.74rem";
      r.innerHTML = "<span><b style='text-transform:capitalize'>" + x.it.n +
        "</b> <span style='color:#94a3b8'>(" + x.it.c + " kcal | " +
        x.it.p + "g P)</span></span>";
      var del = document.createElement("button");
      del.textContent = "X";
      del.style.cssText = "background:none;border:0;color:#ef4444;font-weight:bold;padding:2px 6px";
      del.onclick = function() { items.splice(x.idx, 1); draw(); };
      r.appendChild(del); card.appendChild(r);
    });
    box.appendChild(card);
  }
};
draw();
