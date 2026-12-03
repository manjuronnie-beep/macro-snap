var h2 = document.querySelector("h2");
var topBtns = h2.querySelector("div");
topBtns.id = "dock-bar";
document.querySelector('div[style*="max-width:480px"]').appendChild(topBtns);

var coachBtn = Array.from(topBtns.querySelectorAll("button"))
  .find(function(b) { return b.textContent === "Coach"; });
if (coachBtn) {
  coachBtn.id = "top-coach";
  h2.appendChild(coachBtn);
}

var hero = document.getElementById("hero-dash");
var leftCol = document.createElement("div");
leftCol.id = "hero-left";
hero.insertBefore(leftCol, hero.firstChild);

["bg", "bp", "bf"].forEach(function(id) {
  var b = document.getElementById(id);
  if (b) {
    b.className = "hero-pill";
    leftCol.appendChild(b);
  }
});
var macroRow = document.createElement("div");
macroRow.id = "macro-strip";
hero.parentNode.insertBefore(macroRow, hero.nextSibling);

Array.from(hero.children).forEach(function(el) {
  if (el.id !== "hero-left" && el.id !== "cal-ring") {
    macroRow.appendChild(el);
  }
});

var gap = document.getElementById("tip");
var inp = document.getElementById("in");
var go = document.getElementById("go");
if (inp && go) {
  inp.rows = 1;
  inp.placeholder = "Type food (e.g., 2 jowar roti, 6 egg white)...";
  var bar = document.createElement("div");
  bar.id = "input-bar";
  inp.parentNode.insertBefore(bar, inp);
  bar.appendChild(inp);
  go.textContent = "➤";
  bar.appendChild(go);
}
