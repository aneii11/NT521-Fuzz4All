const v3 = new Date();
const v4 = v3.setFullYear(13, "getCanonicalLocales");
const v5 = v3.setMonth();
try { Intl.ListFormat(Date, v3, v4, v5, "getCanonicalLocales"); } catch (e) {}
