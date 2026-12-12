const fs = require("fs");
const path = require("path");
const express = require("express");
const app = express();
const PORT = 8080;

console.log("Folderul fisierului (__dirname):", __dirname);
console.log("Calea fisier (__filename):", __filename);
console.log("Folderul curent de lucru (process.cwd()):", process.cwd());

// -- utils --
// - creare directoare
vect_foldere = ["temp", "logs", "backup", "fisiere_uploadate"];
for (let folder of vect_foldere) {
  let caleFolder = path.join(__dirname, folder);
  if (!fs.existsSync(caleFolder)) {
    fs.mkdirSync(caleFolder);
  }
}

function verificaErori() {
  const caleJson = path.join(__dirname, "src/resurse/json/erori.json"); // adaptează calea dacă e în alt folder (ex: resurse/json/erori.json)

  // 1. Nu exista erori.json -> mesaj si inchidere aplicatie
  if (!fs.existsSync(caleJson)) {
    console.error("Eroare critică: Fișierul erori.json nu există!");
    process.exit(1);
  }

  let dateErori;
  try {
    const continut = fs.readFileSync(caleJson, "utf-8");
    dateErori = JSON.parse(continut);
  } catch (err) {
    console.error(
      "Eroare: Fișierul erori.json nu este un JSON valid:",
      err.message,
    );
    process.exit(1);
  }

  // 2. Proprietati lipsa: info_erori, cale_baza, eroare_default -> mesaj eroare
  const proprietatiPrincipale = ["info_erori", "cale_baza", "eroare_default"];
  for (const prop of proprietatiPrincipale) {
    if (
      !Object.hasOwn(dateErori, prop) ||
      dateErori[prop] === undefined ||
      dateErori[prop] === null
    ) {
      console.error(
        `Eroare de structură în erori.json: Lipsește proprietatea "${prop}".`,
      );
    }
  }

  // 3. Proprietati lipsa pentru eroarea default: titlu, text sau imagine -> mesaj eroare
  if (
    dateErori.eroare_default &&
    typeof dateErori.eroare_default === "object"
  ) {
    const proprietatiDefault = ["titlu", "text", "imagine"];
    for (const prop of proprietatiDefault) {
      if (!dateErori.eroare_default[prop]) {
        console.error(
          `Eroare în eroare_default: Lipsește proprietatea "${prop}".`,
        );
      }
    }
  }

  // 4. Proprietatea/folderul  "cale_baza" nu exista -> mesaj eroare
  if (dateErori.cale_baza) {
    // Rezolvăm calea relativ la rădăcina proiectului (__dirname)
    const caleFolderBaza = path.join(__dirname, dateErori.cale_baza);

    if (
      !fs.existsSync(caleFolderBaza) ||
      !fs.statSync(caleFolderBaza).isDirectory()
    ) {
      console.error(
        `Eroare sistem de fișiere: Folderul din "cale_baza" (${caleFolderBaza}) nu există!`,
      );
    } else {
      // Helper function pentru verificare imagini
      const verificaImagine = (numeImagine, context) => {
        if (!numeImagine) return;
        const caleCompletaImagine = path.join(caleFolderBaza, numeImagine);
        if (!fs.existsSync(caleCompletaImagine)) {
          console.error(
            `Eroare imagine lipsă (${context}): Fișierul "${caleCompletaImagine}" nu există!`,
          );
        }
      };

      // Verificăm imaginea pentru eroarea default
      if (dateErori.eroare_default?.imagine) {
        verificaImagine(dateErori.eroare_default.imagine, "eroare_default");
      }

      // Verificăm imaginile pentru fiecare eroare din info_erori
      if (Array.isArray(dateErori.info_erori)) {
        for (const eroare of dateErori.info_erori) {
          verificaImagine(
            eroare.imagine,
            `eroare identificator: ${eroare.identificator ?? "necunoscut"}`,
          );
        }
      }
    }
  }

  return dateErori;
}

const obErori = verificaErori();

obGlobal = {
  obErori,
  obImagini: null,
  folderScss: path.join(__dirname, "src/resurse/scss"),
  folderCss: path.join(__dirname, "src/resurse/css"),
  folderBackup: path.join(__dirname, "backup"),
};

function initErori() {
  let continut = fs
    .readFileSync(path.join(__dirname, "src/resurse/json/erori.json"))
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

initErori();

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

// -- end utils --

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/resurse", express.static(path.join(__dirname, "src/resurse")));

app.get(["/", "/index", "/home"], (req, res) => {
  console.log(req);

  res.render("pagini/index", {
    user: {
      ip: req.ip,
    },
  });
});

app.get("/despre", (_req, res) => {
  res.render("pagini/despre");
});

app.get("/favicon.ico", function (req, res) {
  res.sendFile(path.join(__dirname, "src/resurse/ico/favicon.ico"));
});

// -- simulare eroare 500
app.get("/500", (_req, res) => {
  try {
    nonsense;
  } catch (e) {
    afisareEroare(res, 500);
  }
});

// catch all
app.get("/{*pagina}", function (req, res) {
  if (path.extname(req.url) == ".ejs") {
    afisareEroare(res, 400);
  } else if (req.url.startsWith("/resurse") && path.extname(req.url) == "") {
    afisareEroare(res, 403);
  } else {
    try {
      res.render("pagini" + req.url, function (err, rezRandare) {
        if (err) {
          if (err.message.startsWith("Failed to lookup view")) {
            afisareEroare(res, 404);
          } else {
            afisareEroare(res);
          }
        } else {
          console.log("Succes:", rezRandare);
          res.send(rezRandare);
        }
      });
    } catch (err) {
      console.log("Nu s-a gasit fisierul ", req.url);
      if (err.message.startsWith("Cannot find module")) {
        afisareEroare(res, 404);
      } else {
        afisareEroare(res);
      }
    }
  }
});

app.listen(PORT, () => {
  console.log(`Started http://localhost:${PORT}`);
});
