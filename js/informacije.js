(function () {
  "use strict";

  const obrazec = document.getElementById("kalkulator");
  const poljeNarocil = document.getElementById("narocila");
  const poljePriprave = document.getElementById("priprava");
  const rezultat = document.getElementById("rezultat");
  const opis = document.getElementById("rezultat-opis");

  if (!obrazec || !poljeNarocil || !poljePriprave || !rezultat || !opis) {
    return;
  }

  function beriStevilo(polje, najmanj, najvec) {
    const vrednost = polje.value.trim();

    if (vrednost === "") {
      return null;
    }

    const stevilo = Number(vrednost);

    if (!Number.isInteger(stevilo) || stevilo < najmanj || stevilo > najvec) {
      return null;
    }

    return stevilo;
  }

  function narisi(narocila, priprava) {
    const minute = narocila * priprava;

    let vrednost = minute + " min";

    if (minute >= 60) {
      const ure = Math.floor(minute / 60);
      const ostalo = minute % 60;
      vrednost += " (" + ure + " h" + (ostalo > 0 ? " " + ostalo + " min" : "") + ")";
    }

    rezultat.textContent = vrednost;

    if (narocila === 0) {
      opis.textContent = "Pred tabo ni naročil, zato ni čakanja.";
      return;
    }

    opis.textContent =
      "Število naročil pred tabo: " + narocila +
      " · čas priprave enega naročila: " + priprava + " min.";
  }

  obrazec.addEventListener("submit", function (dogodek) {
    dogodek.preventDefault();

    const narocila = beriStevilo(poljeNarocil, 0, 30);
    const priprava = beriStevilo(poljePriprave, 1, 60);

    if (narocila === null || priprava === null) {
      rezultat.textContent = "–";
      opis.textContent =
        "Vnesi veljavni števili: naročila med 0 in 30, čas priprave med 1 in 60 minut.";
      return;
    }

    narisi(narocila, priprava);
  });
})();
