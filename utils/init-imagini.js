const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const DIMENSIUNI = {
  mediu: { width: 240, height: 240, dir: "mediu", suffix: "", quality: 82 },
  mediu_2x: {
    width: 480,
    height: 480,
    dir: "mediu",
    suffix: "_2x",
    quality: 82,
  },
  mare: { width: 450, height: 450, dir: "mare", suffix: "", quality: 86 },
  mare_2x: { width: 900, height: 900, dir: "mare", suffix: "_2x", quality: 86 },
};

async function cropSiResize(srcAbs, destAbs, width, height, quality) {
  await sharp(srcAbs)
    .rotate()
    .resize(width, height, {
      fit: "fill",
    })
    .webp({ quality })
    .toFile(destAbs);
}

async function initImagini(obGlobal = {}) {
  const jsonPath = path.join(__dirname, "../resurse/json/galerie.json");
  const continut = fs.readFileSync(jsonPath, "utf-8");

  const galerie = JSON.parse(continut);
  const caleGalerie = galerie.cale_galerie;

  const caleAbs = path.join(__dirname, "..", caleGalerie);
  const dirs = {
    mediu: path.join(caleAbs, "mediu"),
    mare: path.join(caleAbs, "mare"),
  };

  for (const dirAbs of Object.values(dirs)) {
    fs.mkdirSync(dirAbs, { recursive: true });
  }

  for (const imag of galerie.imagini) {
    const numeFisier = path.basename(imag.cale_imagine);
    const { name: numeFaraExt } = path.parse(numeFisier);

    const caleFisAbs = path.join(caleAbs, numeFisier);
    imag.cale_imagine = path.posix.join(caleGalerie, numeFisier);

    const caiGenerate = {};

    for (const [cheie, cfg] of Object.entries(DIMENSIUNI)) {
      const numeWebp = `${numeFaraExt}${cfg.suffix}.webp`;
      const destAbs = path.join(dirs[cfg.dir], numeWebp);
      const destRel = path.posix.join(caleGalerie, cfg.dir, numeWebp);

      caiGenerate[cheie] = { destAbs, cfg };
      imag[`fisier_${cheie}`] = destRel;
    }

    if (!fs.existsSync(caleFisAbs)) {
      console.warn(`Lipsă imagine sursă: ${caleFisAbs}`);
      continue;
    }

    for (const { destAbs, cfg } of Object.values(caiGenerate)) {
      if (!fs.existsSync(destAbs)) {
        await cropSiResize(
          caleFisAbs,
          destAbs,
          cfg.width,
          cfg.height,
          cfg.quality,
        );
      }
    }
  }

  obGlobal.obImagini = galerie.imagini;
}

module.exports = initImagini;
