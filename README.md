# LP-CERTIFA

Landing page de Certifa, en Next.js, destinée à être déployée sur Vercel à l'adresse https://web.certifa.art.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Structure

- `content/landing.html` : le contenu de la page (sections, textes).
- `app/globals.css` : les styles globaux.
- `app/layout.tsx` : polices (Fraunces, Manrope), titre et description de la page.
- `components/MobileMenu.tsx` : le menu hamburger sur téléphone.
- `public/images/` : logo, certificat, capture iPhone et photos.

## Déploiement

Le projet est déployé par Vercel à chaque push sur `main`.
