// Page de commande : préremplissage depuis l'URL, montant, email structuré.
(function () {
  var form = document.getElementById("order-form");
  if (!form) return;
  var select = document.getElementById("prestation");
  var amount = document.getElementById("montant");

  function setAmount() {
    var opt = select.options[select.selectedIndex];
    var p = opt ? opt.getAttribute("data-price") : "";
    if (p) amount.value = p;
  }

  var params = new URLSearchParams(window.location.search);
  var item = params.get("item");
  var price = params.get("price");
  if (item) {
    var found = false;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value.toLowerCase() === item.toLowerCase()) {
        select.selectedIndex = i; found = true; break;
      }
    }
    if (!found) {
      var o = document.createElement("option");
      o.value = item; o.textContent = item; o.setAttribute("data-price", price || "");
      select.appendChild(o); select.value = item;
    }
  }
  if (price) amount.value = price.replace(/[^0-9.]/g, ""); else setAmount();
  select.addEventListener("change", setAmount);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var get = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ""; };
    var body = [
      "Bonjour,", "",
      "Je souhaite commander : " + get("prestation"),
      "Montant indiqué : " + get("montant") + " MAD", "",
      "Nom : " + get("nom"),
      "Entreprise : " + get("entreprise"),
      "Email : " + get("email"),
      "Téléphone : " + get("telephone"),
      "Langue : " + get("langue"),
      "Délai souhaité : " + get("delai"), "",
      "Contexte / besoin :", get("besoin"), "",
      "Je comprends que la commande ne sera traitée qu'après vérification du virement.",
      "Merci."
    ].join("\n");
    window.location.href = "mailto:eljayayoub5@gmail.com?subject=" +
      encodeURIComponent("Commande — " + get("prestation")) +
      "&body=" + encodeURIComponent(body);
    var note = form.querySelector(".form-note");
    if (note) note.textContent = "Votre messagerie va s'ouvrir avec la demande pré-remplie. Si elle ne s'ouvre pas, écrivez à eljayayoub5@gmail.com.";
  });
})();
