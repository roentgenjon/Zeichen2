# Zeichen2
Zeichen-App mit Apple-Pencil-Unterstützung (Druckempfindlichkeit, Palm-Rejection), Bild-Upload und öffentlicher Galerie.
Hosting: Cloudflare Pages + Functions, Bilder in Cloudflare KV. Deploy per GitHub Actions.

## Einrichtung
GitHub → Settings → Secrets and variables → Actions:
- `CLOUDFLARE_API_TOKEN` (Rechte: Pages Edit, Workers KV Storage Edit)
- `CLOUDFLARE_ACCOUNT_ID`

Dann pushen oder den Workflow manuell starten.
