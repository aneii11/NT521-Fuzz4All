const v2 = { numberingSystem: "hans" };
Symbol();
const v5 = Symbol.iterator;
const v14 = {
    [v5]() {
        let v7 = 10;
        const v13 = {
            next() {
                v7--;
                const v11 = v7 == 0;
                return { done: v11, value: v7 };
            },
        };
        return v13;
    },
};
function F15() {
    if (!new.target) { throw 'must be called with new'; }
    this.c = this;
    this.c = v14;
    [8];
    const v21 = new BigUint64Array(129);
    const v22 = { ...v21 };
}
new F15();
new F15();
const v25 = new F15();
const v30 = new Int16Array(5);
[v25,v30,Int16Array,v14];
function f34(a35, a36) {
    const v38 = Intl.DateTimeFormat;
    return v2;
    const v42 = [-2.2250738585072014e-308,-4.0,NaN,839.5200539587236,-251.87160481931767,-4.0,678.2611307086324,6.0519072614921114,1.0,-6.716529168384621];
    class C43 {
        toString(a45, a46, a47, a48) {
        }
        static [v42] = a35;
        #n(a50, a51, a52, a53) {
        }
    }
    const v64 = {
        day: "numeric",
        dayPeriod: "long",
        era: "narrow",
        fractionalSecondDigits: 491,
        hourCycle: "h12",
        localeMatcher: "lookup",
        minute: "2-digit",
        month: a36,
        numberingSystem: "tibt",
        second: "2-digit",
        weekday: "long",
        year: "2-digit",
        ...F15,
        ...491,
        get a() {
        },
    };
    new v38("vun", v64);
    return 491;
}
function f67() {
}
with (-10) {
}
function F70(a72, a73, a74, a75) {
    if (!new.target) { throw 'must be called with new'; }
}
const v76 = new F70(4, 28161, 4);
try { v76.__proto__ = v76; } catch (e) {}
function F77() {
    if (!new.target) { throw 'must be called with new'; }
}
function f79(a80, a81) {
    gc();
}
F77[Symbol.toPrimitive] = f79;
const v87 = [-923.1955903138785,-923.1955903138785,-923.1955903138785,-923.1955903138785];
function f88() {
}
Object[512] += -923.1955903138785;
const v90 = class {
}
function f91() {
}
Object.defineProperty(v87, F77, { set: f88 });
