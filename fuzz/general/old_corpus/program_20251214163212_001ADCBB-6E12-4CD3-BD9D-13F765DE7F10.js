try {
    const v1 = Intl.Segmenter;
    const v3 = {};
    v3[Symbol.toPrimitive] = v1;
    v3.localeMatcher = v3;
    new v1("ii", v3);
} catch(e7) {
}
