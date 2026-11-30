var DB = {
  "egg white":{u:"p",c:17,p:3.6,k:0.2,f:0.1,d:"Pure lean protein, zero cholesterol."},
  "whole egg":{u:"p",c:72,p:6.3,k:0.4,f:5,d:"Complete protein + choline & vitamin D."},
  "egg":{u:"p",c:72,p:6.3,k:0.4,f:5,d:"Complete protein; high satiety."},
  "egg bhurji":{u:"p",c:165,p:12.5,k:2,f:12,d:"Spiced scrambled eggs."},
  "roti":{u:"p",c:104,p:3,k:22,f:0.4,d:"Whole wheat + ~2.5g fiber."},
  "chapati":{u:"p",c:104,p:3,k:22,f:0.4,d:"Whole wheat + ~2.5g fiber."},
  "jowar roti":{u:"p",c:115,p:3.4,k:24,f:0.6,d:"Gluten-free sorghum; high fiber & low GI."},
  "jolada rotti":{u:"p",c:115,p:3.4,k:24,f:0.6,d:"North Karnataka staple; slow-digesting."},
  "ragi mudde":{u:"p",c:180,p:4,k:38,f:0.8,d:"Finger millet; rich in calcium & iron."},
  "besan chilla":{u:"p",c:130,p:6.5,k:16,f:4.5,d:"Chickpea pancake; high plant protein."},
  "pea protein":{u:"p",c:120,p:25,k:2,f:1.5,d:"Plant isolate rich in BCAAs & iron."},
  "whey":{u:"p",c:120,p:24,k:3,f:1.5,d:"Fast-absorbing post-workout protein."},
  "idli":{u:"p",c:58,p:2,k:12,f:0.4,d:"Steamed fermented rice-lentil cake."},
  "dosa":{u:"p",c:168,p:4,k:29,f:3.7,d:"Fermented rice-urad crepe."},
  "dal":{u:"p",c:150,p:8,k:22,f:3,d:"Lentils rich in folate & potassium."},
  "sambar":{u:"p",c:110,p:4,k:16,f:3,d:"Toor dal + veggies + fiber."},
  "poha":{u:"p",c:250,p:4,k:45,f:6,d:"Flattened rice; easy-to-digest carbs."},
  "upma":{u:"p",c:210,p:5,k:34,f:6,d:"Semolina breakfast."},
  "chaas":{u:"p",c:45,p:2,k:4,f:2,d:"Probiotic buttermilk + electrolytes."},
  "banana":{u:"p",c:105,p:1.3,k:27,f:0.4,d:"Pre-workout energy + potassium."},
  "peanut butter":{u:"p",c:94,p:4,k:3,f:8,d:"Healthy fats + vitamin E (1 tbsp)."},
  "ghee":{u:"p",c:45,p:0,k:0,f:5,d:"1 tsp = 5g fat; vitamins A, D, E, K."},
  "oil":{u:"p",c:40,p:0,k:0,f:4.5,d:"1 tsp = 4.5g cooking fat."},
  "butter":{u:"p",c:36,p:0,k:0,f:4,d:"1 tsp dairy fat."},
  "jaggery":{u:"p",c:38,p:0,k:9.8,f:0,d:"10g unrefined cane sugar."},
  "sugar":{u:"p",c:20,p:0,k:5,f:0,d:"1 tsp refined sugar."},
  "chicken breast":{u:"g",c:165,p:31,k:0,f:3.6,d:"Leanest meat protein (per 100g)."},
  "paneer bhurji":{u:"g",c:240,p:15,k:5,f:18,d:"Scrambled paneer + calcium."},
  "paneer":{u:"g",c:265,p:18,k:3.5,f:20,d:"Slow-digesting casein + calcium."},
  "soya chunks":{u:"g",c:345,p:52,k:33,f:0.5,d:"52g protein per 100g dry + iron."},
  "sprouts":{u:"g",c:95,p:7.5,k:15,f:0.5,d:"Germinated moong + vitamin C."},
  "kala chana":{u:"g",c:164,p:8.9,k:27,f:2.6,d:"Black chickpeas; high fiber."},
  "rajma":{u:"g",c:140,p:8.7,k:25,f:0.5,d:"Kidney beans; resistant starch."},
  "rice":{u:"g",c:130,p:2.7,k:28,f:0.3,d:"Cooked white rice (100g)."},
  "oats":{u:"g",c:389,p:16.9,k:66,f:6.9,d:"Beta-glucan fiber (100g dry)."},
  "curd":{u:"g",c:60,p:3.1,k:4.7,f:3.3,d:"Gut probiotics + calcium (100g)."},
  "milk":{u:"g",c:62,p:3.2,k:4.8,f:3.3,d:"Whey + casein protein (100ml)."}
};
var items=[], goals={c:1850,p:130,k:195,f:60}, combos=[], hist=[];
try {
  var sc=JSON.parse(localStorage.getItem("ms_c")||"{}"); for(var x in sc) DB[x]=sc[x];
  items=JSON.parse(localStorage.getItem("ms_i")||"[]");
  var sg=JSON.parse(localStorage.getItem("ms_g")||"null"); if(sg&&sg.c) goals=sg;
  combos=JSON.parse(localStorage.getItem("ms_m")||"[]");
  hist=JSON.parse(localStorage.getItem("ms_h")||"[]");
} catch(e){}

