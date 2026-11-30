var pBox = document.getElementById("panels");
var sIn = "padding:8px;background:#0f172a;color:#fff;" +
  "border:1px solid #334155;box-sizing:border-box;";
function box(id) {
  var d = document.createElement("div");
  d.id = id;
  d.style.cssText = "display:none;background:#1e293b;" +
    "padding:10px;border-radius:8px;margin-bottom:10px";
  pBox.appendChild(d);
  return d;
}
function row(p, kids) {
  var r = document.createElement("div");
  r.style.cssText = "display:flex;gap:6px;margin-bottom:6px";
  kids.forEach(function(k) { r.appendChild(k); });
  p.appendChild(r);
}
function inp(id, ph, tp, w) {
  var i = document.createElement("input");
  i.id = id; i.placeholder = ph; i.type = tp || "text";
  i.style.cssText = sIn + "width:" + (w || "100%") + ";";
  return i;
}
function sel(id, opts, w) {
  var s = document.createElement("select");
  s.id = id;
  s.style.cssText = sIn + "width:" + (w || "100%") + ";";
  opts.forEach(function(o) {
    var op = document.createElement("option");
    op.value = o[0]; op.textContent = o[1];
    s.appendChild(op);
  });
  return s;
}
function btn(id, txt, fn) {
  var b = document.createElement("button");
  b.id = id; b.textContent = txt; b.onclick = fn;
  b.style.cssText = "width:100%;padding:8px;border:0;" +
    "background:#10b981;color:#052e16;font-weight:bold;" +
    "border-radius:6px";
  return b;
}
var pg = box("pg");
row(pg, [sel("sx",[["m","Male"],["f","Female"]],"50%"),
  inp("ag","Age","number","50%")]);
row(pg, [inp("ht","Height cm","number","50%"),
  inp("wt","Weight kg","number","50%")]);
row(pg, [sel("ac",[["1.2","Sedentary"],["1.375","Light"],
  ["1.55","Moderate"],["1.725","Heavy"]],"50%"),
  sel("gl",[["-500","Fat Loss"],["0","Maintain"],
  ["300","Muscle Gain"]],"50%")]);
pg.appendChild(btn("sg","Save My Targets",function(){
  var sx=document.getElementById("sx").value;
  var ag=+document.getElementById("ag").value;
  var ht=+document.getElementById("ht").value;
  var wt=+document.getElementById("wt").value;
  var ac=+document.getElementById("ac").value;
  var gl=+document.getElementById("gl").value;
  if(!ag||!ht||!wt) return;
  var bmr=(10*wt)+(6.25*ht)-(5*ag)+(sx==="m"?5:-161);
  var cal=Math.max(sx==="m"?1500:1200,Math.round(bmr*ac+gl));
  var pro=Math.round(wt*1.8);
  var fat=Math.max(40,Math.round((cal*0.27)/9));
  var k=Math.round(Math.max(100,cal-(pro*4)-(fat*9))/4);
  goals={c:cal,p:pro,k:k,f:fat};
  pg.style.display="none"; draw(); drawPlan();
}));

var pp = box("pp");
var pd = sel("pd",[["eg","Veg + Eggs"],["vg","Pure Veg"],
  ["nv","Non-Veg"]],"100%");
pd.style.marginBottom = "8px";
pd.onchange = drawPlan;
pp.appendChild(pd);
var pl = document.createElement("div");
pl.id = "pl"; pp.appendChild(pl);

var pf = box("pf");
row(pf, [inp("fn","Food name","text","100%")]);
row(pf, [sel("fu",[["p","Per 1 Piece"],["g","Per 100g"]],"100%")]);
row(pf, [inp("fp","Pro","number","33%"),
  inp("fc","Carb","number","33%"),
  inp("ff","Fat","number","33%")]);
pf.appendChild(btn("sf","Save Food",function(){
  var n=document.getElementById("fn").value.trim().toLowerCase();
  var u=document.getElementById("fu").value;
  var p=+document.getElementById("fp").value||0;
  var k=+document.getElementById("fc").value||0;
  var f=+document.getElementById("ff").value||0;
  if(!n) return;
  DB[n]={u:u,c:Math.round(p*4+k*4+f*9),p:p,k:k,f:f};
  try{var sc=JSON.parse(localStorage.getItem("ms_c")||"{}");
    sc[n]=DB[n];localStorage.setItem("ms_c",JSON.stringify(sc));}
  catch(e){}
  ["fn","fp","fc","ff"].forEach(function(x){
    document.getElementById(x).value="";
  });
  pf.style.display="none";
}));
var pi = box("pi");
var isIn = inp("is","Search food...","text","100%");
isIn.style.marginBottom = "8px";
isIn.oninput = function(){ drawInfo(this.value); };
pi.appendChild(isIn);
var il = document.createElement("div");
il.id="il"; il.style.cssText="max-height:180px;overflow-y:auto";
pi.appendChild(il);

var ph = box("ph");
var stk = document.createElement("div");
stk.id="stk"; stk.style.cssText="display:flex;gap:6px;margin-bottom:8px";
ph.appendChild(stk);
var hist=[];
try{hist=JSON.parse(localStorage.getItem("ms_h")||"[]");}catch(e){}
row(ph,[inp("mw","Weight kg","number","55%"),
  btn("svw","Save Day",function(){
    var c=0,p=0; items.forEach(function(it){c+=it.c;p+=it.p;});
    var w=+document.getElementById("mw").value||0;
    var d=new Date().toLocaleDateString("en-IN",
      {day:"numeric",month:"short"});
    hist.unshift({d:d,c:Math.round(c),p:Math.round(p),w:w});
    document.getElementById("mw").value=""; drawHist();
  })]);
