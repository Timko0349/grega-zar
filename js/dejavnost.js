(function () {
  "use strict";

  const ponudba = [
    {
      naslov: "Hamburger",
      opis: "Sveže pečen kruhek, meso z žara, solata in hišna omaka.",
      priprava: "5–7 min",
      prostaMesta: 8
    },
    {
      naslov: "Cheeseburger",
      opis: "Enako kot hamburger, a s sirom in rezino paradižnika.",
      priprava: "5–7 min",
      prostaMesta: 5
    },
    {
      naslov: "Cordon bleu",
      opis: "Paniran zrezek, polnjen s sirom in šunko, s prilogo.",
      priprava: "8–10 min",
      prostaMesta: 0
    },
    {
      naslov: "Pommes",
      opis: "Porcija ocvrtega krompirčka, pripravljena sproti.",
      priprava: "3–4 min",
      prostaMesta: 12
    },
    {
      naslov: "Puranji zrezek",
      opis: "Puranji file z žara s prilogo pommesa.",
      priprava: "8–10 min",
      prostaMesta: 3
    },
    {
      naslov: "Hot dog",
      opis: "Hrenovka v žemlji z kečapom, gorčico ali majonezo.",
      priprava: "4–6 min",
      prostaMesta: 0
    }
  ];

  const seznam = document.getElementById("seznam-dejavnosti");

  if (!seznam) {
    return;
  }

  function dvomestno(stevilo) {
    return String(stevilo).padStart(2, "0");
  }

  function ustvariKartico(jed, indeks) {
    const kartica = document.createElement("li");
    kartica.className = "kartica";

    const stevilka = document.createElement("span");
    stevilka.className = "kartica__stevilka";
    stevilka.setAttribute("aria-hidden", "true");
    stevilka.textContent = dvomestno(indeks + 1);

    const naslov = document.createElement("h3");
    naslov.textContent = jed.naslov;

    const opis = document.createElement("p");
    opis.textContent = jed.opis;

    const priprava = document.createElement("p");
    priprava.className = "kartica__priprava";
    priprava.textContent = "Priprava: " + jed.priprava;

    const mesta = document.createElement("p");
    mesta.className = "kartica__mesta";

    if (jed.prostaMesta === 0) {
      mesta.classList.add("kartica__mesta--zasedeno");
    }

    mesta.textContent = "Na voljo še: " + jed.prostaMesta;

    kartica.append(stevilka, naslov, opis, priprava, mesta);
    return kartica;
  }

  if (ponudba.length === 0) {
    const sporocilo = document.createElement("p");
    sporocilo.className = "uvod";
    sporocilo.textContent = "Trenutno ni objavljene ponudbe.";
    seznam.after(sporocilo);
    return;
  }

  ponudba.forEach(function (jed, indeks) {
    seznam.append(ustvariKartico(jed, indeks));
  });
})();
