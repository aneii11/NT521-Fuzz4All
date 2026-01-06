const v1 = Symbol(Symbol);
try { JSON.rawJSON(v1); } catch (e) {}
