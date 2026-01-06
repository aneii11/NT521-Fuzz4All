function f1() {
    const v3 = Intl.PluralRules;
    const v6 = new v3("be_BY", {});
    return v6;
}
WeakMap.constructor = f1;
const v7 = WeakMap.constructor;
try { v7(); } catch (e) {}
