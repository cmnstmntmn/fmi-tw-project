function sfertCurent(date = new Date()) {
  const min = date.getMinutes();
  if (min < 15) return "1";
  if (min < 30) return "2";
  if (min < 45) return "3";
  return "4";
}

function getGalerie(obGlobal = {}) {
  const sfert_curent = sfertCurent();

  return obGlobal.obImagini.filter(
    ({ sfert_ora }) => sfert_ora === sfert_curent,
  );
}

module.exports = getGalerie;
