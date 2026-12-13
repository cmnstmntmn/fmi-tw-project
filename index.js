const path = require("path");
const express = require("express");
const app = express();
const afisareEroare = require("./utils/afisare-eroare");

const PORT = 8080;

console.log("Folderul fisierului (__dirname):", __dirname);
console.log("Calea fisier (__filename):", __filename);
console.log("Folderul curent de lucru (process.cwd()):", process.cwd());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/resurse", express.static(path.join(__dirname, "resurse")));

app.get(["/", "/index", "/home"], (req, res) => {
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
  res.sendFile(path.join(__dirname, "resurse/ico/favicon.ico"));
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
