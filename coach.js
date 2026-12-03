var cBox = document.createElement("div");
cBox.style.cssText = "display:none;background:#191c22;" +
  "border:1px solid #354f4a;border-radius:18px;" +
  "padding:12px;margin-bottom:10px";
document.getElementById("panels").appendChild(cBox);

var cBtn = document.createElement("button");
cBtn.textContent = "Coach";
cBtn.style.cssText = "background:#233330;color:#a7dfd4;" +
  "border:1px solid #354f4a;border-radius:99px;" +
  "padding:6px 11px;font-size:0.74rem;font-weight:bold";
cBtn.onclick = function() {
  var s = cBox.style.display;
  cBox.style.display = s === "none" ? "block" : "none";
};
document.querySelector("h2 div").appendChild(cBtn);

var cLog = document.createElement("div");
cLog.style.cssText = "max-height:170px;overflow-y:auto;" +
  "background:#121417;border-radius:12px;padding:8px;" +
  "margin-bottom:8px;font-size:0.76rem";
cBox.appendChild(cLog);

var cChips = document.createElement("div");
cChips.style.cssText = "display:flex;gap:5px;" +
  "flex-wrap:wrap;margin-bottom:6px";
cBox.appendChild(cChips);

var cRow = document.createElement("div");
cRow.style.cssText = "display:flex;gap:6px";
var cIn = document.createElement("input");
cIn.placeholder = "Ask diet or app help...";
cIn.style.cssText = "flex:1;padding:7px 10px;font-size:0.76rem";
var cGo = document.createElement("button");
cGo.textContent = "Ask";
cGo.style.cssText = "background:#e6c78c;color:#111317;" +
  "border:0;border-radius:99px;padding:7px 14px;" +
  "font-weight:bold;font-size:0.76rem";
cRow.appendChild(cIn); cRow.appendChild(cGo);
cBox.appendChild(cRow);
function addMsg(who, txt, cmd) {
  var d = document.createElement("div");
  d.style.cssText = "margin-bottom:7px;padding:7px 9px;" +
    "border-radius:10px;" + (who === "u" ?
    "background:#1e2938;color:#bdd7f5;margin-left:18px" :
    "background:#1c2422;color:#edeae4;border-left:3px solid #9cd5c9");
  d.textContent = txt;
  if (cmd) {
    var b = document.createElement("button");
    b.textContent = "+ Log Meal";
    b.style.cssText = "display:block;margin-top:5px;" +
      "background:#233330;color:#a7dfd4;border:1px solid " +
      "#354f4a;border-radius:99px;padding:3px 9px;font-size:0.7rem";
    b.onclick = function() { logText(cmd); draw(); };
    d.appendChild(b);
  }
  cLog.appendChild(d);
  cLog.scrollTop = cLog.scrollHeight;
}
addMsg("b", "Hi! Ask what to eat next, high-protein veg ideas, or app help.");

function botReply(raw) {
  var q = raw.toLowerCase().trim();
  if (!q) return;
  addMsg("u", raw);
  var c = +document.getElementById("vc").textContent || 0;
  var p = parseFloat(document.getElementById("vp").textContent) || 0;
  var rc = Math.max(0, Math.round(goals.c - c));
  var rp = Math.max(0, Math.round(goals.p - p));

  for (var k in DB) {
    if (q.indexOf(k) !== -1 && (q.indexOf("cal") !== -1 ||
      q.indexOf("pro") !== -1 || q.indexOf("macro") !== -1)) {
      var it = DB[k];
      var u = it.u === "g" ? "per 100g" : "per 1 piece";
      addMsg("b", k.toUpperCase() + " (" + u + "): " + it.c +
        " kcal | P:" + it.p + "g | C:" + it.k + "g | F:" + it.f + "g");
      return;
    }
  }
    if (q.indexOf("eat") !== -1 || q.indexOf("next") !== -1 ||
    q.indexOf("short") !== -1) {
    var cmd = rp > 15 ? "60g soya chunks, 1 jowar roti, 100g curd" :
      "2 jowar roti, 1 dal, 1 tsp ghee";
    addMsg("b", "Left today: " + rc + " kcal & " + rp +
      "g protein. Try: " + cmd, cmd);
  } else if (q.indexOf("veg") !== -1 || q.indexOf("protein") !== -1) {
    addMsg("b", "Best high-protein picks: Soya chunks (52g/100g), " +
      "Skimmed milk powder (35g/100g), Pea/Whey protein (24g), " +
      "Paneer (18g/100g), Egg whites (3.6g each).",
      "50g soya chunks, 100g curd");
  } else if (q.indexOf("fat") !== -1 || q.indexOf("lose") !== -1) {
    addMsg("b", "Keep protein at " + goals.p + "g/day, hit " +
      "8k-10k steps, drink 3L water, and pick jowar/ragi roti.");
  } else if (q.indexOf("gram") !== -1 || q.indexOf("ml") !== -1 ||
    q.indexOf("log") !== -1) {
    addMsg("b", "Type '2 jowar roti, 150g chicken' & tap " +
      "Calculate & Log. Use ml→g at top to convert ml to grams.");
  } else if (q.indexOf("gym") !== -1 || q.indexOf("step") !== -1 ||
    q.indexOf("walk") !== -1) {
    addMsg("b", "Use +1k/+2.5k/+5k or Auto Walk while walking. " +
      "Workout card auto-picks today's split + 60s/90s timer.");
  } else {
    addMsg("b", "Today: " + c + "/" + goals.c + " kcal & " + p +
      "/" + goals.p + "g protein. Tap a quick question below!");
  }
}

["What to eat next?", "High protein veg", "Fat loss tips",
 "How to log grams?", "Gym & steps help"].forEach(function(txt) {
  var p = document.createElement("button");
  p.textContent = txt;
  p.style.cssText = "background:#1e2938;color:#bdd7f5;" +
    "border:1px solid #334155;border-radius:99px;" +
    "padding:4px 9px;font-size:0.7rem";
  p.onclick = function() { botReply(txt); };
  cChips.appendChild(p);
});

cGo.onclick = function() {
  botReply(cIn.value); cIn.value = "";
};
