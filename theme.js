var grid = document.querySelector('div[style*="grid-template-columns"]');
grid.id = "hero-dash";
var ring = document.createElement("div");
ring.id = "cal-ring";
ring.innerHTML = '<svg viewBox="0 0 120 120">' +
  '<circle cx="60" cy="60" r="50" class="ring-bg"/>' +
  '<circle cx="60" cy="60" r="50" id="ring-fg"/>' +
  '</svg><div id="ring-txt"></div>';
grid.insertBefore(ring, grid.firstChild);

var oldDraw = draw;
draw = function() {
  oldDraw();
  var c = +document.getElementById("vc").textContent || 0;
  var pct = Math.min(100, Math.round((c / goals.c) * 100));
  var off = 314 - (314 * pct) / 100;
  document.getElementById("ring-fg").style.strokeDashoffset = off;
  document.getElementById("ring-txt").innerHTML =
    '<small>Calories</small><b>' + pct + '%</b>' +
    '<span>' + c + ' / ' + goals.c + '</span>';
};
draw();
