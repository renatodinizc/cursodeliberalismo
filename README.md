# cursodeliberalismo

Programa autoguiado de formação de lideranças liberais. Sete partes que conectam a tradição liberal à prática da liderança pessoal. Versão estática (HTML/CSS/JS) do material originalmente publicado no Google Sites.

## Local preview

```bash
cd ~/cursodeliberalismo
python3 -m http.server 8000
open http://localhost:8000
```

Paths are relative, so the site works locally, on a GitHub project Pages URL, and on a custom domain.

## Structure

```
/                       Portuguese (default)
├── index.html          Landing
├── manifesto.html      Manifesto
├── mapa.html           Subway-map roadmap of the 7 partes + community
├── visao-geral.html    Programa overview
├── introducao.html     Introdução
├── parte-1..7.html     The 7 parts of the course
├── mapa-da-liberdade.html  Community page (reader map + WhatsApp group)
├── sobre.html          About the author
├── 404.html            Not-found
├── en/                 English mirror (scaffolded, empty for now)
├── assets/
│   ├── css/            reset + base layout + theme
│   ├── js/             mode toggle, language switch, subway-map, anchor headings
│   └── fonts/          Inter + Source Serif 4 (variable, subset)
├── robots.txt
├── sitemap.xml
├── llms.txt
├── feed.xml
├── LICENSE             MIT for source code
└── LICENSE-CONTENT.md  CC BY 4.0 for written content
```

## Visual identity

Editorial / political-pamphlet feel.

- Background: warm white paper (`#faf8f5`)
- Text: warm charcoal (`#2a2522`)
- Accent: oxblood red (`#a01818`)
- Single red line on the subway map

Light and dark palettes. Mode toggle persists in `localStorage`.

## Content provenance

Text content ported from the original Google Sites course
(<https://sites.google.com/view/cursodeliberalismo>), written by Renato Diniz
between 2017 and the present. Some inner sections in partes 2 through 7 are
marked with `Conteúdo a portar do original` and need to be pasted in from
the source — the Google Sites JavaScript-rendered DOM was not fully
extractable by automated scraping.

## License

Dual-licensed:

- **Source code** (HTML, CSS, JavaScript, SVG, configuration) is MIT. See [`LICENSE`](LICENSE).
- **Written content** (articles, prose, copy, page text) is CC BY 4.0. See [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).

## Deploy

GitHub Pages: push to `main`, enable Pages on the repo. Add a `CNAME` file
with the domain and configure DNS to point at GitHub Pages once the
canonical domain (presumed `cursodeliberalismo.com`) is registered.
