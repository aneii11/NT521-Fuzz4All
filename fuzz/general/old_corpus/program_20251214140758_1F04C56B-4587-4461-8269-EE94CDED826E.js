const v2 = Temporal.PlainTime;
const v5 = v2.from({ hour: 25 });
try { v5.equals(13); } catch (e) {}
