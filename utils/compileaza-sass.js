const path = require("path");
const fs = require("fs");
const sass = require("sass");

function compileazaScss(obGlobal = {}, caleScss, caleCss) {
  // console.log("cale:",caleCss);
  if (!caleCss) {
    let numeFisExt = path.basename(caleScss); // "folder1/folder2/a.scss" -> "a.scss"
    let numeFis = numeFisExt.split(".")[0]; /// "a.scss"  -> ["a","scss"]
    caleCss = numeFis + ".css"; // output: a.css
  }

  if (!path.isAbsolute(caleScss))
    caleScss = path.join(obGlobal.folderScss, caleScss);
  if (!path.isAbsolute(caleCss))
    caleCss = path.join(obGlobal.folderCss, caleCss);

  let caleBackup = path.join(obGlobal.folderBackup);
  if (!fs.existsSync(caleBackup)) {
    fs.mkdirSync(caleBackup, { recursive: true });
  }

  // la acest punct avem cai absolute in caleScss si  caleCss

  let numeFisCss = path.basename(caleCss);
  if (fs.existsSync(caleCss)) {
    const [numeFisier, extensieFisier] = numeFisCss.split(".");
    const timeStamp = new Date().getTime();
    const numeFisierCuTimeStamp = `${numeFisier}_${timeStamp}.${extensieFisier}`;

    fs.copyFileSync(
      caleCss,
      path.join(obGlobal.folderBackup, numeFisierCuTimeStamp),
    ); //
  }
  rez = sass.compile(caleScss, { sourceMap: true });
  fs.writeFileSync(caleCss, rez.css);
}

function watchScss(obGlobal = {}) {
  fs.watch(obGlobal.folderScss, function (eveniment, numeFis) {
    console.log(eveniment, numeFis);
    if (eveniment == "change" || eveniment == "rename") {
      let caleCompleta = path.join(obGlobal.folderScss, numeFis);

      if (fs.existsSync(caleCompleta)) {
        compileazaScss(obGlobal, caleCompleta);
      }
    }
  });
}

module.exports = { compileazaScss, watchScss };
