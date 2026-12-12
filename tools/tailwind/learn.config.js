// Dựng css/tw-learn.css cho hoc-tap.html
const r = p => require('path').resolve(__dirname, '../..', p).replace(/\\/g, '/');
module.exports = {
  content: [r('hoc-tap.html'), r('js/**/*.js'), r('learn/**/*.js'), r('data/physics*.js')],
  theme: { extend: { fontFamily: { sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'monospace'] } } }
};
