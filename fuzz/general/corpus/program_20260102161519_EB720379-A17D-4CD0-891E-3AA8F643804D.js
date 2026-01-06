function f1() {
    return f1;
}
f1.millisecond = -54535;
const t4 = Temporal.PlainTime;
const v4 = new t4();
v4.since(f1);
