const v2 = new Int8Array(178);
for (const v3 in v2) {
}
for (let i = 0; i < 10; i++) {
    %MajorGCForCompilerTesting();
}
