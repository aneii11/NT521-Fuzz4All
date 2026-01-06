function f0(a1, a2, a3) {
    const v5 = Intl.DateTimeFormat;
    v5("dz", { hour12: true, numberingSystem: "sora", timeZone: "sora" });
    return Intl;
}
try { f0(); } catch (e) {}
