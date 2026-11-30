var DB = {
  "egg white":{u:"p",c:17,p:3.6,k:0.2,f:0.1,d:"Pure lean protein (albumin), zero cholesterol, fast-digesting."},
  "whole egg":{u:"p",c:72,p:6.3,k:0.4,f:5,d:"Complete protein + choline, vitamin D, B12, and healthy yolk fats."},
  "egg":{u:"p",c:72,p:6.3,k:0.4,f:5,d:"Complete amino acid profile; high satiety for fat loss."},
  "egg bhurji":{u:"p",c:165,p:12.5,k:2,f:12,d:"High-protein Indian scramble; watch added oil/butter."},
  "roti":{u:"p",c:104,p:3,k:22,f:0.4,d:"Whole wheat complex carbs + ~2.5g dietary fiber per piece."},
  "chapati":{u:"p",c:104,p:3,k:22,f:0.4,d:"Whole wheat complex carbs + ~2.5g dietary fiber per piece."},
  "jowar roti":{u:"p",c:115,p:3.4,k:24,f:0.6,d:"Gluten-free sorghum millet; high fiber, magnesium, slow-digesting."},
  "jolada rotti":{u:"p",c:115,p:3.4,k:24,f:0.6,d:"North Karnataka staple; low glycemic index, keeps you full longer."},
  "ragi mudde":{u:"p",c:180,p:4,k:38,f:0.8,d:"Finger millet; richest plant source of calcium + iron and fiber."},
  "besan chilla":{u:"p",c:130,p:6.5,k:16,f:4.5,d:"Chickpea flour pancake; higher protein & lower GI than wheat."},
  "pea protein":{u:"p",c:120,p:25,k:2,f:1.5,d:"Plant-based isolate rich in BCAAs and iron; dairy-free."},
  "whey":{u:"p",c:120,p:24,k:3,f:1.5,d:"Fast-absorbing dairy protein; ideal post-workout recovery."},
  "idli":{u:"p",c:58,p:2,k:12,f:0.4,d:"Steamed fermented rice-lentil cake; light, gut-friendly, low fat."},
  "dosa":{u:"p",c:168,p:4,k:29,f:3.7,d:"Fermented rice-urad crepe; pair with sambar for extra protein."},
  "dal":{u:"p",c:150,p:8,k:22,f:3,d:"Lentil bowl rich in folate, potassium, and plant protein."},
  "sambar":{u:"p",c:110,p:4,k:16,f:3,d:"Toor dal + vegetables + tamarind; high fiber and antioxidants."},
  "poha":{u:"p",c:250,p:4,k:45,f:6,d:"Flattened rice; easy-to-digest carbs and iron when paired with peanuts."},
  "upma":{u:"p",c:210,p:5,k:34,f:6,d:"Semolina breakfast; add veggies or sprouts to boost protein."},
  "chaas":{u:"p",c:45,p:2,k:4,f:2,d:"Spiced buttermilk; natural probiotics, electrolytes, and hydration."},
  "banana":{u:"p",c:105,p:1.3,k:27,f:0.4,d:"Quick pre-workout energy + potassium to prevent muscle cramps."},
  "peanut butter":{u:"p",c:94,p:4,k:3,f:8,d:"Calorie-dense monounsaturated fats + vitamin E (1 tbsp = 16g)."},
  "ghee":{u:"p",c:45,p:0,k:0,f:5,d:"Clarified butter (1 tsp = 5g); fat-soluble vitamins A, D, E, K."},
  "oil":{u:"p",c:40,p:0,k:0,f:4.5,d:"Cooking oil (1 tsp = 4.5g fat); measure carefully during fat loss."},
  "butter":{u:"p",c:36,p:0,k:0,f:4,d:"Dairy fat (1 tsp); rich in vitamin A and saturated fat."},
  "jaggery":{u:"p",c:38,p:0,k:9.8,f:0,d:"Unrefined cane sugar (10g); trace iron/minerals, same calories as sugar."},
  "sugar":{u:"p",c:20,p:0,k:5,f:0,d:"Refined sucrose (1 tsp = 5g); fast simple carbs."},
  "chicken breast":{u:"g",c:165,p:31,k:0,f:3.6,d:"Leanest meat protein (per 100g raw/cooked); rich in niacin & B6."},
  "paneer bhurji":{u:"g",c:240,p:15,k:5,f:18,d:"Scrambled cottage cheese; high calcium & slow-digesting casein."},
  "paneer":{u:"g",c:265,p:18,k:3.5,f:20,d:"Slow-digesting casein protein + calcium; high in healthy dairy fat."},
  "soya chunks":{u:"g",c:345,p:52,k:33,f:0.5,d:"Highest vegetarian protein density (52g/100g dry) + fiber & iron."},
  "sprouts":{u:"g",c:95,p:7.5,k:15,f:0.5,d:"Germinated moong/grams; boosts enzyme activity & vitamin C."},
  "kala chana":{u:"g",c:164,p:8.9,k:27,f:2.6,d:"Black chickpeas (cooked 100g); very high fiber & slow-release energy."},
  "rajma":{u:"g",c:140,p:8.7,k:25,f:0.5,d:"Kidney beans (cooked 100g); rich in resistant starch & folate."},
  "rice":{u:"g",c:130,p:2.7,k:28,f:0.3,d:"Cooked white rice (100g); clean, easily digestible glycogen fuel."},
  "oats":{u:"g",c:389,p:16.9,k:66,f:6.9,d:"Whole grain (100g dry); beta-glucan fiber lowers cholesterol."},
  "curd":{u:"g",c:60,p:3.1,k:4.7,f:3.3,d:"Homemade dahi (100g); gut probiotics, calcium, and B12."},
  "milk":{u:"g",c:62,p:3.2,k:4.8,f:3.3,d:"Toned milk (100ml); balanced casein + whey proteins & calcium."}
};
var items = [], goals = {c:1850,p:130,k:195,f:60}, combos = [], hist = [];
try {
  var sc = JSON.parse(localStorage.getItem("ms_c")||"{}"); for (var x in sc) DB[x] = sc[x];
  items = JSON.parse(localStorage.getItem("ms_i")||"[]");
  var sg = JSON.parse(localStorage.getItem("ms_g")||"null"); if (sg && sg.c) goals = sg;
  combos = JSON.parse(localStorage.getItem("ms_m")||"[]");
  hist = JSON.parse(localStorage.getItem("ms_h")||"[]");
} catch(e) {}

