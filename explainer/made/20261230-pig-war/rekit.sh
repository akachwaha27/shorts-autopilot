cd $(dirname $0); cat kit_a.js geo.js geop.js kit_b.js kit_c.js kit_w.js kit_d.js > kit.js; node --check kit.js && echo kit ok
