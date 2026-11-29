# Publicarea ColțDeȚară.ro cu Cloudflare Pages

Acest proiect este un site static HTML, CSS și JavaScript. Nu are nevoie de comandă de build.

## 1. Pregătire

1. Intră în contul Cloudflare: https://dash.cloudflare.com/
2. Deschide **Workers & Pages**.
3. Alege **Create application** → **Pages**.
4. Selectează **Connect to Git** și conectează contul GitHub.
5. Alege repository-ul **omisonic3-web/ColtDeTara.ro**.

## 2. Configurarea proiectului

Completează setările astfel:

| Setare | Valoare |
|---|---|
| Production branch | `main` |
| Framework preset | `None` |
| Build command | Lasă gol |
| Build output directory | `/` |
| Root directory | `/` sau rădăcina repository-ului |

Apasă **Save and Deploy**.

## 3. După publicare

Cloudflare va construi site-ul și va afișa un domeniu de forma `nume-proiect.pages.dev`. Acela este linkul public al site-ului. Nu folosi un URL presupus: copiază exact adresa afișată de Cloudflare după finalizarea deploy-ului.

La fiecare actualizare trimisă pe ramura `main`, Cloudflare poate publica automat noua versiune.

## 4. Verificări după primul deploy

- Deschide pagina principală și verifică meniul.
- Testează meniul pe telefon.
- Deschide paginile Gorj, Natură, Cultură, Destinații și Galerie.
- Verifică dacă fonturile și imaginile se încarcă.
- Testează linkurile Google Maps din ghidul Gorj.

## Notă despre fotografii

Fișierele foto trebuie să fie optimizate și adăugate în repository înainte de publicare. Pentru instrucțiuni, consultă [docs/IMAGES.md](IMAGES.md). Nu încărca imagini pentru care nu ai drepturi de utilizare.
