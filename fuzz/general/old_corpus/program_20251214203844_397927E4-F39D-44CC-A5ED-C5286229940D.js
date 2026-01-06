const v2 = new Uint32Array(2);
try { Float64Array.apply(Float64Array, v2); } catch (e) {}
