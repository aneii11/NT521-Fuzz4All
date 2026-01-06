function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const t3 = Intl.DurationFormat;
const v4 = new t3();
try { v4.formatToParts(F0); } catch (e) {}