function qty(s) {
  var isG = /\d+(\.\d+)?\s*(g|gm|gms|gram|grams|ml)\b/.test(s);
  var isTbsp = /\b(tbsp|tablespoon|tablespoons)\b/.test(s);
  if (/\bhalf\b|\b1\/2\b/.test(s)) return {q:isTbsp?1.5:0.5, g:false, tb:isTbsp, rawQ:0.5};
  var d = "", on = false;
  for (var i=0; i<s.length; i++) {
    var ch = s.charAt(i);
    if ((ch>="0"&&ch<="9")||(ch==="."&&on)) { d+=ch; on=true; } else if (on) break;
  }
  var n = parseFloat(d);
  var base = (!isNaN(n)&&n>0)?n:1;
  return {q:isTbsp?base*3:base, g:isG, tb:isTbsp, rawQ:base};
}
function updateTip(cal, pro) {
  var remC = Math.round(goals.c - cal);
  var remP = Math.round(goals.p - pro);
  var el = document.getElementById("tip");
  if (remP <= 0 && remC >= 0) {
    el.textContent = "Protein target hit! " + remC + " kcal left for the day.";
  } else if (remC <= 0) {
    el.textContent = "Calorie limit reached (" + Math.abs(remC) + " kcal over). Stick to zero-cal hydration.";
  } else {
    var eggs = Math.ceil(remP / 3.6);
    var soya = Math.round((remP / 52) * 100);
    var whey = +(remP / 24).toFixed(1);
    el.textContent = "Need " + remP + "g protein in " + remC + " kcal: try " + eggs + " egg whites, " + soya + "g soya chunks, or " + whey + " scoop protein.";
  }
}

