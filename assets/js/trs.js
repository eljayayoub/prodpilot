// Calculateur TRS / OEE — ProdPilot. Aucune donnée n'est envoyée.
(function () {
  var ids = ["open", "planned", "unplanned", "cycle", "good", "scrap"];
  var els = {};
  ids.forEach(function (id) { els[id] = document.getElementById(id); });

  function num(id) {
    var v = parseFloat(els[id].value);
    return isFinite(v) && v >= 0 ? v : 0;
  }
  function pct(x) { return (x * 100).toFixed(1).replace(".", ",") + " %"; }

  function compute() {
    var open = num("open"), planned = num("planned"), unplanned = num("unplanned");
    var cycle = num("cycle"), good = num("good"), scrap = num("scrap");

    var required = Math.max(0, open - planned);
    var run = Math.max(0, required - unplanned);
    var total = good + scrap;
    var theoretical = cycle > 0 ? run / cycle : 0;

    var D = required > 0 ? run / required : 0;
    var P = theoretical > 0 ? total / theoretical : 0;
    var Q = total > 0 ? good / total : 0;
    var OEE = D * P * Q;

    D = Math.min(D, 1); P = Math.min(P, 1.5); Q = Math.min(Q, 1); OEE = D * P * Q;

    document.getElementById("oee").textContent = pct(OEE);
    document.getElementById("d").textContent = pct(D);
    document.getElementById("p").textContent = pct(P);
    document.getElementById("q").textContent = pct(Q);
    document.getElementById("bar").style.width = Math.min(100, OEE * 100) + "%";

    var stopLoss = unplanned;
    var perfLoss = cycle > 0 ? Math.max(0, run - total * cycle) : 0;
    var qualLoss = cycle * scrap;
    document.getElementById("loss-stop").textContent = Math.round(stopLoss) + " min";
    document.getElementById("loss-perf").textContent = Math.round(perfLoss) + " min";
    document.getElementById("loss-qual").textContent = Math.round(qualLoss) + " min";

    var wa = document.getElementById("wa-review");
    if (wa) {
      var msg = "Bonjour, je souhaite faire vérifier mon calcul TRS. " +
        "TRS " + pct(OEE) + " (D " + pct(D) + ", P " + pct(P) + ", Q " + pct(Q) + "). " +
        "Arrêts non planifiés " + Math.round(stopLoss) + " min, perte vitesse " + Math.round(perfLoss) +
        " min, perte qualité " + Math.round(qualLoss) + " min. [réf: calculateur]";
      wa.href = "https://wa.me/212660090664?text=" + encodeURIComponent(msg);
    }

    var verdict = document.getElementById("verdict");
    if (open <= 0 || total <= 0) {
      verdict.textContent = "Renseignez vos chiffres pour obtenir une lecture.";
      return;
    }
    var weakest = [["disponibilité", D], ["performance", P], ["qualité", Q]]
      .sort(function (a, b) { return a[1] - b[1]; })[0];
    var level = OEE >= 0.85 ? "bon niveau" : OEE >= 0.7 ? "niveau correct" : "chantier prioritaire";
    verdict.textContent = "TRS de " + pct(OEE) + " : " + level + ". Le facteur le plus faible est la " +
      weakest[0] + " (" + pct(weakest[1]) + ") — c'est là que se trouve le gain le plus rapide.";
  }

  ids.forEach(function (id) {
    els[id].addEventListener("input", compute);
  });
  compute();
})();
