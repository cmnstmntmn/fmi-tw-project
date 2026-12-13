const fs = require("fs");
const path = require("path");

function initErori(obGlobal = {}) {
  let continut = fs
    .readFileSync(path.join(__dirname, "../resurse/json/erori.json"))
    .toString("utf-8");
  //console.log(continut)
  obGlobal.obErori = JSON.parse(continut);
  // console.log(obGlobal.obErori)
  let err_default = obGlobal.obErori.eroare_default;
  err_default.imagine = path.join(
    obGlobal.obErori.cale_baza,
    err_default.imagine,
  );
  for (let eroare of obGlobal.obErori.info_erori) {
    eroare.imagine = path.join(obGlobal.obErori.cale_baza, eroare.imagine);
  }
  // console.log(obGlobal.obErori)
}

module.exports = initErori;
