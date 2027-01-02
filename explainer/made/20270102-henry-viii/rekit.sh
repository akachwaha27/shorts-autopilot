cd $(dirname $0); { cat kit_a.js; echo -n "const GEO = "; cat geo.json; echo ";"; cat kit_g.js kit_d.js kit_j2.js kit_h.js; } > kit.js; node --check kit.js && echo kit ok
