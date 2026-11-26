# Zeichen2
Zeichen-App mit Apple-Pencil-Unterstützung (Druckempfindlichkeit, Palm-Rejection), Bild-Upload und öffentlicher Galerie.
Hosting: Cloudflare Pages + Functions, Bilder in R2. Deploy per GitHub Actions.

## Einrichtung
GitHub → Settings → Secrets and variables → Actions:
- `CLOUDFLARE_API_TOKEN` (Rechte: Pages Edit, R2 Edit)
- `CLOUDFLARE_ACCOUNT_ID`

Dann auf `main` pushen oder den Workflow manuell starten. R2 muss im Cloudflare-Konto einmalig aktiviert sein.
Die Pages-Function braucht das R2-Binding `BUCKET` (steht in `wrangler.toml`).
