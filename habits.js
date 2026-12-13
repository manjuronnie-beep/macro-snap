var extraFoods = {
       "toor dal fry": {u:"p", c:222, p:10.5, k:28.5, f:7.2},
  "dal fry": {u:"p", c:222, p:10.5, k:28.5, f:7.2},
  "moong dal fry": {u:"p", c:207, p:10.8, k:27.8, f:5.7},
  "kabuli chana masala": {u:"p", c:278, p:12.8, k:36.0, f:9.3},
  "chana masala": {u:"p", c:278, p:12.8, k:36.0, f:9.3},
  "kala chana masala": {u:"p", c:267, p:12.9, k:35.3, f:8.3},
  "rajma masala": {u:"p", c:252, p:12.3, k:33.8, f:7.5},
     
     "avalakki": {u:"p", c:250, p:4, k:45, f:6},
  "churmuri": {u:"g", c:365, p:7.5, k:72, f:5},
  "chivda": {u:"g", c:490, p:9, k:56, f:25},
  "kabuli chana": {u:"g", c:164, p:8.9, k:27, f:2.6},
  "green moong": {u:"g", c:105, p:7, k:19, f:0.4},
  "toor dal": {u:"g", c:118, p:7.2, k:20, f:1.2},
  "masoor dal": {u:"g", c:116, p:9, k:20, f:0.4},
  "urad dal": {u:"g", c:115, p:7.8, k:19, f:0.6},
  "sprouts": {u:"g", c:95, p:7.5, k:15, f:0.5},
  "kala chana": {u:"g", c:164, p:8.9, k:27, f:2.6},
  "rajma": {u:"g", c:140, p:8.7, k:25, f:0.5},
   
   "milk": {u:"g", c:62, p:3.2, k:4.8, f:3.3},
  "cow milk": {u:"g", c:62, p:3.2, k:4.8, f:3.3},
  "buffalo milk": {u:"g", c:97, p:3.7, k:5.2, f:6.9},
  
  "masala dosa": {u:"p", c:385, p:6.5, k:58, f:14},
  "puri bhaji": {u:"p", c:420, p:7, k:54, f:19},
  "chicken biryani": {u:"g", c:165, p:11, k:20, f:4.5},
  "veg biryani": {u:"g", c:140, p:3.5, k:23, f:3.8},
  "tandoori chicken": {u:"p", c:180, p:26, k:2, f:7},
  "butter chicken": {u:"g", c:185, p:14, k:6, f:12},
  "naan": {u:"p", c:260, p:7, k:45, f:5},
  "gulab jamun": {u:"p", c:150, p:2, k:22, f:6},
  "rasmalai": {u:"p", c:180, p:4, k:24, f:7.5},
    "peanut butter": {u:"p", c:94, p:4, k:3, f:8},
  "almonds": {u:"g", c:579, p:21, k:22, f:50},
  "cashews": {u:"g", c:553, p:18, k:30, f:44},
  "walnuts": {u:"g", c:654, p:15, k:14, f:65},
  "dates": {u:"p", c:23, p:0.2, k:6, f:0},
  "raisins": {u:"g", c:299, p:3, k:79, f:0.5},
  "chia seeds": {u:"g", c:486, p:17, k:42, f:31},
  "flax seeds": {u:"g", c:534, p:18, k:29, f:42},
  "tofu": {u:"g", c:144, p:17, k:3, f:8},
  "kala chana": {u:"g", c:164, p:8.9, k:27, f:2.6},
  "rajma": {u:"g", c:140, p:8.7, k:25, f:0.5},
  "chole": {u:"g", c:164, p:8.9, k:27, f:2.6},
  "moong dal": {u:"g", c:105, p:7, k:19, f:0.4},
  "bajra roti": {u:"p", c:120, p:3.5, k:24, f:1.2},
  "ragi roti": {u:"p", c:110, p:2.6, k:23, f:0.8},
  "akki rotti": {u:"p", c:135, p:2.5, k:28, f:1.5},
  "bisi bele bath": {u:"g", c:145, p:4.5, k:22, f:4.2},
  "curd rice": {u:"g", c:125, p:3.2, k:20, f:3.5},
  "vada": {u:"p", c:145, p:3.5, k:16, f:7.5},
  "uttapam": {u:"p", c:185, p:4.5, k:32, f:4},
  "paratha": {u:"p", c:210, p:4.5, k:30, f:8},
  "aloo paratha": {u:"p", c:260, p:5.5, k:38, f:9.5},
  "paneer paratha": {u:"p", c:310, p:11, k:34, f:14},
  "brown bread": {u:"p", c:75, p:3, k:14, f:0.9},
  "white bread": {u:"p", c:70, p:2.2, k:13, f:0.8},
  "cheese slice": {u:"p", c:60, p:3.5, k:0.5, f:5},
  "butter": {u:"p", c:36, p:0, k:0, f:4},
  "honey": {u:"p", c:21, p:0, k:5.8, f:0},
  "jaggery": {u:"g", c:383, p:0.4, k:98, f:0.1},
  "tea": {u:"p", c:65, p:1.8, k:9, f:2.2},
  "coffee": {u:"p", c:75, p:2.2, k:10, f:2.5},
  "black coffee": {u:"p", c:5, p:0.3, k:0, f:0}
  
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
         var remMins = +localStorage.getItem("ms_wrem") || 0;
  var mb = document.createElement("button");
  mb.textContent = remMins ? ("🔔 Every " + remMins + "m") : "🔕 Remind Off";
  mb.style.cssText = "background:" + (remMins ? "#233330;color:#a7dfd4;" :
    "#191c22;color:#94a3b8;") + "border:1px solid #354f4a;" +
    "border-radius:99px;padding:5px 10px;font-size:0.72rem;margin-left:auto";
  mb.onclick = function() {
    var nxt = remMins === 0 ? 45 : remMins === 45 ? 60 : remMins === 60 ? 90 : 0;
    localStorage.setItem("ms_wrem", nxt);
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
    drawWater();
  };
  row.appendChild(mb);

  var hTile = Array.from(document.querySelectorAll(".hab-tile small"))
    .find(function(el) { return el.textContent.indexOf("Hydr") !== -1 || el.textContent.indexOf("L") !== -1; });
  if (hTile) hTile.textContent = (water / 1000).toFixed(2) + " / 3L";
       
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
setInterval(function() {
  var mins = +localStorage.getItem("ms_wrem") || 0;
  if (!mins || water >= 3000) return;
  var last = +localStorage.getItem("ms_wlast") || 0;
  if (Date.now() - last >= mins * 60000) {
    localStorage.setItem("ms_wlast", Date.now());
    if (navigator.vibrate) navigator.vibrate([250, 120, 250]);
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Macro Snap Hydration", {
        body: "Time for 250ml water! (" + water + " / 3000 ml today)"
      });
    } else if (confirm("Hydration Reminder: Drink 250ml water now? (" + water + "/3000 ml)")) {
      water += 250; drawWater();
    }
  }
}, 60000);
