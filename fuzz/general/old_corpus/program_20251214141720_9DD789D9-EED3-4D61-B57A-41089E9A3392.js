function f0() {
    return f0;
}
const v4 = Intl.Locale;
try { new v4(f0); } catch (e) {}
const v6 = Intl.DisplayNames;
try { new v6(Symbol, "NFKC"); } catch (e) {}
