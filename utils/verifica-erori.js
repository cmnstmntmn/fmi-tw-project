const fs = require("fs");
const path = require("path");

function verificaErori() {
  const caleJson = path.join(__dirname, "../resurse/json/erori.json"); // adaptează calea dacă e în alt folder (ex: resurse/json/erori.json)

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

module.exports = verificaErori;
