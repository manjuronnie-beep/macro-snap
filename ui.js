var pBox = document.getElementById("panels");
function mk(id, html) {
  var d = document.createElement("div");
  d.id = id;
  d.style.cssText = "display:none;background:#1e293b;" +
    "padding:10px;border-radius:8px;margin-bottom:10px";
  d.innerHTML = html;
  pBox.appendChild(d);
}
var inpS = "padding:8px;background:#0f172a;color:#fff;border:1px solid #334155;";
mk("pg", '<div style="display:flex;gap:6px;margin-bottom:6px">' +
  '<select id="sx" style="width:50%;' + inpS + '"><option value="m">Male</option><option value="f">Female</option></select>' +
  '<input id="ag" type="number" placeholder="Age" style="width:50%;' + inpS + '"></div>' +
  '<div style="display:flex;gap:6px;margin-bottom:6px">' +
  '<input id="ht" type="number" placeholder="Height cm" style="width:50%;' + inpS + '">' +
  '<input id="wt" type="number" placeholder="Weight kg" style="width:50%;' + inpS + '"></div>' +
  '<div style="display:flex;gap:6px;margin-bottom:6px">' +
  '<select id="ac" style="width:50%;' + inpS + '"><option value="1.2">Sedentary</option><option value="1.375">Light</option><option value="1.55" selected>Moderate</option><option value="1.725">Heavy</option></select>' +
  '<select id="gl" style="width:50%;' + inpS + '"><option value="-500">Fat Loss</option><option value="0">Maintain</option><option value="300">Muscle Gain</option></select></div>' +
  '<button id="sg" style="width:100%;padding:9px;background:#10b981;color:#052e16;font-weight:bold;border:0;border-radius:6px">Save My Targets</button>');
mk("pp", '<div style="display:flex;justify-content:space-between;margin-bottom:8px"><b style="color:#10b981">Smart Diet Plan</b><select id="pd" style="padding:5px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:6px"><option value="eg">Veg + Eggs</option><option value="vg">Pure Veg</option><option value="nv">Non-Veg</option></select></div><div id="pl"></div>');
mk("pf", '<input id="fn" placeholder="Food name" style="width:100%;margin-bottom:6px;box-sizing:border-box;' + inpS + '"><select id="fu" style="width:100%;margin-bottom:6px;' + inpS + '"><option value="p">Per 1 Piece</option><option value="g">Per 100g</option></select><div style="display:flex;gap:6px;margin-bottom:6px"><input id="fp" type="number" placeholder="Pro" style="width:33%;' + inpS + '"><input id="fc" type="number" placeholder="Carb" style="width:33%;' + inpS + '"><input id="ff" type="number" placeholder="Fat" style="width:33%;' + inpS + '"></div><button id="sf" style="width:100%;padding:8px;background:#10b981;color:#052e16;font-weight:bold;border:0;border-radius:6px">Save Food</button>');
mk("pi", '<b style="color:#10b981;display:block;margin-bottom:6px">Nutrition Guide</b><input id="is" placeholder="Search food..." style="width:100%;margin-bottom:8px;box-sizing:border-box;' + inpS + '"><div id="il" style="max-height:180px;overflow-y:auto"></div>');
mk("ph", '<b style="display:block;margin-bottom:6px">7-Day Log</b><div id="stk" style="display:flex;gap:6px;margin-bottom:8px"></div><div style="display:flex;gap:6px;margin-bottom:8px"><input id="mw" type="number" step="0.1" placeholder="Weight kg" style="width:55%;' + inpS + '"><button id="svw" style="width:45%;padding:8px;background:#10b981;color:#052e16;font-weight:bold;border:0;border-radius:6px">Save Day</button></div><div id="hl" style="max-height:140px;overflow-y:auto"></div>');
