# Fotografii pentru ColțDeȚară.ro

## Principiul de lucru

Fotografiile publicate pe site se păstrează în repository, în `assets/images/`. Site-ul le va încărca apoi ca fișiere statice locale. Nu este necesar un serviciu separat de stocare pentru această etapă.

## Organizarea folderelor

- `hero/` — imagini panoramice pentru secțiunile principale
- `romania/` — destinații din restul țării
- `gorj/` — obiective și peisaje din Gorj
- `nature/` — munți, chei, peșteri, păduri și ape
- `culture/` — arhitectură, meșteșuguri, tradiții și patrimoniu

## Optimizarea imaginilor

Recomandări editoriale:
- format WebP;
- lățime maximă 2000 px pentru fotografiile mari;
- calitate 80–84;
- țintă orientativă: 150–350 KB pentru o fotografie obișnuită;
- nume descriptive, fără spații și fără diacritice, de exemplu `cheile-sohodolului.webp`.

Instalează Pillow și rulează scriptul din rădăcina repository-ului:

```bash
python -m pip install Pillow
python tools/optimize_images.py ./fotografii-sursa assets/images/gorj
```

Poți schimba folderul destinație în funcție de regiune. Păstrează originalele separat, în afara folderului publicat.

## Drepturi de utilizare

Nu descărca și nu publica automat fotografii găsite prin Google Images. Pentru fiecare fișier trebuie să existe o permisiune clară: fotografie proprie, licență care permite utilizarea pe site sau acordul titularului drepturilor.

Pentru fotografii de pe Wikimedia Commons verifică pagina individuală a fișierului: autorul, licența exactă și condițiile de atribuire. Unele licențe cer menționarea autorului și/sau distribuirea adaptărilor sub aceeași licență. Pentru Unsplash, verifică termenii licenței înainte de utilizare și păstrează datele fotografiei în registrul de credite.

## Registrul fotografiilor

Completează `docs/IMAGE-CREDITS.md` pentru fiecare fotografie externă. Pentru fotografiile proprii, notează autorul sau mențiunea „Fotografie proprie”.

## Dimensiunea repository-ului

GitHub este depozitul codului și al fișierelor statice, nu un CDN dedicat. Pentru un site de prezentare, fotografiile WebP optimizate sunt potrivite; evită fișierele originale foarte mari, duplicatele și videoclipurile voluminoase. Dacă volumul media crește mult, vom evalua separat o soluție de distribuție media.
