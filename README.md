# Agência DeLux

Landing page da DeLux com uma página para cada festa.

- `src/events.mjs`: dados e mídias de cada festa
- `build.mjs`: gera `index.html`, `eventos/index.html` e `eventos/<festa>.html`
- `assets/`: CSS, JS, imagens e vídeos

Para gerar as páginas: `node build.mjs`. Depois é só abrir o `index.html` com um servidor estático (ex.: Live Server).
