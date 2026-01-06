const v0 = /(?:a?)+(abc|def|ghi)?/igum;
const v2 = WebAssembly.Table;
try { new v2(v0); } catch (e) {}
