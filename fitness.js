var host = document.querySelector('div[style*="max-width:480px"]');
var fitCard = document.createElement("div");
fitCard.style.cssText = "background:#191c22;border:1px solid #2c313a;" +
  "border-radius:20px;padding:14px;margin-top:14px";
host.appendChild(fitCard);

var steps = 0, walkOn = false, lastStep = 0;
try { steps = +localStorage.getItem("ms_stp") || 0; } catch(e){}

var stpBox = document.createElement("div");
stpBox.style.cssText = "padding-bottom:12px;margin-bottom:12px;" +
  "border-bottom:1px solid #2c313a";
fitCard.appendChild(stpBox);

function drawSteps() {
  try { localStorage.setItem("ms_stp", steps); } catch(e){}
  var pct = Math.min(100, Math.round((steps / 10000) * 100));
  var burn = Math.round(steps * 0.04);
  stpBox.innerHTML =
    '<div style="display:flex;justify-content:space-between;' +
    'align-items:center;margin-bottom:6px">' +
    '<b style="color:#e6c78c;font-size:0.9rem">Daily Steps</b>' +
    '<span style="font-size:0.76rem;color:#9cd5c9">' +
    steps + ' / 10,000 (~' + burn + ' kcal)</span></div>' +
    '<div style="background:#282d36;height:8px;border-radius:99px;' +
    'overflow:hidden;margin-bottom:10px">' +
    '<div style="background:linear-gradient(90deg,#9cd5c9,#e6c78c);' +
    'height:100%;width:' + pct + '%;transition:width 0.3s"></div></div>' +
    '<div id="stp-btns" style="display:flex;gap:5px;flex-wrap:wrap"></div>';
  var row = document.getElementById("stp-btns");
  [["1000","+1k"],["2500","+2.5k"],["5000","+5k"]].forEach(function(it) {
  var b = document.createElement("button");
  var val = +it.shift(), lbl = it.pop();
  b.textContent = lbl;
  b.style.cssText = "background:#233330;color:#a7dfd4;border:1px solid " +
    "#354f4a;border-radius:99px;padding:5px 10px;font-size:0.74rem";
  b.onclick = function() { steps += val; drawSteps(); };
  row.appendChild(b);
});
  var wb = document.createElement("button");
  wb.textContent = walkOn ? "Stop Auto" : "Auto Walk";
  wb.style.cssText = "background:" + (walkOn ? "#302a1f;color:#e6c78c;" :
    "#1e2938;color:#bdd7f5;") + "border:1px solid #333842;" +
    "border-radius:99px;padding:5px 10px;font-size:0.74rem";
  wb.onclick = function() { walkOn = !walkOn; drawSteps(); };
  row.appendChild(wb);
  var rb = document.createElement("button");
  rb.textContent = "Reset";
  rb.style.cssText = "background:#2c2523;color:#e6c78c;border:1px solid " +
    "#4d403b;border-radius:99px;padding:5px 9px;font-size:0.74rem";
  rb.onclick = function() { steps = 0; drawSteps(); };
  row.appendChild(rb);
}
window.addEventListener("devicemotion", function(e) {
  if (!walkOn || !e.accelerationIncludingGravity) return;
  var a = e.accelerationIncludingGravity;
  var mag = Math.sqrt(a.x*a.x + a.y*a.y + a.z*a.z);
  var now = Date.now();
  if (mag > 13.5 && (now - lastStep) > 420) {
    lastStep = now;
    steps++;
    drawSteps();
  }
});

var woHead = document.createElement("div");
woHead.style.cssText = "display:flex;justify-content:space-between;" +
  "align-items:center;margin-bottom:8px;gap:6px";
woHead.innerHTML = '<b style="color:#e6c78c;font-size:0.9rem">' +
  'Workout & Cardio</b>';
var woSel = document.createElement("select");
woSel.style.cssText = "padding:6px 10px;font-size:0.75rem;border-radius:99px";
[["fb","2-3x/Wk: Full Body"],
 ["up","Daily: Upper Body"],
 ["lw","Daily: Lower + Core"],
 ["cd","Cardio & Conditioning"]].forEach(function(o) {
  var op = document.createElement("option");
  op.value = o.shift(); op.textContent = o.pop();
    woSel.appendChild(op);
});
woHead.appendChild(woSel);
fitCard.appendChild(woHead);

var woList = document.createElement("div");
fitCard.appendChild(woList);
var PLANS = {
  fb: [
    "Goblet or Barbell Squats — 3 sets x 8-10 reps (90s rest)",
    "Flat Dumbbell/Barbell Press — 3 sets x 8-10 reps (90s rest)",
    "Lat Pulldown or Assisted Pull-Ups — 3 sets x 10-12 reps (75s)",
    "Seated Dumbbell Overhead Press — 3 sets x 10 reps (75s rest)",
    "Romanian Deadlift (RDL) — 3 sets x 10 reps (90s rest)",
    "Forearm Plank — 3 rounds x 40-60 sec (45s rest)"
  ],
  up: [
    "Incline Dumbbell Press — 4 sets x 8-10 reps (90s rest)",
    "Seated Cable Row — 4 sets x 10-12 reps (75s rest)",
    "Dumbbell Lateral Raises — 3 sets x 12-15 reps (60s rest)",
    "Cable Tricep Pushdowns — 3 sets x 12 reps (60s rest)",
    "Dumbbell Bicep Curls — 3 sets x 12 reps (60s rest)"
  ],
  lw: [
    "Barbell Back Squat or Leg Press — 4 sets x 8-10 reps (90s)",
    "Hamstring Leg Curl — 3 sets x 12 reps (75s rest)",
    "Walking Lunges — 3 sets x 10 reps/leg (75s rest)",
    "Standing Calf Raises — 3 sets x 15 reps (45s rest)",
    "Hanging Knee Raises or Crunches — 3 sets x 15 reps (45s)"
  ],
  cd: [
    "Incline Treadmill Brisk Walk — 25-35 min (Zone 2 pace)",
    "Stationary Bike or Elliptical — 20 min steady moderate",
    "HIIT Finisher — 8 rounds: 30s fast sprint / 60s easy walk",
    "Post-Workout Mobility & Stretch — 5 min hips & hamstrings"
  ]
};

function drawWorkout() {
  var list = PLANS[woSel.value] || PLANS.fb;
  woList.innerHTML = "";
  list.forEach(function(txt) {
    var row = document.createElement("label");
    row.style.cssText = "display:flex;align-items:flex-start;gap:8px;" +
      "background:#121417;padding:8px 10px;border-radius:12px;" +
      "margin-bottom:6px;font-size:0.76rem;color:#d6d2c9;cursor:pointer";
    var cb = document.createElement("input");
    cb.type = "checkbox";
    cb.style.cssText = "margin-top:2px;accent-color:#e6c78c";
    cb.onchange = function() {
      row.style.opacity = cb.checked ? "0.5" : "1";
      row.style.textDecoration = cb.checked ? "line-through" : "none";
    };
    var sp = document.createElement("span");
    sp.textContent = txt;
    row.appendChild(cb);
    row.appendChild(sp);
    woList.appendChild(row);
  });
}

woSel.onchange = drawWorkout;
drawSteps();
drawWorkout();