function drawInfo(filter) {
  var box = document.getElementById("il");
  box.innerHTML = "";
  var q = (filter || "").trim().toLowerCase();
  var keys = Object.keys(DB).filter(function(k) { return !q || k.indexOf(q) !== -1; });
  keys.forEach(function(k) {
    var it = DB[k];
    var card = document.createElement("div");
    card.style.cssText = "background:#0f172a;padding:8px 10px;border-radius:6px;margin-bottom:6px;border-left:2px solid #10b981";
    card.innerHTML = "<div style='display:flex;justify-content:space-between'><b style='text-transform:capitalize;font-size:0.84rem'>" + k + "</b><span style='color:#10b981;font-size:0.76rem'>" + it.c + " kcal / " + (it.u==="g"?"100g":"1 svg") + "</span></div>" +
      "<div style='font-size:0.75rem;color:#94a3b8;margin:2px 0'>Protein: " + it.p + "g | Carbs: " + it.k + "g | Fat: " + it.f + "g</div>" +
      "<div style='font-size:0.74rem;color:#cbd5e1'>" + (it.d || "Custom saved food item.") + "</div>";
    box.appendChild(card);
  });
}

function drawHistory() {
  try { localStorage.setItem("ms_h",JSON.stringify(hist)); } catch(e) {}
  var stk = document.getElementById("stk");
  stk.innerHTML = "";
  for (var i=6; i>=0; i--) {
    var entry = hist.slice(i, i+1).pop();
    var dot = document.createElement("div");
    var hit = entry && entry.p >= (goals.p * 0.9) && entry.c <= (goals.c + 100);
    dot.style.cssText = "flex:1;padding:6px 2px;border-radius:6px;text-align:center;font-size:0.68rem;background:" + (entry ? (hit ? "#10b981;color:#052e16;font-weight:bold" : "#f59e0b;color:#0f172a") : "#0f172a;color:#64748b");
    dot.textContent = entry ? entry.d.slice(0,6) : "-";
    stk.appendChild(dot);
  }
  var hl = document.getElementById("hl");
  hl.innerHTML = "";
  hist.forEach(function(h, idx) {
    var r = document.createElement("div");
    r.style.cssText = "display:flex;justify-content:space-between;align-items:center;background:#0f172a;padding:6px 8px;border-radius:6px;margin-bottom:4px;font-size:0.76rem";
    r.innerHTML = "<span><b>" + h.d + "</b>" + (h.w ? " (" + h.w + "kg)" : "") + ": " + h.c + " kcal | " + h.p + "g P</span>";
    var dl = document.createElement("button");
    dl.textContent = "X"; dl.style.cssText = "background:none;border:0;color:#ef4444;font-weight:bold";
    dl.onclick = function() { hist.splice(idx,1); drawHistory(); };
    r.appendChild(dl); hl.appendChild(r);
  });
}

function drawCombos() {
  try { localStorage.setItem("ms_m",JSON.stringify(combos)); } catch(e) {}
  var box = document.getElementById("cb");
  box.innerHTML = "";
  combos.forEach(function(cm, idx) {
    var wrap = document.createElement("div");
    wrap.style.cssText = "display:inline-flex;align-items:center;background:#1e293b;border:1px solid #334155;border-radius:99px;overflow:hidden";
    var btn = document.createElement("button");
    btn.textContent = "+ " + cm.name;
    btn.style.cssText = "background:none;border:0;color:#f8fafc;padding:5px 9px;font-size:0.75rem";
    btn.onclick = function() {
      cm.list.forEach(function(x) { items.unshift({n:x.n,c:x.c,p:x.p,k:x.k,f:x.f}); });
      document.getElementById("st").textContent = "Added combo: " + cm.name;
      draw();
    };
    var del = document.createElement("button");
    del.textContent = "x";
    del.style.cssText = "background:none;border:0;color:#94a3b8;padding:5px 7px;font-size:0.72rem";
    del.onclick = function() { combos.splice(idx,1); drawCombos(); };
    wrap.appendChild(btn); wrap.appendChild(del); box.appendChild(wrap);
  });
}

