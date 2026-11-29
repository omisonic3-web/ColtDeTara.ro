# ColțDeȚară.ro
**Descoperă România autentică.**

Platformă turistică editorială dedicată României, cu accent special pe județul Gorj.

## Structură
- `index.html` — pagina principală
- `pages/` — pagini tematice
- `assets/css/` — stiluri desktop și responsive
- `assets/js/` — interacțiuni și date turistice
- `assets/images/` — fotografii optimizate, păstrate în GitHub

## Previzualizare locală
Din directorul proiectului:
```bash
python -m http.server 8000
```
Deschide http://localhost:8000.

## Fotografii
Adaugă fotografii proprii sau cu licență care permite republicarea. Recomandări: WebP, lățime 1600–2200 px pentru imagini hero și 800–1200 px pentru carduri. Păstrează fișierele optimizate și evită fotografiile originale foarte mari. GitHub este depozitul proiectului, nu un CDN dedicat.

## Publicare prin Cloudflare Pages
- Framework preset: None
- Build command: gol
- Build output directory: `/`
- Branch: `main`
