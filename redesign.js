var wrap = document.querySelector('div[style*="max-width:480px"]');
var h2 = document.querySelector("h2");
var topBtns = h2.querySelector("div");

var coachBtn = Array.from(topBtns.querySelectorAll("button"))
  .find(function(b) { return b.textContent === "Coach"; });
if (coachBtn) {
  coachBtn.id = "top-coach";
  coachBtn.innerHTML = "&#129302; Coach";
  h2.appendChild(coachBtn);
}

var hero = document.getElementById("hero-dash");
var leftCol = document.createElement("div");
leftCol.id = "hero-left";
hero.insertBefore(leftCol, hero.firstChild);

var bg = document.getElementById("bg");
bg.innerHTML = "&#127919; Goals";
bg.className = "pill-dark";
leftCol.appendChild(bg);

var gCard = document.createElement("div");
gCard.id = "goal-mini";
gCard.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:0.72rem">' +
  '<b style="color:#e6c78c">Goal</b><span id="gm-pct" style="color:#94a3b8">0%</span></div>' +
  '<div style="background:#282d36;height:6px;border-radius:99px;margin:5px 0">' +
  '<div id="gm-bar" style="background:#e6c78c;height:100%;width:0%;border-radius:99px"></div></div>' +
  '<div style="display:flex;justify-content:space-between;font-size:0.68rem;color:#94a3b8">' +
  '<span>Target</span><b id="gm-tgt" style="color:#edeae4">1850</b></div>';
leftCol.appendChild(gCard);

var pairRow = document.createElement("div");
pairRow.style.cssText = "display:flex;gap:6px";
var bp = document.getElementById("bp"); bp.textContent = "Plan"; bp.className = "pill-dark";
var bf = document.getElementById("bf"); bf.textContent = "+Food"; bf.className = "pill-mint";
pairRow.appendChild(bp); pairRow.appendChild(bf);
leftCol.appendChild(pairRow);
var macroRow = document.createElement("div");
macroRow.id = "macro-strip";
hero.parentNode.insertBefore(macroRow, hero.nextSibling);
Array.from(hero.children).forEach(function(el) {
  if (el.id !== "hero-left" && el.id !== "cal-ring") macroRow.appendChild(el);
});

var midRow = document.createElement("div");
midRow.id = "mid-row";
macroRow.parentNode.insertBefore(midRow, macroRow.nextSibling);

var icoBox = document.createElement("div");
icoBox.id = "ico-trio";
[["bi","&#9432;","Info"],["bh","&#128203;","Log"],["bs","&#128279;","Share"]].forEach(function(x) {
  var b = document.getElementById(x.shift());
  var ic = x.shift(), lb = x.pop();
  if (b) {
    b.innerHTML = "<span style='font-size:0.95rem'>" + ic + "</span><small>" + lb + "</small>";
    icoBox.appendChild(b);
  }
});
midRow.appendChild(icoBox);
var tip = document.getElementById("tip");
if (tip) midRow.appendChild(tip);

var inp = document.getElementById("in");
var go = document.getElementById("go");
if (inp && go) {
  inp.rows = 1;
  inp.placeholder = "Type food & meal slot...";
  var bar = document.createElement("div");
  bar.id = "input-bar";
  inp.parentNode.insertBefore(bar, inp);
  bar.appendChild(inp);
  go.textContent = "➤";
  bar.appendChild(go);
}
var allDivs = Array.from(wrap.children);
var fitCard = allDivs.find(function(d) { return d.textContent.indexOf("Daily Steps") !== -1; });
var habCard = allDivs.find(function(d) { return d.textContent.indexOf("Daily Hydration") !== -1; });

var drawers = [];

if (fitCard && habCard) {
  var stpDiv = fitCard.children[0];
  var woHead = fitCard.children[1], woBar = fitCard.children[2], woList = fitCard.children[3];
  var woWrap = document.createElement("div");
  woWrap.appendChild(woHead); woWrap.appendChild(woBar); woWrap.appendChild(woList);
  fitCard.appendChild(woWrap);
  var watDiv = habCard.children[0], supDiv = habCard.children[1];

  var tileGrid = document.createElement("div");
  tileGrid.id = "tile-grid";
  fitCard.parentNode.insertBefore(tileGrid, fitCard);

  [["&#128694;","Steps",stpDiv,fitCard],["&#127947;","Workout",woWrap,fitCard],
   ["&#128167;","Hydration",watDiv,habCard],["&#128138;","Supplem...",supDiv,habCard]]
  .forEach(function(t) {
    var ic = t.shift(), lb = t.shift(), sec = t.shift(), par = t.pop();
    sec.style.display = "none";
    drawers.push({sec: sec, par: par});
    var btn = document.createElement("button");
    btn.className = "hab-tile";
    btn.innerHTML = "<span>" + ic + "</span><small>" + lb + "</small>";
    btn.onclick = function() {
      var open = sec.style.display === "block";
      drawers.forEach(function(d) { d.sec.style.display = "none"; d.par.style.display = "none"; });
      if (!open) { sec.style.display = "block"; par.style.display = "block"; }
    };
    tileGrid.appendChild(btn);
  });
  fitCard.style.display = "none";
  habCard.style.display = "none";
}

topBtns.id = "bot-dock";
wrap.appendChild(topBtns);
[["br","&#8634;","Reset"],["cv","&#8645;","ml→g"]].forEach(function(x) {
  var b = document.getElementById(x.shift());
  if (b) b.innerHTML = "<span>" + x.shift() + "</span><small>" + x.pop() + "</small>";
});
Array.from(topBtns.children).forEach(function(el) {
  if (el.textContent === "Guide") el.innerHTML = "<span>&#128214;</span><small>Guide</small>";
  if (el.textContent === "ml→g") el.innerHTML = "<span>&#8645;</span><small>ml→g</small>";
});

var oldD = draw;
draw = function() {
  oldD();
  var c = +document.getElementById("vc").textContent || 0;
  var pct = Math.min(100, Math.round((c / goals.c) * 100));
  document.getElementById("gm-pct").textContent = pct + "%";
  document.getElementById("gm-bar").style.width = pct + "%";
  document.getElementById("gm-tgt").textContent = goals.c;
  var rt = document.getElementById("ring-txt");
  if (rt) rt.innerHTML = "<b>" + (c > 0 ? c : goals.c) +
    "</b><span style='display:block;font-size:0.68rem;color:#94a3b8'>Calories</span>";
  var ls = document.getElementById("ls");
  if (ls && !items.length) {
    ls.innerHTML = "<div style='background:#191c22;border:1px solid #2c313a;" +
      "border-radius:14px;padding:12px;text-align:center;color:#94a3b8;" +
      "font-size:0.76rem'>No meals logged yet — type above or tap + Add</div>";
  }
};
draw();