function draw() {
  try { localStorage.setItem("ms_i",JSON.stringify(items)); localStorage.setItem("ms_g",JSON.stringify(goals)); } catch(e) {}
  document.getElementById("lc").textContent = "Kcal/"+goals.c;
  document.getElementById("lp").textContent = "Pro/"+goals.p+"g";
  document.getElementById("lk").textContent = "Carb/"+goals.k+"g";
  document.getElementById("lf").textContent = "Fat/"+goals.f+"g";
  var c=0,p=0,k=0,f=0, box=document.getElementById("ls");
  box.innerHTML = "";
  items.forEach(function(it, idx) {
    c+=it.c; p+=it.p; k+=it.k; f+=it.f;
    var r = document.createElement("div");
    r.style.cssText = "background:#1e293b;padding:10px;border-radius:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center";
    r.innerHTML = "<div><b style='text-transform:capitalize'>"+it.n+"</b><div style='font-size:0.8rem;color:#94a3b8'>"+it.c+" kcal | P:"+it.p+"g | C:"+it.k+"g | F:"+it.f+"g</div></div>";
    var b = document.createElement("button");
    b.textContent = "X"; b.style.cssText = "background:none;border:0;color:#ef4444;font-weight:bold";
    b.onclick = function() { items.splice(idx,1); draw(); };
    r.appendChild(b); box.appendChild(r);
  });
  document.getElementById("vc").textContent = Math.round(c);
  document.getElementById("vp").textContent = Math.round(p)+"g";
  document.getElementById("vk").textContent = Math.round(k)+"g";
  document.getElementById("vf").textContent = Math.round(f)+"g";
  updateTip(c, p);
}

var qChips = ["0.5 ", "1 ", "2 ", "50g ", "100g ", "150g ", "1 tsp "];
var qb = document.getElementById("qb");
qChips.forEach(function(q) {
  var btn = document.createElement("button");
  btn.textContent = q.trim();
  btn.style.cssText = "background:#1e293b;color:#cbd5e1;border:1px solid #334155;padding:4px 8px;border-radius:6px;font-size:0.74rem";
  btn.onclick = function() {
    var box = document.getElementById("in");
    var val = box.value;
    var sep = (val && !/[\s,]$/.test(val)) ? ", " : "";
    box.value = val + sep + q;
    box.focus();
  };
  qb.appendChild(btn);
});

document.getElementById("in").oninput = function() {
  var ac = document.getElementById("ac-box");
  ac.innerHTML = "";
  var parts = this.value.toLowerCase().split(/,|\band\b|\+|&/);
  var last = parts.pop().trim().replace(/^[\d.\s]+/, "");
  if (last.length < 2) return;
  var matches = Object.keys(DB).filter(function(k) { return k.indexOf(last) !== -1; }).slice(0, 5);
  matches.forEach(function(m) {
    var pill = document.createElement("button");
    pill.textContent = m;
    pill.style.cssText = "background:#334155;color:#10b981;border:0;padding:4px 9px;border-radius:99px;font-size:0.75rem";
    pill.onclick = function() {
      var box = document.getElementById("in");
      var idx = box.value.toLowerCase().lastIndexOf(last);
      if (idx !== -1) box.value = box.value.slice(0, idx) + m + ", ";
      ac.innerHTML = "";
      box.focus();
    };
    ac.appendChild(pill);
  });
};

document.getElementById("is").oninput = function() { drawInfo(this.value); };

document.getElementById("go").onclick = function() {
  var st = document.getElementById("st"); st.textContent = "";
  document.getElementById("ac-box").innerHTML = "";
  var inp = document.getElementById("in"), raw = inp.value.trim().toLowerCase();
  if (!raw) { st.textContent = "Enter a food first."; return; }
  var keys = Object.keys(DB).sort(function(a,b){return b.length-a.length;});
  var parts = raw.split(/,|\band\b|\+|&/), found = 0;
  parts.forEach(function(pt) {
    var cl = pt.trim(); if (!cl) return;
    var pq = qty(cl);
    for (var i=0; i<keys.length; i++) {
      var key = keys.slice(i,i+1).toString();
      if (cl.indexOf(key)!==-1) {
        var fd = DB[key], m = pq.q, lbl = (pq.tb ? pq.rawQ+" tbsp " : pq.q+" x ") + key;
        if (fd.u==="g") { var gm = pq.g?pq.q:pq.q*100; m = gm/100; lbl = gm+"g "+key; }
        items.unshift({n:lbl, c:Math.round(fd.c*m), p:+(fd.p*m).toFixed(1), k:+(fd.k*m).toFixed(1), f:+(fd.f*m).toFixed(1)});
        found++; break;
      }
    }
  });
  if (!found) { st.textContent = "Not in list. Tap + Food above!"; return; }
  inp.value = ""; draw();
};

