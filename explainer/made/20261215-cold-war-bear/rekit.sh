cd $(dirname $0); { cat kit_a.js; echo -n "const GEO = "; cat geo.json; echo ";"; cat kit_b.js kit_c.js; } > kit.js; node --check kit.js && echo kit ok
