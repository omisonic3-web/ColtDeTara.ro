# ColțDeȚară.ro
**Descoperă România autentică.**

Platformă turistică editorială dedicată României, cu accent special pe județul Gorj.

## Structură
- `index.html` — pagina principală
- `pages/` — pagini tematice și ghiduri
- `assets/css/` — stiluri desktop și responsive
- `assets/js/` — interacțiuni și date turistice
- `assets/images/` — fotografii optimizate, păstrate în GitHub
- `tools/optimize_images.py` — conversie și optimizare fotografii în WebP
- `docs/IMAGES.md` — reguli pentru fotografii și drepturi de utilizare
- `docs/IMAGE-CREDITS.md` — registrul creditelor foto
- `docs/PUBLISH-CLOUDFLARE.md` — pașii pentru publicarea site-ului

## Previzualizare locală
Din directorul proiectului:
```bash
python -m http.server 8000
```
Deschide http://localhost:8000.

## Pregătirea fotografiilor
Instalează Pillow și rulează, de exemplu:
```bash
python -m pip install Pillow
python tools/optimize_images.py ./fotografii-sursa assets/images/gorj
```
Scriptul corectează orientarea EXIF, redimensionează imaginile mari și le salvează în WebP. Consultă [ghidul foto](docs/IMAGES.md) și completează [registrul creditelor](docs/IMAGE-CREDITS.md).

Folosește fotografii proprii sau imagini pentru care ai drepturi clare de republicare. Verifică licența fiecărei imagini externe. GitHub este depozitul proiectului, nu un CDN dedicat; păstrează fișierele optimizate și evită fotografiile originale foarte mari.

## Publicare prin Cloudflare Pages
- Framework preset: None
- Build command: gol
- Build output directory: `/`
- Branch: `main`
