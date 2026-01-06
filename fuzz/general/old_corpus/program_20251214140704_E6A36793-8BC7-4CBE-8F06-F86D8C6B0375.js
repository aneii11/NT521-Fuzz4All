let v0 = -16;
const v2 = `
    [...v0] = v2;
    v0[2] = "symbol";
`;
eval(v2);
%MajorGCForCompilerTesting();