document.getElementById("svw").onclick = function() {
  var c=0,p=0; items.forEach(function(it){ c+=it.c; p+=it.p; });
  var w = parseFloat(document.getElementById("mw").value) || 0;
  var d = new Date().toLocaleDateString("en-IN", {day:"numeric",month:"short"});
  hist.unshift({d:d, c:Math.round(c), p:Math.round(p), w:w});
  document.getElementById("mw").value = "";
  drawHistory();
  document.getElementById("st").textContent = "Saved " + d + " to 7-day log!";
};

document.getElementById("bc").onclick = function() {
  if (!items.length) { document.getElementById("st").textContent = "Log a meal first to save it as a combo."; return; }
  var name = prompt("Name this meal combo (e.g. Breakfast):");
  if (!name) return;
  combos.push({name:name.trim(), list:JSON.parse(JSON.stringify(items))});
  drawCombos();
  document.getElementById("st").textContent = "Saved combo: " + name.trim();
};

document.getElementById("bs").onclick = function() {
  var c=0,p=0,k=0,f=0, lines=[];
  items.forEach(function(it){ c+=it.c; p+=it.p; k+=it.k; f+=it.f; lines.push("- "+it.n+" ("+it.c+" kcal, "+it.p+"g P)"); });
  var msg = "Macro Snap Summary:\nCalories: "+Math.round(c)+"/"+goals.c+" kcal\nProtein: "+Math.round(p)+"/"+goals.p+"g\nCarbs: "+Math.round(k)+"/"+goals.k+"g\nFat: "+Math.round(f)+"/"+goals.f+"g\n\nMeals:\n"+(lines.length?lines.join("\n"):"None logged yet");
  if (navigator.share) { navigator.share({title:"Macro Snap",text:msg}).catch(function(){}); }
  else if (navigator.clipboard) { navigator.clipboard.writeText(msg); document.getElementById("st").textContent="Copied summary to clipboard!"; }

  function drawCombos() {
  try { localStorage.setItem("ms_m",JSON.stringify(combos)); } catch(e) {}
  var box = document.getElementById("cb");
  box.innerHTML = "";
  combos.forEach(function(cm, idx) {
    var wrap = document.createElement("div");
    wrap.style.cssText = "display:inline-flex;align-items:center;background:#1e293b;border:1px solid #334155;border-radius:99px;overflow:hidden";
    var btn = document.createElement("button");
    btn.textContent = "+ " + cm.name;
    btn.style.cssText = "background:none;border:0;color:#f8fafc;padding:5px 9px;font-size:0.75rem";
    btn.onclick = function() {
      cm.list.forEach(function(x) { items.unshift({n:x.n,c:x.c,p:x.p,k:x.k,f:x.f}); });
      document.getElementById("st").textContent = "Added combo: " + cm.name;
      draw();
    };
    var del = document.createElement("button");
    del.textContent = "x";
    del.style.cssText = "background:none;border:0;color:#94a3b8;padding:5px 7px;font-size:0.72rem";
    del.onclick = function() { combos.splice(idx,1); drawCombos(); };
    wrap.appendChild(btn); wrap.appendChild(del); box.appendChild(wrap);
  });
}

function draw() {
  try { localStorage.setItem("ms_i",JSON.stringify(items)); localStorage.setItem("ms_g",JSON.stringify(goals)); } catch(e) {}
  document.getElementById("lc").textContent = "Kcal/"+goals.c;
  document.getElementById("lp").textContent = "Pro/"+goals.p+"g";
  document.getElementById("lk").textContent = "Carb/"+goals.k+"g";
  document.getElementById("lf").textContent = "Fat/"+goals.f+"g";
  var c=0,p=0,k=0,f=0, box=document.getElementById("ls");
  box.innerHTML = "";
  items.forEach(function(it, idx) {
    c+=it.c; p+=it.p; k+=it.k; f+=it.f;
    var r = document.createElement("div");
    r.style.cssText = "background:#1e293b;padding:10px;border-radius:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center";
    r.innerHTML = "<div><b style='text-transform:capitalize'>"+it.n+"</b><div style='font-size:0.8rem;color:#94a3b8'>"+it.c+" kcal | P:"+it.p+"g | C:"+it.k+"g | F:"+it.f+"g</div></div>";
    var b = document.createElement("button");
    b.textContent = "X"; b.style.cssText = "background:none;border:0;color:#ef4444;font-weight:bold";
    b.onclick = function() { items.splice(idx,1); draw(); };
    r.appendChild(b); box.appendChild(r);
  });
  document.getElementById("vc").textContent = Math.round(c);
  document.getElementById("vp").textContent = Math.round(p)+"g";
  document.getElementById("vk").textContent = Math.round(k)+"g";
  document.getElementById("vf").textContent = Math.round(f)+"g";
  updateTip(c, p);
}

var qChips = ["0.5 ", "1 ", "2 ", "50g ", "100g ", "150g ", "1 tsp "];
var qb = document.getElementById("qb");
qChips.forEach(function(q) {
  var btn = document.createElement("button");
  btn.textContent = q.trim();
  btn.style.cssText = "background:#1e293b;color:#cbd5e1;border:1px solid #334155;padding:4px 8px;border-radius:6px;font-size:0.74rem";
  btn.onclick = function() {
    var box = document.getElementById("in"), val = box.value;
    var sep = (val && !/[\s,]$/.test(val)) ? ", " : "";
    box.value = val + sep + q;
    box.focus();
  };
  qb.appendChild(btn);
});

document.getElementById("in").oninput = function() {
  var ac = document.getElementById("ac-box"); ac.innerHTML = "";
  var parts = this.value.toLowerCase().split(/,|\band\b|\+|&/);
  var last = parts.pop().trim().replace(/^[\d.\s]+/, "");
  if (last.length < 2) return;
  var matches = Object.keys(DB).filter(function(k) { return k.indexOf(last) !== -1; }).slice(0, 5);
  matches.forEach(function(m) {
    var pill = document.createElement("button");
    pill.textContent = m;
    pill.style.cssText = "background:#334155;color:#10b981;border:0;padding:4px 9px;border-radius:99px;font-size:0.75rem";
    pill.onclick = function() {
      var box = document.getElementById("in"), idx = box.value.toLowerCase().lastIndexOf(last);
      if (idx !== -1) box.value = box.value.slice(0, idx) + m + ", ";
      ac.innerHTML = ""; box.focus();
    };
    ac.appendChild(pill);
  });
};

document.getElementById("is").oninput = function() { drawInfo(this.value); };

document.getElementById("go").onclick = function() {
  var st = document.getElementById("st"); st.textContent = "";
  document.getElementById("ac-box").innerHTML = "";
  var inp = document.getElementById("in"), raw = inp.value.trim().toLowerCase();
  if (!raw) { st.textContent = "Enter a food first."; return; }
  var keys = Object.keys(DB).sort(function(a,b){return b.length-a.length;});
  var parts = raw.split(/,|\band\b|\+|&/), found = 0;
  parts.forEach(function(pt) {
    var cl = pt.trim(); if (!cl) return;
    var pq = qty(cl);
    for (var i=0; i<keys.length; i++) {
      var key = keys.slice(i,i+1).toString();
      if (cl.indexOf(key)!==-1) {
        var fd = DB[key], m = pq.q, lbl = (pq.tb ? pq.rawQ+" tbsp " : pq.q+" x ") + key;
        if (fd.u==="g") { var gm = pq.g?pq.q:pq.q*100; m = gm/100; lbl = gm+"g "+key; }
        items.unshift({n:lbl, c:Math.round(fd.c*m), p:+(fd.p*m).toFixed(1), k:+(fd.k*m).toFixed(1), f:+(fd.f*m).toFixed(1)});
        found++; break;
      }
    }
  });
  if (!found) { st.textContent = "Not in list. Tap + Food above!"; return; }
  inp.value = ""; draw();
};

document.getElementById("svw").onclick = function() {
  var c=0,p=0; items.forEach(function(it){ c+=it.c; p+=it.p; });
  var w = parseFloat(document.getElementById("mw").value) || 0;
  var d = new Date().toLocaleDateString("en-IN", {day:"numeric",month:"short"});
  hist.unshift({d:d, c:Math.round(c), p:Math.round(p), w:w});
  document.getElementById("mw").value = ""; drawHistory();
  document.getElementById("st").textContent = "Saved " + d + " to 7-day log!";
};

document.getElementById("bc").onclick = function() {
  if (!items.length) { document.getElementById("st").textContent = "Log a meal first to save it as a combo."; return; }
  var name = prompt("Name this meal combo (e.g. Breakfast):");
  if (!name) return;
  combos.push({name:name.trim(), list:JSON.parse(JSON.stringify(items))});
  drawCombos();
  document.getElementById("st").textContent = "Saved combo: " + name.trim();
};

document.getElementById("bs").onclick = function() {
  var c=0,p=0,k=0,f=0, lines=[];
  items.forEach(function(it){ c+=it.c; p+=it.p; k+=it.k; f+=it.f; lines.push("- "+it.n+" ("+it.c+" kcal, "+it.p+"g P)"); });
  var msg = "Macro Snap Summary:\nCalories: "+Math.round(c)+"/"+goals.c+" kcal\nProtein: "+Math.round(p)+"/"+goals.p+"g\nCarbs: "+Math.round(k)+"/"+goals.k+"g\nFat: "+Math.round(f)+"/"+goals.f+"g\n\nMeals:\n"+(lines.length?lines.join("\n"):"None logged yet");
  if (navigator.share) { navigator.share({title:"Macro Snap",text:msg}).catch(function(){}); }
  else if (navigator.clipboard) { navigator.clipboard.writeText(msg); document.getElementById("st").textContent="Copied summary to clipboard!"; }
  else { alert(msg); }
};
  
  function hidePanels(except) {
  ["pg","pf","pi","ph"].forEach(function(id) {
    var el = document.getElementById(id);
    if (id === except) el.style.display = el.style.display === "none" ? "block" : "none";
    else el.style.display = "none";
  });
}

document.getElementById("bg").onclick = function() { hidePanels("pg"); };
document.getElementById("bf").onclick = function() { hidePanels("pf"); };
document.getElementById("bi").onclick = function() { hidePanels("pi"); drawInfo(""); };
document.getElementById("bh").onclick = function() { hidePanels("ph"); drawHistory(); };

document.getElementById("sg").onclick = function() {
  var sx=document.getElementById("sx").value, ag=+document.getElementById("ag").value, ht=+document.getElementById("ht").value, wt=+document.getElementById("wt").value, ac=+document.getElementById("ac").value, gl=+document.getElementById("gl").value;
  if (!ag||!ht||!wt||ag<15||wt<30||ht<100) { document.getElementById("st").textContent="Enter valid age, height & weight."; return; }
  var bmr = (10*wt)+(6.25*ht)-(5*ag)+(sx==="m"?5:-161);
  var cal = Math.max(sx==="m"?1500:1200, Math.round((bmr*ac)+gl));
  var pro = Math.round(wt*1.8), fat = Math.max(40, Math.round((cal*0.27)/9)), carb = Math.round(Math.max(100,cal-(pro*4)-(fat*9))/4);
  goals = {c:cal,p:pro,k:carb,f:fat};
  document.getElementById("pg").style.display="none";
  document.getElementById("st").textContent="Saved: "+cal+" kcal | "+pro+"g protein!";
  draw();
};

document.getElementById("sf").onclick = function() {
  var n=document.getElementById("fn").value.trim().toLowerCase(), u=document.getElementById("fu").value, p=+document.getElementById("fp").value||0, k=+document.getElementById("fc").value||0, f=+document.getElementById("ff").value||0;
  if (!n) return;
  DB[n] = {u:u,c:Math.round(p*4+k*4+f*9),p:p,k:k,f:f};
  try { var sc=JSON.parse(localStorage.getItem("ms_c")||"{}"); sc[n]=DB[n]; localStorage.setItem("ms_c",JSON.stringify(sc)); } catch(e){}
  document.getElementById("fn").value=""; document.getElementById("fp").value=""; document.getElementById("fc").value=""; document.getElementById("ff").value="";
  document.getElementById("pf").style.display="none";
  document.getElementById("st").textContent="Saved "+n+"!";
};

document.getElementById("br").onclick = function() { items=[]; draw(); };
drawCombos(); draw();
document.getElementById("st").textContent = "Ready!";
  
