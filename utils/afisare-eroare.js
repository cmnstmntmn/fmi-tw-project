const obGlobal = require("./app-state");

function afisareEroare(res, identificator, titlu, text, imagine) {
  let eroare = obGlobal.obErori.info_erori.find(function (elem) {
    return elem.identificator == identificator;
  });
  if (eroare) {
    if (eroare.status) res.status(identificator);
  } else {
    eroare = obGlobal.obErori.eroare_default;
  }
  var titluCustom = titlu || eroare.titlu;
  var textCustom = text || eroare.text;
  var imagineCustom = imagine || eroare.imagine;
  res.render("pagini/eroare", {
    //transmit obiectul locals
    titlu: titluCustom,
    text: textCustom,
    imagine: imagineCustom,
  });
}

module.exports = afisareEroare;
