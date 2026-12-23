// Builds hiv-guide.html, the published page, from hiv-guide.src.html, the page you edit.
// It replaces the four outside scripts (Tailwind, React, ReactDOM, Babel) with code inside the page, so the app
// opens even when those sites are blocked or down, and works offline from one saved file.
// usage: npm install   (once)   then   npm run build
const fs = require('fs'), path = require('path');
const babel = require('@babel/core'), postcss = require('postcss'), tailwind = require('tailwindcss');
const here = (f) => path.join(__dirname, f);
const read = (f) => fs.readFileSync(f, 'utf8');
const lib = (f) => read(here('node_modules/' + f)).replace(/<\/script/gi, '<\\/script');

(async () => {
  let page = read(here('hiv-guide.src.html')).replace(/\r\n/g, '\n');
  // Replace exactly one match, with the new text taken literally ($ has no special meaning)
  const swap = (find, text, what) => {
    const n = page.match(new RegExp(find.source, 'g')) || [];
    if (n.length !== 1) throw new Error(what + ': expected 1 match in hiv-guide.src.html, found ' + n.length);
    page = page.replace(find, () => text);
  };

  const jsx = page.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);
  const conf = page.match(/<script>\s*tailwind\.config = (\{[\s\S]*?\});\s*<\/script>/);
  if (!jsx || !conf) throw new Error('Could not find the app code or the Tailwind settings in hiv-guide.src.html');

  // Same settings as the page had for Tailwind in the browser; the classes are read from the page itself
  const config = { ...new Function('return ' + conf[1])(), content: [{ raw: page, extension: 'html' }] };
  const css = (await postcss([tailwind(config)]).process('@tailwind base;@tailwind components;@tailwind utilities;', { from: undefined })).css;
  // Classic runtime: React is a global here, as it was with Babel in the browser. Comments and layout are kept readable.
  const js = babel.transformSync(jsx[1], { presets: [[require.resolve('@babel/preset-react'), { runtime: 'classic' }]], configFile: false, babelrc: false, compact: false }).code;
  if (/<\/script/i.test(js)) throw new Error('The app code contains a closing script tag');

  swap(/<script type="text\/babel">[\s\S]*?<\/script>/, '<script>\n(function () {\n' + js + '\n})();\n  </script>', 'app code');
  swap(/ *<!-- Tailwind CSS CDN -->\n/, '', 'Tailwind comment');
  swap(/ *<script src="https:\/\/cdn\.tailwindcss\.com[^"]*"><\/script>\n/, '', 'Tailwind script');
  swap(/ *<script>\s*tailwind\.config = \{[\s\S]*?\};\s*<\/script>\n/, '', 'Tailwind settings');
  swap(/<script src="https:\/\/unpkg\.com\/react@[^"]*"><\/script>/, '<script>' + lib('react/umd/react.production.min.js') + '</script>', 'React');
  swap(/<script src="https:\/\/unpkg\.com\/react-dom@[^"]*"><\/script>/, '<script>' + lib('react-dom/umd/react-dom.production.min.js') + '</script>', 'ReactDOM');
  swap(/ *<!-- Babel Standalone[^\n]*-->\n *<script src="https:\/\/unpkg\.com\/@babel[^"]*"><\/script>\n/, '', 'Babel');
  // Last in the head, where Tailwind put its styles in the browser
  swap(/<\/head>/, '  <style>' + css + '</style>\n</head>', 'end of head');
  swap(/<!DOCTYPE html>\n/, '<!DOCTYPE html>\n<!-- Built by build.js from hiv-guide.src.html. Edit that file, not this one. -->\n', 'doctype');
  if (/<script[^>]+src=/i.test(page.slice(0, page.indexOf('<style>')))) throw new Error('An outside script is still in the page');

  fs.writeFileSync(here('hiv-guide.html'), page);
  console.log('hiv-guide.html: ' + (page.length / 1e6).toFixed(2) + ' MB');
})().catch((e) => { console.error(e.message); process.exit(1); });
