function f1(a2, a3) {
    const v5 = Intl.DateTimeFormat;
    const v18 = {
        day: "numeric",
        dayPeriod: "long",
        era: "narrow",
        fractionalSecondDigits: 491,
        hourCycle: "h12",
        localeMatcher: "lookup",
        minute: "2-digit",
        month: "long",
        numberingSystem: "tibt",
        second: "2-digit",
        weekday: "long",
        year: "2-digit",
    };
    new v5("vun", v18);
    return 491;
}
try { f1(); } catch (e) {}