function qty(s){
  var isG=/\d+(\.\d+)?\s*(g|gm|gms|gram|grams|ml)\b/.test(s), isTb=/\b(tbsp|tablespoon|tablespoons)\b/.test(s);
  if(/\bhalf\b|\b1\/2\b/.test(s)) return {q:isTb?1.5:0.5,g:false,tb:isTb,rq:0.5};
  var d="",on=false;
  for(var i=0;i<s.length;i++){var ch=s.charAt(i);if((ch>="0"&&ch<="9")||(ch==="."&&on)){d+=ch;on=true;}else if(on)break;}
  var n=parseFloat(d), b=(!isNaN(n)&&n>0)?n:1;
  return {q:isTb?b*3:b,g:isG,tb:isTb,rq:b};
}

function draw(){
  try{localStorage.setItem("ms_i",JSON.stringify(items));localStorage.setItem("ms_g",JSON.stringify(goals));}catch(e){}
  document.getElementById("lc").textContent="Kcal/"+goals.c;
  document.getElementById("lp").textContent="Pro/"+goals.p+"g";
  document.getElementById("lk").textContent="Carb/"+goals.k+"g";
  document.getElementById("lf").textContent="Fat/"+goals.f+"g";
  var c=0,p=0,k=0,f=0,box=document.getElementById("ls"); box.innerHTML="";
  items.forEach(function(it,idx){
    c+=it.c;p+=it.p;k+=it.k;f+=it.f;
    var r=document.createElement("div"); r.style.cssText="background:#1e293b;padding:10px;border-radius:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center";
    r.innerHTML="<div><b style='text-transform:capitalize'>"+it.n+"</b><div style='font-size:0.8rem;color:#94a3b8'>"+it.c+" kcal | P:"+it.p+"g | C:"+it.k+"g | F:"+it.f+"g</div></div>";
    var b=document.createElement("button"); b.textContent="X"; b.style.cssText="background:none;border:0;color:#ef4444;font-weight:bold";
    b.onclick=function(){items.splice(idx,1);draw();}; r.appendChild(b); box.appendChild(r);
  });
  document.getElementById("vc").textContent=Math.round(c);
  document.getElementById("vp").textContent=Math.round(p)+"g";
  document.getElementById("vk").textContent=Math.round(k)+"g";
  document.getElementById("vf").textContent=Math.round(f)+"g";
  var rc=Math.round(goals.c-c), rp=Math.round(goals.p-p), el=document.getElementById("tip");
  el.textContent = rp<=0 ? "Protein goal hit! "+Math.max(0,rc)+" kcal left." : "Need "+rp+"g protein in "+rc+" kcal: try "+Math.ceil(rp/3.6)+" egg whites or "+Math.round((rp/52)*100)+"g soya.";
}

