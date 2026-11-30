var DB = {
  "egg white":{u:"p",c:17,p:3.6,k:0.2,f:0.1},"whole egg":{u:"p",c:72,p:6.3,k:0.4,f:5},"egg":{u:"p",c:72,p:6.3,k:0.4,f:5},
  "roti":{u:"p",c:104,p:3,k:22,f:0.4},"chapati":{u:"p",c:104,p:3,k:22,f:0.4},"pea protein":{u:"p",c:120,p:25,k:2,f:1.5},
  "whey":{u:"p",c:120,p:24,k:3,f:1.5},"idli":{u:"p",c:58,p:2,k:12,f:0.4},"dosa":{u:"p",c:168,p:4,k:29,f:3.7},
  "dal":{u:"p",c:150,p:8,k:22,f:3},"chaas":{u:"p",c:45,p:2,k:4,f:2},"banana":{u:"p",c:105,p:1.3,k:27,f:0.4},
  "ghee":{u:"p",c:45,p:0,k:0,f:5},"oil":{u:"p",c:40,p:0,k:0,f:4.5},"butter":{u:"p",c:36,p:0,k:0,f:4},
  "jaggery":{u:"p",c:38,p:0,k:9.8,f:0},"sugar":{u:"p",c:20,p:0,k:5,f:0},
  "chicken breast":{u:"g",c:165,p:31,k:0,f:3.6},"paneer":{u:"g",c:265,p:18,k:3.5,f:20},"soya chunks":{u:"g",c:345,p:52,k:33,f:0.5},
  "rice":{u:"g",c:130,p:2.7,k:28,f:0.3},"oats":{u:"g",c:389,p:16.9,k:66,f:6.9},"curd":{u:"g",c:60,p:3.1,k:4.7,f:3.3},"milk":{u:"g",c:62,p:3.2,k:4.8,f:3.3}
};
var items = [], goals = {c:1850,p:130,k:195,f:60}, combos = [];
try {
  var sc = JSON.parse(localStorage.getItem("ms_c")||"{}"); for (var x in sc) DB[x] = sc[x];
  items = JSON.parse(localStorage.getItem("ms_i")||"[]");
  var sg = JSON.parse(localStorage.getItem("ms_g")||"null"); if (sg && sg.c) goals = sg;
  combos = JSON.parse(localStorage.getItem("ms_m")||"[]");
} catch(e) {}

function qty(s) {
  var isG = /\d+(\.\d+)?\s*(g|gm|gms|gram|grams|ml)\b/.test(s);
  var isTbsp = /\b(tbsp|tablespoon|tablespoons)\b/.test(s);
  if (/\bhalf\b|\b1\/2\b/.test(s)) return {q:isTbsp?1.5:0.5, g:false, tb:isTbsp};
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

document.getElementById("go").onclick = function() {
  var st = document.getElementById("st"); st.textContent = "";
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

document.getElementById("bg").onclick = function() {
  var g = document.getElementById("pg"); document.getElementById("pf").style.display = "none";
  g.style.display = g.style.display==="none"?"block":"none";
};
document.getElementById("bf").onclick = function() {
  var f = document.getElementById("pf"); document.getElementById("pg").style.display = "none";
  f.style.display = f.style.display==="none"?"block":"none";
};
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
