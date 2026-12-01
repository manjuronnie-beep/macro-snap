var DB = {
  "egg white":{u:"p",c:17,p:3.6,k:0.2,f:0.1},
  "whole egg":{u:"p",c:72,p:6.3,k:0.4,f:5},
  "egg":{u:"p",c:72,p:6.3,k:0.4,f:5},
  "egg bhurji":{u:"p",c:165,p:12.5,k:2,f:12},
  "roti":{u:"p",c:104,p:3,k:22,f:0.4},
  "chapati":{u:"p",c:104,p:3,k:22,f:0.4},
  "jowar roti":{u:"p",c:115,p:3.4,k:24,f:0.6},
  "jolada rotti":{u:"p",c:115,p:3.4,k:24,f:0.6},
  "ragi mudde":{u:"p",c:180,p:4,k:38,f:0.8},
  "besan chilla":{u:"p",c:130,p:6.5,k:16,f:4.5},
  "pea protein":{u:"p",c:120,p:25,k:2,f:1.5},
  "whey":{u:"p",c:120,p:24,k:3,f:1.5},
  "idli":{u:"p",c:58,p:2,k:12,f:0.4},
  "dosa":{u:"p",c:168,p:4,k:29,f:3.7},
  "dal":{u:"p",c:150,p:8,k:22,f:3},
  "sambar":{u:"p",c:110,p:4,k:16,f:3},
  "poha":{u:"p",c:250,p:4,k:45,f:6},
  "upma":{u:"p",c:210,p:5,k:34,f:6},
  "chaas":{u:"p",c:60,p:3.1,k:4.7,f:3.3},
  
  "banana":{u:"p",c:105,p:1.3,k:27,f:0.4},
  "ghee":{u:"p",c:45,p:0,k:0,f:5},
  "oil":{u:"p",c:40,p:0,k:0,f:4.5},
  "chicken breast":{u:"g",c:165,p:31,k:0,f:3.6},
  "paneer":{u:"g",c:265,p:18,k:3.5,f:20},
  "soya chunks":{u:"g",c:345,p:52,k:33,f:0.5},
  "sprouts":{u:"g",c:95,p:7.5,k:15,f:0.5},
  "rice":{u:"g",c:130,p:2.7,k:28,f:0.3},
  "oats":{u:"g",c:389,p:16.9,k:66,f:6.9},
  "curd":{u:"g",c:60,p:3.1,k:4.7,f:3.3},
  "skimmed milk powder":{u:"g",c:358,p:35,k:52,f:1},
  
};
var items=[], goals={c:1850,p:130,k:195,f:60}, combos=[];
try {
  var sc=JSON.parse(localStorage.getItem("ms_c")||"{}");
  for(var x in sc) DB[x]=sc[x];
  items=JSON.parse(localStorage.getItem("ms_i")||"[]");
  var sg=JSON.parse(localStorage.getItem("ms_g")||"null");
  if(sg&&sg.c) goals=sg;
  combos=JSON.parse(localStorage.getItem("ms_m")||"[]");
} catch(e){}

function qty(s) {
  var isG=/\d+(\.\d+)?\s*(g|gm|gms|gram|grams|ml)\b/.test(s);
  if(/\bhalf\b|\b1\/2\b/.test(s)) return {q:0.5, g:false};
  var d="", on=false;
  for(var i=0; i<s.length; i++) {
    var ch=s.charAt(i);
    if((ch>="0"&&ch<="9")||(ch==="."&&on)) { d+=ch; on=true; }
    else if(on) break;
  }
  var n=parseFloat(d);
  return {q:(!isNaN(n)&&n>0)?n:1, g:isG};
}

function logText(raw) {
  var keys=Object.keys(DB).sort(function(a,b){return b.length-a.length;});
  var parts=raw.toLowerCase().split(/,|\band\b|\+|&/), found=0;
  parts.forEach(function(pt) {
    var cl=pt.trim(); if(!cl) return;
    var pq=qty(cl);
    for(var i=0; i<keys.length; i++) {
      var key=keys.slice(i,i+1).toString();
      if(cl.indexOf(key)!==-1) {
        var fd=DB[key], m=pq.q, lbl=pq.q+" x "+key;
        if(fd.u==="g") {
          var gm=pq.g?pq.q:pq.q*100;
          m=gm/100; lbl=gm+"g "+key;
        }
        items.unshift({
          n:lbl, c:Math.round(fd.c*m),
          p:+(fd.p*m).toFixed(1), k:+(fd.k*m).toFixed(1),
          f:+(fd.f*m).toFixed(1)
        });
        found++; break;
      }
    }
  });
  return found;
}
function draw() {
  try {
    localStorage.setItem("ms_i",JSON.stringify(items));
    localStorage.setItem("ms_g",JSON.stringify(goals));
  } catch(e){}
  document.getElementById("lc").textContent="Kcal/"+goals.c;
  document.getElementById("lp").textContent="Pro/"+goals.p+"g";
  document.getElementById("lk").textContent="Carb/"+goals.k+"g";
  document.getElementById("lf").textContent="Fat/"+goals.f+"g";
  var c=0,p=0,k=0,f=0,box=document.getElementById("ls");
  box.innerHTML="";
  items.forEach(function(it,idx) {
    c+=it.c; p+=it.p; k+=it.k; f+=it.f;
    var r=document.createElement("div");
    r.style.cssText="background:#1e293b;padding:10px;border-radius:8px;"+
      "margin-bottom:6px;display:flex;justify-content:space-between";
    r.innerHTML="<div><b style='text-transform:capitalize'>"+it.n+
      "</b><div style='font-size:0.8rem;color:#94a3b8'>"+it.c+
      " kcal | P:"+it.p+"g | C:"+it.k+"g | F:"+it.f+"g</div></div>";
    var b=document.createElement("button"); b.textContent="X";
    b.style.cssText="background:none;border:0;color:#ef4444;font-weight:bold";
    b.onclick=function(){items.splice(idx,1);draw();};
    r.appendChild(b); box.appendChild(r);
  });
  document.getElementById("vc").textContent=Math.round(c);
  document.getElementById("vp").textContent=Math.round(p)+"g";
  document.getElementById("vk").textContent=Math.round(k)+"g";
  document.getElementById("vf").textContent=Math.round(f)+"g";
}

document.getElementById("go").onclick=function() {
  var st=document.getElementById("st"); st.textContent="";
  var inp=document.getElementById("in"), raw=inp.value.trim();
  if(!raw){st.textContent="Enter a food.";return;}
  if(!logText(raw)){st.textContent="Not in list!";return;}
  inp.value=""; draw();
};

document.getElementById("br").onclick=function() {
  items=[]; try{localStorage.setItem("ms_i","[]");}catch(e){}
  document.getElementById("in").value="";
  document.getElementById("st").textContent="Day reset!"; draw();
};

draw();
document.getElementById("st").textContent="Ready!";
