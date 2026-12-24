# Website Autospuitbedrijf Kuperus

Nieuwe website voor [Autospuitbedrijf Kuperus B.V.](https://www.autospuitbedrijfkuperus.nl) in Heerenveen. Statische site, gehost via GitHub Pages.

## Status

Live op https://www.autospuitbedrijfkuperus.nl. Alles op `main` staat binnen enkele minuten online, dus werk op een branch en voeg pas samen na akkoord.

## Opzet

- Pure HTML, CSS en JavaScript, geen build-stap, geen framework.
- `css/style.css`: het volledige ontwerp. `assets/js/nav.js`: menu en voor/na-schuif. `assets/js/werk.js`: projectfilter en fotoviewer.
- Foto's in `assets/img/`: elke foto heeft een groot formaat (`naam.webp`, max 1400 px) en een klein formaat (`naam-klein.webp`, 640 px).

## Nieuw project toevoegen

1. Zet de foto's als `assets/img/werk/<project>-1.webp` en `<project>-1-klein.webp`, enzovoort.
2. Kopieer een `<figure class="werk-tile">` in `index.html` en pas `id`, titel, tekst, groepen en foto's aan. De eerste negen tegels zijn direct zichtbaar.
3. Pas het aantal aan in de knop "Toon alle ... projecten".

Een link naar `index.html#project-<project>` opent dat project direct.

## Nieuwe pagina toevoegen

Neem een bestaande dienstpagina als basis, zet hem in `sitemap.xml` en draai `node scripts/add-umami.js <website-id>`.
