(function () {
  "use strict";

  const pozdrav = document.getElementById("pozdrav");
  const ura = document.getElementById("ura");

  if (!pozdrav || !ura) {
    return;
  }

  function dvomestno(stevilo) {
    return String(stevilo).padStart(2, "0");
  }

  function pozdravZaUro(h) {
    if (h < 12) {
      return "Dobro jutro";
    }
    if (h < 18) {
      return "Dober dan";
    }
    return "Dober večer";
  }

  function osvezi() {
    const zdaj = new Date();

    pozdrav.textContent = pozdravZaUro(zdaj.getHours());
    ura.textContent =
      dvomestno(zdaj.getHours()) + ":" +
      dvomestno(zdaj.getMinutes()) + ":" +
      dvomestno(zdaj.getSeconds());
  }

  osvezi();
  window.setInterval(osvezi, 1000);
})();
