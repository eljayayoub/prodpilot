// Formulaire de devis sans serveur : compose un email pré-rempli.
(function () {
  document.querySelectorAll("form.quote-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var get = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ""; };
      var service = form.getAttribute("data-service") || "Service ProdPilot";
      var lines = [
        "Bonjour,",
        "",
        "Je souhaite un devis pour : " + service,
        "",
        "Nom : " + get("nom"),
        "Entreprise : " + get("entreprise"),
        "Fonction : " + get("fonction"),
        "Email : " + get("email"),
        "Taille de l'atelier : " + get("taille"),
        "Données disponibles : " + get("donnees"),
        "Délai souhaité : " + get("delai"),
        "",
        "Contexte / besoin :",
        get("besoin"),
        "",
        "Merci."
      ];
      var subject = "Devis — " + service;
      window.location.href = "mailto:eljayayoub5@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      var note = form.querySelector(".form-note");
      if (note) { note.textContent = "Votre logiciel de messagerie va s'ouvrir avec le message pré-rempli. S'il ne s'ouvre pas, écrivez à eljayayoub5@gmail.com."; }
    });
  });
})();
