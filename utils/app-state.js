const fs = require("fs");
const path = require("path");
const verificaErori = require("./verifica-erori");
const initErori = require("./init-erori");

const obGlobal = {
  obErori: verificaErori(),
  obImagini: null,
  folderScss: path.join(__dirname, "../resurse/scss"),
  folderCss: path.join(__dirname, "../resurse/css"),
  folderBackup: path.join(__dirname, "../backup"),
};

initErori(obGlobal);

// -- creare directoare
vect_foldere = ["temp", "logs", "backup", "fisiere_uploadate"];
for (let folder of vect_foldere) {
  let caleFolder = path.join(__dirname, `../${folder}`);
  if (!fs.existsSync(caleFolder)) {
    fs.mkdirSync(caleFolder);
  }
}

module.exports = obGlobal;