function drawInfo(q){
  var box=document.getElementById("il"); box.innerHTML=""; q=(q||"").trim().toLowerCase();
  Object.keys(DB).filter(function(k){return !q||k.indexOf(q)!==-1;}).forEach(function(k){
    var it=DB[k], d=document.createElement("div");
    d.style.cssText="background:#0f172a;padding:8px;border-radius:6px;margin-bottom:6px;border-left:2px solid #10b981";
    d.innerHTML="<div style='display:flex;justify-content:space-between'><b style='text-transform:capitalize;font-size:0.84rem'>"+k+"</b><span style='color:#10b981;font-size:0.75rem'>"+it.c+" kcal/"+(it.u==="g"?"100g":"svg")+"</span></div><div style='font-size:0.74rem;color:#94a3b8'>P:"+it.p+"g | C:"+it.k+"g | F:"+it.f+"g</div><div style='font-size:0.73rem;color:#cbd5e1'>"+(it.d||"Custom item")+"</div>";
    box.appendChild(d);
  });
}

function drawHist(){
  try{localStorage.setItem("ms_h",JSON.stringify(hist));}catch(e){}
  var stk=document.getElementById("stk"); stk.innerHTML="";
  for(var i=6;i>=0;i--){
    var e=hist.slice(i,i+1).pop(), d=document.createElement("div"), hit=e&&e.p>=goals.p*0.9&&e.c<=goals.c+100;
    d.style.cssText="flex:1;padding:6px 2px;border-radius:6px;text-align:center;font-size:0.68rem;background:"+(e?(hit?"#10b981;color:#052e16;font-weight:bold":"#f59e0b;color:#0f172a"):"#0f172a;color:#64748b");
    d.textContent=e?e.d.slice(0,6):"-"; stk.appendChild(d);
  }
  var hl=document.getElementById("hl"); hl.innerHTML="";
  hist.forEach(function(h,idx){
    var r=document.createElement("div"); r.style.cssText="display:flex;justify-content:space-between;background:#0f172a;padding:6px 8px;border-radius:6px;margin-bottom:4px;font-size:0.76rem";
    r.innerHTML="<span><b>"+h.d+"</b>"+(h.w?" ("+h.w+"kg)":"")+": "+h.c+" kcal | "+h.p+"g P</span>";
    var dl=document.createElement("button"); dl.textContent="X"; dl.style.cssText="background:none;border:0;color:#ef4444;font-weight:bold";
    dl.onclick=function(){hist.splice(idx,1);drawHist();}; r.appendChild(dl); hl.appendChild(r);
  });
}

function drawCombos(){
  try{localStorage.setItem("ms_m",JSON.stringify(combos));}catch(e){}
  var box=document.getElementById("cb"); box.innerHTML="";
  combos.forEach(function(cm,idx){
    var w=document.createElement("div"); w.style.cssText="display:inline-flex;background:#1e293b;border:1px solid #334155;border-radius:99px";
    var b=document.createElement("button"); b.textContent="+ "+cm.name; b.style.cssText="background:none;border:0;color:#f8fafc;padding:5px 9px;font-size:0.75rem";
    b.onclick=function(){cm.list.forEach(function(x){items.unshift({n:x.n,c:x.c,p:x.p,k:x.k,f:x.f});});draw();};
    var d=document.createElement("button"); d.textContent="x"; d.style.cssText="background:none;border:0;color:#94a3b8;padding:5px 7px;font-size:0.72rem";
    d.onclick=function(){combos.splice(idx,1);drawCombos();}; w.appendChild(b); w.appendChild(d); box.appendChild(w);
  });
}

["0.5 ","1 ","2 ","50g ","100g ","150g ","1 tsp "].forEach(function(q){
  var b=document.createElement("button"); b.textContent=q.trim(); b.style.cssText="background:#1e293b;color:#cbd5e1;border:1px solid #334155;padding:4px 8px;border-radius:6px;font-size:0.74rem";
  b.onclick=function(){var bx=document.getElementById("in"),v=bx.value;bx.value=v+(v&&!/[\s,]$/.test(v)?", ":"")+q;bx.focus();};
  document.getElementById("qb").appendChild(b);
});

