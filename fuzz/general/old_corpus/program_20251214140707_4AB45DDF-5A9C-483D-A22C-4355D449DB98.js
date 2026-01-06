function f1() {
    return f1;
}
f1.second = BigInt64Array;
const t4 = Temporal.PlainTime;
const v4 = new t4();
try { v4.since(f1); } catch (e) {}
