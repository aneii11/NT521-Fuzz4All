function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v3 = Intl.Segmenter;
    new v3("bs", { granularity: "grapheme" });
}
new F0();
