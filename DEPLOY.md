# Nasazení na Cloudflare Pages + doména z Webglobe

Tenhle web je statická Vite/React aplikace (`npm run build` vygeneruje složku `dist/`), takže se skvěle hodí na **Cloudflare Pages** — zdarma, s automatickým HTTPS a CDN.

---

## Varianta A: přes GitHub (doporučeno — auto-deploy při každém push)

### 1. Nahraj projekt na GitHub

```bash
cd kurt-web
git init
git add .
git commit -m "Initial commit"
```

Založ si prázdné repo na [github.com/new](https://github.com/new) (např. `kurt-web`) a napoj ho:

```bash
git remote add origin https://github.com/<tvuj-ucet>/kurt-web.git
git branch -M main
git push -u origin main
```

### 2. Založ Cloudflare Pages projekt

1. Přihlas se do [Cloudflare dashboardu](https://dash.cloudflare.com) → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
2. Vyber repo `kurt-web`.
3. Nastav build:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Klikni **Save and Deploy**. Za chvíli dostaneš adresu typu `kurt-web.pages.dev`.

Od teď se web automaticky znovu nasadí při každém `git push` do `main`.

---

## Varianta B: přímý upload bez GitHubu (rychlejší na jednorázové nasazení)

```bash
cd kurt-web
npm run build
npx wrangler login          # otevře prohlížeč, přihlaš se ke Cloudflare účtu
npx wrangler pages deploy dist --project-name=kurt-web
```

Wrangler založí Pages projekt a nahraje `dist/`. Při další změně stačí zopakovat `npm run build` a `npx wrangler pages deploy dist --project-name=kurt-web`.

---

## 3. Napojení domény z Webglobe

Doporučený postup je přesunout **DNS správu** domény na Cloudflare (zdarma, nejspolehlivější pro Pages custom domény, funguje i pro apex doménu typu `kurt-bistro.cz` bez subdomény):

1. V Cloudflare dashboardu: **Add a domain** → zadej svou doménu z Webglobe.
2. Cloudflare ti ukáže dvě jmenné servery (např. `aida.ns.cloudflare.com`, `bob.ns.cloudflare.com`) a **automaticky se pokusí načíst existující DNS záznamy** z Webglobe.
3. Přihlas se do **Webglobe administrace** → sekce **Doména / DNS / Nameservery** → změň nameservery z Webglobe na ty dva, které ti dal Cloudflare.
4. Změna se propaguje obvykle do pár hodin (může trvat až 24–48 h).
5. Jakmile Cloudflare doménu aktivuje (dostaneš e-mail / v dashboardu bude zeleně "Active"), jdi zpět do svého Pages projektu → záložka **Custom domains** → **Set up a custom domain** → zadej doménu (např. `kurtbistro.cz` i `www.kurtbistro.cz`).
6. Cloudflare si sám vytvoří potřebné DNS záznamy (CNAME/ALIAS na `kurt-web.pages.dev`) a vydá certifikát — během pár minut běží web na tvé doméně s HTTPS.

**Poznámka:** pokud nechceš měnit nameservery (např. používáš u Webglobe i e-maily a bojíš se je rozbít), dá se to i bez přesunu DNS — jen přidáš u Webglobe:
- `CNAME www → kurt-web.pages.dev` pro `www.tvojedomena.cz`
- pro samotnou apex doménu (bez `www`) záleží, jestli Webglobe podporuje `ALIAS`/`ANAME` záznam; pokud ne, nejjednodušší je nechat apex přesměrovaný na `www` a hlavní web mít na `www.tvojedomena.cz`.

Přesun nameserverů na Cloudflare je ale jednodušší a spolehlivější (a e-maily fungují dál — Cloudflare jen přebere správu DNS záznamů, tvoje MX záznamy pro poštu se dají do Cloudflare DNS přenést taky).

---

## Shrnutí kroků

1. `git init && git push` (nebo `wrangler pages deploy`)
2. Cloudflare Pages projekt s build commandem `npm run build`, output `dist`
3. Přesun nameserverů domény z Webglobe na Cloudflare
4. Custom domain v Pages projektu → hotovo, běží na `https://tvojedomena.cz`