document.getElementById("in").oninput=function(){
  var ac=document.getElementById("ac-box"); ac.innerHTML="";
  var last=this.value.toLowerCase().split(/,|\band\b|\+|&/).pop().trim().replace(/^[\d.\s]+/,"");
  if(last.length<2)return;
  Object.keys(DB).filter(function(k){return k.indexOf(last)!==-1;}).slice(0,5).forEach(function(m){
    var p=document.createElement("button"); p.textContent=m; p.style.cssText="background:#334155;color:#10b981;border:0;padding:4px 9px;border-radius:99px;font-size:0.75rem";
    p.onclick=function(){var bx=document.getElementById("in"),i=bx.value.toLowerCase().lastIndexOf(last);if(i!==-1)bx.value=bx.value.slice(0,i)+m+", ";ac.innerHTML="";bx.focus();};
    ac.appendChild(p);
  });
};

document.getElementById("is").oninput=function(){drawInfo(this.value);};
document.getElementById("go").onclick=function(){
  var st=document.getElementById("st"); st.textContent=""; document.getElementById("ac-box").innerHTML="";
  var inp=document.getElementById("in"), raw=inp.value.trim().toLowerCase(); if(!raw){st.textContent="Enter a food.";return;}
  var keys=Object.keys(DB).sort(function(a,b){return b.length-a.length;}), parts=raw.split(/,|\band\b|\+|&/), found=0;

  ["0.5 ","1 ","2 ","50g ","100g ","150g ","1 tsp "].forEach(function(q){
  var b=document.createElement("button"); b.textContent=q.trim(); b.style.cssText="background:#1e293b;color:#cbd5e1;border:1px solid #334155;padding:4px 8px;border-radius:6px;font-size:0.74rem";
  b.onclick=function(){var bx=document.getElementById("in"),v=bx.value;bx.value=v+(v&&!/[\s,]$/.test(v)?", ":"")+q;bx.focus();};
  document.getElementById("qb").appendChild(b);
});

document.getElementById("in").oninput=function(){
  var ac=document.getElementById("ac-box"); ac.innerHTML="";
  var last=this.value.toLowerCase().split(/,|\band\b|\+|&/).pop().trim().replace(/^[\d.\s]+/,"");
  if(last.length<2)return;
  Object.keys(DB).filter(function(k){return k.indexOf(last)!==-1;}).slice(0,5).forEach(function(m){
    var p=document.createElement("button"); p.textContent=m; p.style.cssText="background:#334155;color:#10b981;border:0;padding:4px 9px;border-radius:99px;font-size:0.75rem";
    p.onclick=function(){var bx=document.getElementById("in"),i=bx.value.toLowerCase().lastIndexOf(last);if(i!==-1)bx.value=bx.value.slice(0,i)+m+", ";ac.innerHTML="";bx.focus();};
    ac.appendChild(p);
  });
};

document.getElementById("is").oninput=function(){drawInfo(this.value);};
document.getElementById("go").onclick=function(){
  var st=document.getElementById("st"); st.textContent=""; document.getElementById("ac-box").innerHTML="";
  var inp=document.getElementById("in"), raw=inp.value.trim().toLowerCase(); if(!raw){st.textContent="Enter a food.";return;}
  var keys=Object.keys(DB).sort(function(a,b){return b.length-a.length;}), parts=raw.split(/,|\band\b|\+|&/), found=0;
  parts.forEach(function(pt){
    var cl=pt.trim(); if(!cl)return; var pq=qty(cl);
    for(var i=0;i<keys.length;i++){
      var key=keys.slice(i,i+1).toString();
      if(cl.indexOf(key)!==-1){
        var fd=DB[key], m=pq.q, lbl=(pq.tb?pq.rq+" tbsp ":pq.q+" x ")+key;
        if(fd.u==="g"){var gm=pq.g?pq.q:pq.q*100;m=gm/100;lbl=gm+"g "+key;}
        items.unshift({n:lbl,c:Math.round(fd.c*m),p:+(fd.p*m).toFixed(1),k:+(fd.k*m).toFixed(1),f:+(fd.f*m).toFixed(1)}); found++; break;
      }
    }
  });
  if(!found){st.textContent="Not in list. Tap + Food!";return;} inp.value=""; draw();
};

function tog(id){["pg","pf","pi","ph"].forEach(function(x){var e=document.getElementById(x);e.style.display=x===id&&e.style.display==="none"?"block":"none";});}
document.getElementById("bg").onclick=function(){tog("pg");};
document.getElementById("bf").onclick=function(){tog("pf");};
document.getElementById("bi").onclick=function(){tog("pi");drawInfo("");};
document.getElementById("bh").onclick=function(){tog("ph");drawHist();};
document.getElementById("br").onclick=function(){items=[];draw();};
document.getElementById("svw").onclick=function(){
  var c=0,p=0;items.forEach(function(it){c+=it.c;p+=it.p;});
  var w=parseFloat(document.getElementById("mw").value)||0, d=new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short"});
  hist.unshift({d:d,c:Math.round(c),p:Math.round(p),w:w}); document.getElementById("mw").value=""; drawHist();
};
document.getElementById("bc").onclick=function(){
  if(!items.length)return; var n=prompt("Combo name:"); if(!n)return;
  combos.push({name:n.trim(),list:JSON.parse(JSON.stringify(items))}); drawCombos();
};
document.getElementById("bs").onclick=function(){
  var c=0,p=0,k=0,f=0,l=[]; items.forEach(function(it){c+=it.c;p+=it.p;k+=it.k;f+=it.f;l.push("- "+it.n+" ("+it.c+" kcal)");});
  var m="Macro Snap:\nCal: "+Math.round(c)+"/"+goals.c+"\nPro: "+Math.round(p)+"/"+goals.p+"g\nCarb: "+Math.round(k)+"/"+goals.k+"g\nFat: "+Math.round(f)+"/"+goals.f+"g\n\n"+l.join("\n");
  if(navigator.share)navigator.share({title:"Macro Snap",text:m}).catch(function(){}); else alert(m);
};
document.getElementById("sg").onclick=function(){
  var sx=document.getElementById("sx").value,ag=+document.getElementById("ag").value,ht=+document.getElementById("ht").value,wt=+document.getElementById("wt").value,ac=+document.getElementById("ac").value,gl=+document.getElementById("gl").value;
  if(!ag||!ht||!wt)return; var bmr=(10*wt)+(6.25*ht)-(5*ag)+(sx==="m"?5:-161), cal=Math.max(sx==="m"?1500:1200,Math.round((bmr*ac)+gl)), pro=Math.round(wt*1.8), fat=Math.max(40,Math.round((cal*0.27)/9));
  goals={c:cal,p:pro,k:Math.round(Math.max(100,cal-(pro*4)-(fat*9))/4),f:fat}; document.getElementById("pg").style.display="none"; draw();
};
document.getElementById("sf").onclick=function(){
  var n=document.getElementById("fn").value.trim().toLowerCase(),u=document.getElementById("fu").value,p=+document.getElementById("fp").value||0,k=+document.getElementById("fc").value||0,f=+document.getElementById("ff").value||0;
  if(!n)return; DB[n]={u:u,c:Math.round(p*4+k*4+f*9),p:p,k:k,f:f,d:"Custom item"};
  try{var sc=JSON.parse(localStorage.getItem("ms_c")||"{}");sc[n]=DB[n];localStorage.setItem("ms_c",JSON.stringify(sc));}catch(e){}
  document.getElementById("fn").value="";document.getElementById("fp").value="";document.getElementById("fc").value="";document.getElementById("ff").value="";document.getElementById("pf").style.display="none";
};
drawCombos(); draw();
document.getElementById("st").textContent="Ready!";
  
