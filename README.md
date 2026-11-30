# Zeichen2
Zeichen-App mit Apple-Pencil-Unterstützung (Druck, Palm-Rejection), Bild-Upload und öffentlicher Galerie.
Hosting: GitHub Pages (Deploy per GitHub Actions). Veröffentlichte Bilder werden per GitHub-API in `public/gallery/` committet.

## Einrichtung
1. Settings → Pages → Source: **GitHub Actions**.
2. Zum Veröffentlichen einmalig ein fine-grained Token erstellen (nur dieses Repo, „Contents: Read and write“); die App fragt beim ersten Mal danach.
