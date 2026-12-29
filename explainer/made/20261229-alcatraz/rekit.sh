cd $(dirname $0); { cat kit_a.js; echo -n "const GEO = "; cat geo.json; echo ";"; cat kit_n.js kit_d.js kit_p.js; [ -f kit_z.js ] && cat kit_z.js; } > kit.js; node --check kit.js && echo kit ok
