function drawPlan() {
  var mode = document.getElementById("pd").value;
  var sc = goals.c / 1850;
  var r = Math.max(1, Math.round(2 * sc));
  var rc = Math.max(100, Math.round((150*sc)/25)*25);
  var ch = Math.max(100, Math.round((150*sc)/25)*25);
  var sy = Math.max(40, Math.round((50*sc)/10)*10);
  var pn = Math.max(75, Math.round((100*sc)/25)*25);
  var ew = Math.max(4, Math.round(6 * sc));
  var meals = mode === "eg" ? [
    {t:"Breakfast", txt: ew+" egg white, 2 whole egg, "+r+" jowar roti"},
    {t:"Lunch", txt: "1 dal, "+rc+"g rice, 100g curd, 1 tsp ghee"},
    {t:"Snack", txt: "1 pea protein, 1 banana"},
    {t:"Dinner", txt: sy+"g soya chunks, "+r+" chapati, 1 tsp oil"}
  ] : mode === "vg" ? [
    {t:"Breakfast", txt: "2 besan chilla, 100g curd, 1 tsp ghee"},
    {t:"Lunch", txt: "1 dal, "+rc+"g rice, "+sy+"g soya chunks, 1 tsp oil"},
    {t:"Snack", txt: "1 pea protein, 50g sprouts"},
    {t:"Dinner", txt: pn+"g paneer, "+r+" jowar roti, 1 tsp oil"}
  ] : [
    {t:"Breakfast", txt: "4 egg white, 2 whole egg, "+r+" chapati"},
    {t:"Lunch", txt: ch+"g chicken breast, "+rc+"g rice, 1 tsp ghee"},
    {t:"Snack", txt: "1 whey, 1 banana"},
    {t:"Dinner", txt: ch+"g chicken breast, "+r+" jowar roti, 1 tsp oil"}
  ];
  var box = document.getElementById("pl");
  box.innerHTML = "";
  meals.forEach(function(m) {
    var d = document.createElement("div");
    d.style.cssText = "background:#0f172a;padding:8px;" +
      "border-radius:6px;margin-bottom:6px;display:flex;" +
      "justify-content:space-between;align-items:center";
    d.innerHTML = "<div><b style='color:#10b981;font-size:0.78rem'>" +
      m.t + "</b><div style='font-size:0.75rem;color:#cbd5e1'>" +
      m.txt + "</div></div>";
    var b = document.createElement("button");
    b.textContent = "+ Log";
    b.style.cssText = "background:#10b981;color:#052e16;" +
      "border:0;padding:5px 9px;border-radius:6px;font-weight:bold";
    b.onclick = function() {
      logText(m.txt); draw();
      document.getElementById("st").textContent = "Logged " + m.t;
    };
    d.appendChild(b); box.appendChild(d);
  });
}
