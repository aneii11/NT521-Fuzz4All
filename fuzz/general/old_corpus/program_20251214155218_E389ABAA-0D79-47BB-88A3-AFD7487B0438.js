const v2 = new Date();
const v3 = v2.toTemporalInstant();
try { v3.add(64); } catch (e) {}
