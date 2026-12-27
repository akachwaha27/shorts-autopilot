cd $(dirname $0); { cat kit_a.js; echo -n "const GEO = "; cat geo.json; echo ";"; cat kit_n.js kit_d.js kit_p.js; [ -f kit_x.js ] && cat kit_x.js; } > kit.js; node --check kit.js && echo kit ok
