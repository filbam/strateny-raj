# Stratený raj

Audiokniha s textom a sprievodcom (Gemini), ktorá sa na iPhone správa ako samostatná appka.
Celá appka je v `index.html`, zvuk v priečinku `audio`. Nič sa nezostavuje ani neinštaluje.

## Nahratie na GitHub Pages

**Cez prehliadač** (na počítači)

1. Na https://github.com/new vytvor verejný repozitár `strateny-raj` a zapni pri ňom *Add README*.
2. V repozitári klikni na *Add file → Upload files* a presuň tam všetko z tohto priečinka: `index.html`, `sw.js`,
   `manifest.webmanifest`, `README.md` a priečinky `audio`, `icons`, `splash`.
3. Počkaj, kým sa nahrá všetkých 40 súborov, a klikni na *Commit changes*.
4. V *Settings → Pages* vyber *Deploy from a branch*, vetvu `main` a `/(root)`, potom *Save*.
5. O pár minút je appka na `https://TVOJE-MENO.github.io/strateny-raj/`.

**Cez príkazový riadok** (s nainštalovaným `git` a `gh`, spusti v tomto priečinku)

```
git init -b main
git add .
git commit -m "Strateny raj"
gh repo create strateny-raj --public --source . --push
gh api repos/{owner}/{repo}/pages -X POST -f "source[branch]=main" -f "source[path]=/"
```

## Na iPhone

1. Otvor adresu v Safari, ťukni na Zdieľať a na *Pridať na plochu*.
2. Otvor appku z plochy a ťukni na *Stiahnuť*. Zvuk má 181 MB, potom hrá aj bez internetu.
3. Ťukni na bublinu s otáznikom vpravo dole a vlož Gemini kľúč z https://aistudio.google.com/apikey.

Kľúč patrí iba do appky v telefóne. Nikdy ho nedávaj do súborov v tomto repozitári, lebo ten je verejný.

## Nová verzia

Cez *Add file → Upload files* nahraj nový `index.html` a `sw.js`, staré sa nimi prepíšu. Appka si zmenu stiahne pri otvorení a použije ju pri ďalšom spustení.

## Pôvod

Text: voľné prerozprávanie Miltonovho eposu Paradise Lost (1674), Filip Bambura, 2026, s pomocou Claude a Gemini.
Predloha: Open Education Project, OKFN India, CC BY.
Ikony ovládania: Lucide (licencia ISC). Písmo: Literata (licencia SIL OFL).
