class C1 {
}
const t2 = Intl.RelativeTimeFormat;
const v4 = new t2();
try { v4.formatToParts(C1, -536870912n); } catch (e) {}