var hl = document.createElement("div");
hl.id="hl"; hl.style.cssText="max-height:140px;overflow-y:auto";
ph.appendChild(hl);

function drawPlan(){
  var m=pd.value, sc=goals.c/1850;
  var r=Math.max(1,Math.round(2*sc));
  var rc=Math.max(100,Math.round((150*sc)/25)*25);
  var ch=Math.max(100,Math.round((150*sc)/25)*25);
  var sy=Math.max(40,Math.round((50*sc)/10)*10);
  var pn=Math.max(75,Math.round((100*sc)/25)*25);
  var ew=Math.max(4,Math.round(6*sc));
  var list = m==="eg" ? [
    {t:"Breakfast",x:ew+" egg white, 2 whole egg, "+r+" jowar roti"},
    {t:"Lunch",x:"1 dal, "+rc+"g rice, 100g curd, 1 tsp ghee"},
    {t:"Snack",x:"1 pea protein, 1 banana"},
    {t:"Dinner",x:sy+"g soya chunks, "+r+" chapati, 1 tsp oil"}
  ] : m==="vg" ? [
    {t:"Breakfast",x:"2 besan chilla, 100g curd, 1 tsp ghee"},
    {t:"Lunch",x:"1 dal, "+rc+"g rice, "+sy+"g soya chunks, 1 tsp oil"},
    {t:"Snack",x:"1 pea protein, 50g sprouts"},
    {t:"Dinner",x:pn+"g paneer, "+r+" jowar roti, 1 tsp oil"}
  ] : [
    {t:"Breakfast",x:"4 egg white, 2 whole egg, "+r+" chapati"},
    {t:"Lunch",x:ch+"g chicken breast, "+rc+"g rice, 1 tsp ghee"},
    {t:"Snack",x:"1 whey, 1 banana"},
    {t:"Dinner",x:ch+"g chicken breast, "+r+" jowar roti, 1 tsp oil"}
  ];
  pl.innerHTML="";
  list.forEach(function(it){
    var d=document.createElement("div");
    d.style.cssText="background:#0f172a;padding:8px;" +
      "border-radius:6px;margin-bottom:6px;display:flex;" +
      "justify-content:space-between;align-items:center";
    d.innerHTML="<div><b style='color:#10b981;font-size:0.78rem'>" +
      it.t+"</b><div style='font-size:0.75rem;color:#cbd5e1'>" +
      it.x+"</div></div>";
    var b=document.createElement("button"); b.textContent="+ Log";
    b.style.cssText="background:#10b981;color:#052e16;border:0;" +
      "padding:5px 9px;border-radius:6px;font-weight:bold";
    b.onclick=function(){logText(it.x);draw();};
    d.appendChild(b); pl.appendChild(d);
  });
}
function drawInfo(q){
  il.innerHTML=""; q=(q||"").trim().toLowerCase();
  Object.keys(DB).filter(function(k){return !q||k.indexOf(q)!==-1;})
  .forEach(function(k){
    var it=DB[k], d=document.createElement("div");
    d.style.cssText="background:#0f172a;padding:8px;" +
      "border-radius:6px;margin-bottom:6px;border-left:2px solid #10b981";
    d.innerHTML="<b style='text-transform:capitalize'>"+k+"</b>: " +
      it.c+" kcal | P:"+it.p+"g C:"+it.k+"g F:"+it.f+"g";
    il.appendChild(d);
  });
}
function drawHist(){
  try{localStorage.setItem("ms_h",JSON.stringify(hist));}catch(e){}
  stk.innerHTML=""; hl.innerHTML="";
  for(var i=6;i>=0;i--){
    var e=hist.slice(i,i+1).pop(), d=document.createElement("div");
    d.style.cssText="flex:1;padding:6px 2px;border-radius:6px;" +
      "text-align:center;font-size:0.68rem;background:" +
      (e?"#10b981;color:#052e16;font-weight:bold":"#0f172a;color:#64748b");
    d.textContent=e?e.d.slice(0,6):"-"; stk.appendChild(d);
  }
  hist.forEach(function(h){
    var r=document.createElement("div");
    r.style.cssText="background:#0f172a;padding:6px;border-radius:6px;" +
      "margin-bottom:4px;font-size:0.76rem";
    r.textContent=h.d+(h.w?" ("+h.w+"kg)":"")+": "+h.c+" kcal, "+h.p+"g P";
    hl.appendChild(r);
  });
}
function tog(id){
  ["pg","pp","pf","pi","ph"].forEach(function(x){
    var e=document.getElementById(x);
    e.style.display=(x===id&&e.style.display==="none")?"block":"none";
  });
}
document.getElementById("bg").onclick=function(){tog("pg");};
document.getElementById("bp").onclick=function(){tog("pp");drawPlan();};
document.getElementById("bf").onclick=function(){tog("pf");};
document.getElementById("bi").onclick=function(){tog("pi");drawInfo("");};
document.getElementById("bh").onclick=function(){tog("ph");drawHist();};
document.getElementById("bs").onclick=function(){
  var c=0,p=0; items.forEach(function(it){c+=it.c;p+=it.p;});
  alert("Macro Snap: "+Math.round(c)+"/"+goals.c+" kcal | "+
    Math.round(p)+"/"+goals.p+"g Protein");
};
