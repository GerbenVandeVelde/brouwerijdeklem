# Brouwerij De Klem

Website van Brouwerij De Klem, gebouwd met [Astro](https://astro.build).

## Lokaal draaien

Nodig: Node.js 22.23.4 of nieuwer binnen versie 22, of versie 24.

    npm install
    npm run dev

## Online zetten met Cloudflare Pages

Kies deze repo en stel in:

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION` = `24`

## Wat staat waar

- `src/pages`: de pagina's (`about.astro` wordt `/about`)
- `src/content/blog`: blogberichten, één `.md`-bestand per bericht
- `src/data/products.json`: producten en prijzen van de shop
- `src/data/site.ts`: menu, telefoon, e-mail en adres
- `public/images`: foto's en logo's

## Nog te doen

- Online betalen in de shop. Bestellen opent nu een e-mail.
- Het contactformulier opent nu ook een e-mail. Rechtstreeks versturen vraagt een maildienst.
