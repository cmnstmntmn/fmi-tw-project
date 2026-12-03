# Magazin produse din lana

_Proiect Tehnologii Web_<br />
**Constantin Angheloiu**, An I, Grupa 2

## Etapa 0

### Alegerea temei (titlul site-ului)

- **Tema aleasa**: Magazin cu produse din lana naturala (manusi, caciuli, pulovere, etc.)
- **Titlu site**: _Oi, mate!_ - (signtagma de salut in engleza care se traduce prin _Salut, prietene!_), dar care in limba romana este un joc de cuvinte

### Descrierea succinta a temei

#### a. (0.025) Impartirea informatiilor, serviciilor etc. pe categorii si subcategorii.

Site-ul este impartit, in functie de categoriile de produse in urmatoarele sectiuni/subsectiuni de navigare:

```mermaid
mindmap
  root((Homepage))
    Barbati
      Pulovere
      Accesorii
    Femei
      Pulovere
      Accesorii
    Copii
      Pulovere
      Accesorii
    Casa
      Paturi
      Covoare
    Members
    Despre
```

#### b. (0.025) Identificarea efectiva a paginilor (încercați să fie doar 4-5) și partial a legaturilor dintre ele (ce informatii vor avea pagini separate si care informații vor fi subsecțiuni în aceeași pagină

| Pagina           | Ruta                              | Descriere                                                    |
| :--------------- | :-------------------------------- | :----------------------------------------------------------- |
| **Homepage**     | `/`                               | Afisare produse noi, informatii de prezentare                |
| **Members**      | `/members`                        | Produse premium, pagina protejata de login                   |
| **Despre**       | `/despre`                         | Despre noi si contact form                                   |
| **Categorie**    | `/:categorie`                     | Listare produse dintr-o categorie (ex: `/femei`)             |
| **Subcategorie** | `/:categorie/:subcategorie`       | Listare produse dintr-o subcategorie (ex: `/femei/pulovere`) |
| **Produs**       | `/:categorie/:subcategorie/:slug` | Pagina unui produs (ex: `/femei/pulovere/pulover-verde-1`)   |

Am ales aceasta structura pentru a avea url-uri mai clean.

### c. (0.025) Stabilirea cuvintelor/sintagmelor cheie (o lista cu cuvintele cheie ale site-ului cât și cate o lista pentru fiecare pagină în parte)

Am ales sa construiesc titlurile/descrierea in mod dinamic in functie de categoria/subcategoria sau produsului curent.

| Pagina           | Ruta                                                                      | Page Title                                                               | Cuvinte cheie                                                                                                           | Descriere (SEO)                                                                                                                                                   |
| :--------------- | :------------------------------------------------------------------------ | :----------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Homepage**     | `/`                                                                       | Oi, mate! - tricotat la gura sobei                                       | magazin produse din lana, haine din lana online, colectie noua articole din lana, lana merinos                          | Descopera colectia noastra de produse din lana naturala si lana merinos. Tricotaje, pulovere si accesorii calduroase, create pentru confort si durabilitate.      |
| **Despre**       | `/despre`                                                                 | Despre noi — Oi, mate! - tricotat la gura sobei                          | despre noi magazin lana, povestea brandului, lana 100% naturala, producator tricotaje lana, calitate si sustenabilitate | Afla povestea magazinului nostru si pasiunea pentru fibrele naturale. Selectam lana pura si merinos de calitate superioara pentru articole durabile.              |
| **Members**      | `/members`                                                                | Promotii Members — Oi, mate! - tricotat la gura sobei                    | promotii exclusive membri, reduceri produse din lana, club clienti, oferte speciale lana merinos                        | Intra in clubul membrilor si bucura-te de promotii exclusive, reduceri dedicate si acces prioritar la noile colectii de produse din lana naturala.                |
| **Categorie**    | `/:categorie` (ex: `/femei`)                                              | Haine din lana `{categorie}` — Oi, mate! - tricotat la gura sobei        | haine din lana femei, imbracaminte din lana dama, tricotaje lana femei, articole vestimentare lana                      | Imbracaminte si tricotaje din lana naturala pentru femei. Alege pulovere, cardigane si accesorii calduroase, ideale pentru sezonul rece. Comanda online!          |
| **Subcategorie** | `/:categorie/:subcategorie` (ex: `/femei/pulovere`)                       | `{subcatogorie_plural}` din lana `{categorie}` — Oi, mate!               | pulovere din lana femei, pulovere lana dama, pulovere lana merinos, pulovere tricotate groase                           | Pulovere din lana pentru femei, tricotate din fibre 100% naturale si merinos. Modele moi, calduroase si rezistente, disponibile in diverse culori si croieli.     |
| **Produs**       | `/:categorie/:subcategorie/:slug` (ex: `/femei/pulovere/pulover-verde-1`) | `{subcategorie_singular}` `{culoare}` din lana `{categorie}` — Oi, mate! | pulover verde din lana femei, pulover dama verde lana naturala, pulover tricotat verde merinos                          | Pulover verde din lana naturala pentru femei, cu textura moale si confort termic excelent. Ideal pentru zilele reci. Vezi marimile disponibile si comanda online. |

### d. (0.2-0.25) Căutarea unor site-uri similare (4-5 site-uri) ca tema pentru a observa modul de organizare a informației. Veti observa pentru fiecare site cum au impartit informatiile si cum au facut designul. Veti nota pentru fiecare site ideile demne de implementat, dar și neajunsurile acelor site-uri (pentru fiecare site minim 2 lucruri pro si 2 contra). Veți pune linkuri către ele în fișier.

| Site                                                  | Cons                                                                                                                                                                                                                                 | Pro                                                                                                                                                                  | Take                                                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [laneria.ro](https://laneria.ro/)                     | la un width > 1024 imaginea pe post de hero, desi se scaleaza pe orizontala, ramane mult spatiu alb sub aceasta. Desi meniul este mare, submeniul este exagerat de mic iar link-urile par stinghere cu atat de mult spatiu intre ele | Organizare continut, dimensiuni font, layout aerisit usor de navigat                                                                                                 | Efectul de hover pe imaginea de produs, schimbarea cu o alta poza                                              |
| [fjallraven.com](https://www.fjallraven.com/)         | dimensiune prea mica a meniului principal. footer-ul este organizat gresit - coloana cu logo-ul apare stinghera, pe cand celelalte din dreapta par aglomerate                                                                        | Organizare simpla, tema site-ului este neutra, accentul fiind pe pozele de produs. La scroll, header-ul dispare facand mai mult spatiu pentru prezentarea produselor | Simplitate temei, culorile extrase din poza produsului                                                         |
| [madeinrosiamontana](https://madeinrosiamontana.com/) | Dimensiunea fontului din meniu prea mica, hero section-ul nu adauga valoare insa ocupa spatiu                                                                                                                                        | Accentul pus pe partea de handmade, video-ul cu doamnele in fabrica si pozele cu oameni normali folositi pe post de modele adauca ceva "autentic"                    | Tone of voice-ul friendly care transmite prin el insusi caldura                                                |
| [woolville.ro](https://www.woolville.ro/)             | Meniul se afiseaza urat cand viewport-ul este mai mic, sectiunile acestuia isi fac wrap chiar si pe 3 randuri, headerul este mult prea aglomerat.                                                                                    | Tema de culori este calda si neutra (bej, alb) si rosu/verde pentru. logo-ul face o trimitere clara la produse din lana accent.                                      | [Informatiile](https://www.woolville.ro/de-ce-produse-din-lana_p9.html) despre beneficiile produselor din lana |
