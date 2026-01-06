const v0 = /()foo(?<!bar)baz*/isyg;
const v1 = v0.constructor;
try { v1.escape(v0, v1, v1); } catch (e) {}
