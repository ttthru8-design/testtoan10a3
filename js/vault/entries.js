// Master Dark Arts Vault Catalog Assembler (Mathematics + Chemistry + Biology; Physics strictly excluded)
(function () {
  var Schema = typeof window !== 'undefined' ? window.VaultSchema : null;
  var mods = typeof window !== 'undefined' ? (window.VaultModules || {}) : {};

  if (!Schema && typeof require === 'function') {
    Schema = require('./schema.js');
    mods = {
      mathVectors: require('./entries-math-vectors.js'),
      mathAlgebra: require('./entries-math-algebra.js'),
      mathGeoProb: require('./entries-math-geo-prob.js'),
      chemistry: require('./entries-chemistry.js'),
      biology: require('./entries-biology.js')
    };
  }

  var raw = []
    .concat(mods.mathVectors || [])
    .concat(mods.mathAlgebra || [])
    .concat(mods.mathGeoProb || [])
    .concat(mods.chemistry || [])
    .concat(mods.biology || []);

  var allowed = (Schema && Schema.ALLOWED_SUBJECTS) || { mathematics: 1, chemistry: 1, biology: 1 };
  var entries = [];
  for (var i = 0; i < raw.length; i++) {
    var item = raw[i];
    if (!item || !allowed[item.subject] || item.subject === 'physics') continue;
    entries.push(Schema && Schema.normalizeEntry ? Schema.normalizeEntry(item) : item);
  }

  if (typeof window !== 'undefined') window.VaultEntries = entries;
  if (typeof module !== 'undefined' && module.exports) module.exports = entries;
})();
