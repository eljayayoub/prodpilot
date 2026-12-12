// Page de commande : préremplissage depuis l'URL, montant, email structuré.
// Localisé FR / AR / EN selon <html lang="...">.
(function () {
  var form = document.getElementById("order-form");
  if (!form) return;
  var select = document.getElementById("prestation");
  var amount = document.getElementById("montant");
  var LANG = (document.documentElement.lang || "fr").slice(0, 2);

  var ALIASES = {
    ar: {
      "Diagnostic données": "تشخيص البيانات",
      "Tableau de bord KPI de production": "لوحة مؤشرات أداء الإنتاج KPI",
      "Tableau de bord OEE / TRS": "لوحة OEE / TRS"
    }
  };

  var L = {
    fr: {
      subject: "Commande — ",
      lines: function (g) {
        return [
          "Bonjour,", "",
          "Je souhaite commander : " + g("prestation"),
          "Montant indiqué : " + g("montant") + " MAD", "",
          "Nom : " + g("nom"),
          "Entreprise : " + g("entreprise"),
          "Email : " + g("email"),
          "Téléphone : " + g("telephone"),
          "Langue : " + g("langue"),
          "Délai souhaité : " + g("delai"), "",
          "Contexte / besoin :", g("besoin"), "",
          "Je comprends que la commande ne sera traitée qu'après vérification du virement.",
          "Merci."
        ].join("\n");
      },
      note: "Votre messagerie va s'ouvrir avec la demande pré-remplie. Si elle ne s'ouvre pas, écrivez à eljayayoub5@gmail.com."
    },
    ar: {
      subject: "طلب خدمة — ",
      lines: function (g) {
        return [
          "مرحبًا،", "",
          "أرغب في طلب: " + g("prestation"),
          "المبلغ المذكور: " + g("montant") + " MAD", "",
          "الاسم: " + g("nom"),
          "الشركة: " + g("entreprise"),
          "البريد: " + g("email"),
          "الهاتف: " + g("telephone"),
          "لغة العمل: " + g("langue"),
          "الأجل: " + g("delai"), "",
          "السياق والحاجة:", g("besoin"), "",
          "أفهم أن الطلب لن يُعالج إلا بعد التحقق من التحويل البنكي.",
          "شكرًا."
        ].join("\n");
      },
      note: "سيفتح تطبيق البريد برسالة جاهزة. إن لم يفتح، اكتب إلى eljayayoub5@gmail.com."
    },
    en: {
      subject: "Order — ",
      lines: function (g) {
        return [
          "Hello,", "",
          "I would like to order: " + g("prestation"),
          "Amount: " + g("montant") + " MAD", "",
          "Name: " + g("nom"),
          "Company: " + g("entreprise"),
          "Email: " + g("email"),
          "Phone: " + g("telephone"),
          "Working language: " + g("langue"),
          "Requested deadline: " + g("delai"), "",
          "Context / need:", g("besoin"), "",
          "I understand the order is processed only after the bank transfer is verified.",
          "Thank you."
        ].join("\n");
      },
      note: "Your mail app will open with the request filled in. If it does not, write to eljayayoub5@gmail.com."
    }
  }[LANG] || null;
  if (!L) { L = { subject: "Commande — ", lines: function () { return ""; }, note: "" }; }

  function localizeItem(value) {
    var map = ALIASES[LANG];
    if (!map) return value;
    var k = Object.keys(map).find(function (key) { return key.toLowerCase() === value.toLowerCase(); });
    return k ? map[k] : value;
  }

  function setAmount() {
    var opt = select.options[select.selectedIndex];
    var p = opt ? opt.getAttribute("data-price") : "";
    if (p) amount.value = p;
  }

  var params = new URLSearchParams(window.location.search);
  var item = params.get("item");
  var price = params.get("price");
  if (item) {
    item = localizeItem(item);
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
    var body = L.lines(get);
    window.location.href = "mailto:eljayayoub5@gmail.com?subject=" +
      encodeURIComponent(L.subject + get("prestation")) +
      "&body=" + encodeURIComponent(body);
    var note = form.querySelector(".form-note");
    if (note) note.textContent = L.note;
  });
})();
