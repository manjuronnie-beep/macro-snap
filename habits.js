var extraFoods = {
  "masala dosa": {u:"p", c:385, p:6.5, k:58, f:14},
  "puri bhaji": {u:"p", c:420, p:7, k:54, f:19},
  "chicken biryani": {u:"g", c:165, p:11, k:20, f:4.5},
  "veg biryani": {u:"g", c:140, p:3.5, k:23, f:3.8},
  "tandoori chicken": {u:"p", c:180, p:26, k:2, f:7},
  "butter chicken": {u:"g", c:185, p:14, k:6, f:12},
  "naan": {u:"p", c:260, p:7, k:45, f:5},
  "gulab jamun": {u:"p", c:150, p:2, k:22, f:6},
  "rasmalai": {u:"p", c:180, p:4, k:24, f:7.5}
};
for (var k in extraFoods) {
  if (!DB[k]) DB[k] = extraFoods[k];
}

var todayStr = new Date().toDateString();
var savedDay = localStorage.getItem("ms_day");
if (savedDay && savedDay !== todayStr) {
  if (items.length > 0) {
    var yc = 0, yp = 0;
    items.forEach(function(it) { yc += it.c; yp += it.p; });
    var h = JSON.parse(localStorage.getItem("ms_h") || "[]");
    h.unshift({d: savedDay.slice(4, 10), c: Math.round(yc), p: Math.round(yp), w: 0});
    localStorage.setItem("ms_h", JSON.stringify(h));
  }
  items = [];
  localStorage.setItem("ms_i", "[]");
  localStorage.setItem("ms_stp", "0");
  localStorage.setItem("ms_wat", "0");
  localStorage.setItem("ms_sup", "{}");
  if (typeof draw === "function") draw();
}
localStorage.setItem("ms_day", todayStr);
var water = +localStorage.getItem("ms_wat") || 0;
var sups = {};
try { sups = JSON.parse(localStorage.getItem("ms_sup") || "{}"); } catch(e){}

var hHost = document.querySelector('div[style*="max-width:480px"]');
var hCard = document.createElement("div");
hCard.style.cssText = "background:#191c22;border:1px solid #2c313a;" +
  "border-radius:20px;padding:14px;margin-top:14px";
hHost.appendChild(hCard);

var watBox = document.createElement("div");
watBox.style.cssText = "padding-bottom:12px;margin-bottom:12px;" +
  "border-bottom:1px solid #2c313a";
hCard.appendChild(watBox);

function drawWater() {
  localStorage.setItem("ms_wat", water);
  var pct = Math.min(100, Math.round((water / 3000) * 100));
  watBox.innerHTML =
    '<div style="display:flex;justify-content:space-between;' +
    'align-items:center;margin-bottom:6px">' +
    '<b style="color:#bdd7f5;font-size:0.9rem">Daily Hydration</b>' +
    '<span style="font-size:0.76rem;color:#9cd5c9">' +
    water + ' / 3,000 ml</span></div>' +
    '<div style="background:#282d36;height:8px;border-radius:99px;' +
    'overflow:hidden;margin-bottom:10px">' +
    '<div style="background:linear-gradient(90deg,#60a5fa,#9cd5c9);' +
    'height:100%;width:' + pct + '%;transition:width 0.3s"></div></div>' +
    '<div id="wat-btns" style="display:flex;gap:6px"></div>';
  var row = document.getElementById("wat-btns");
  [["250","+250ml"],["500","+500ml"]].forEach(function(it) {
    var b = document.createElement("button");
    var ml = +it.shift(); b.textContent = it.pop();
    b.style.cssText = "background:#1e2938;color:#bdd7f5;border:1px solid " +
      "#334155;border-radius:99px;padding:5px 12px;font-size:0.74rem";
    b.onclick = function() { water += ml; drawWater(); };
    row.appendChild(b);
  });
  var rb = document.createElement("button");
  rb.textContent = "Reset";
  rb.style.cssText = "background:#2c2523;color:#e6c78c;border:1px solid " +
    "#4d403b;border-radius:99px;padding:5px 10px;font-size:0.74rem";
  rb.onclick = function() { water = 0; drawWater(); };
  row.appendChild(rb);
}
var supBox = document.createElement("div");
hCard.appendChild(supBox);

function drawSups() {
  localStorage.setItem("ms_sup", JSON.stringify(sups));
  supBox.innerHTML =
    '<b style="color:#e6c78c;font-size:0.86rem;display:block;' +
    'margin-bottom:8px">Daily Supplements</b>' +
    '<div id="sup-row" style="display:flex;gap:6px;flex-wrap:wrap"></div>';
  var row = document.getElementById("sup-row");
  ["Creatine 5g", "Omega-3", "Multivitamin"].forEach(function(name) {
    var on = !!sups[name];
    var b = document.createElement("button");
    b.textContent = (on ? "✓ " : "+ ") + name;
    b.style.cssText = "background:" + (on ? "#233330;color:#a7dfd4;" +
      "border:1px solid #354f4a;" : "#121417;color:#b8b4aa;" +
      "border:1px solid #2c313a;") + "border-radius:99px;" +
      "padding:6px 12px;font-size:0.74rem";
    b.onclick = function() { sups[name] = !on; drawSups(); };
    row.appendChild(b);
  });
}

drawWater();
drawSups();
