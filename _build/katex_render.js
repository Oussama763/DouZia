// Rendu des formules LaTeX en HTML avec KaTeX, appelé par build.py.
// Protocole : une requête JSON par ligne sur stdin {tex, display}, une réponse JSON par ligne sur stdout.
'use strict';
const katex = require('katex');
const readline = require('readline');
const macros = {
  '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}', '\\E': '\\mathbb{E}', '\\P': '\\mathbb{P}',
  '\\argmin': '\\operatorname*{arg\\,min}', '\\argmax': '\\operatorname*{arg\\,max}',
  '\\Var': '\\operatorname{Var}', '\\sign': '\\operatorname{sign}',
};
const rl = readline.createInterface({ input: process.stdin });
rl.on('line', line => {
  const { tex, display } = JSON.parse(line);
  let out;
  try {
    out = { html: katex.renderToString(tex, { displayMode: display, throwOnError: true, output: 'html', strict: 'ignore', macros: { ...macros } }) };
  } catch (e) {
    out = { error: String(e.message || e) };
  }
  process.stdout.write(JSON.stringify(out) + '\n');
});
