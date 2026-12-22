cd $(dirname $0); { cat kit_a.js kit_b.js; echo -n "const GEO = "; cat geo.json; echo ";"; cat kit_c.js kit_e.js kit_d.js kit_f.js kit_r.js; } > kit.js; node --check kit.js && echo kit ok
