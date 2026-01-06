function F1() {
    if (!new.target) { throw 'must be called with new'; }
    this.e = "function";
}
const v3 = new F1();
function f5() {
    return v3;
}
const v6 = f5?.constructor;
try { new v6(F1); } catch (e) {}
const v11 = new Uint8Array(9);
const v12 = [-1626311572,-2,4,1073741823,42777,268435441,-16];
try { v12.lastIndexOf(v11); } catch (e) {}
const v14 = [5.0,207675.03408586187,-771.1847815431798,-608918.0564222096,7.462267684104329,-1.0];
const v16 = Symbol.iterator;
const v25 = {
    [v16]() {
        let v18 = 10;
        const v24 = {
            next() {
                v18--;
                const v22 = v18 == 0;
                return { done: v22, value: v18 };
            },
        };
        return v24;
    },
};
v25.e = v25;
const v26 = [-2.2250738585072014e-308,2.220446049250313e-16,1000000000.0,521615.1441062016,-2.0];
try { v26.lastIndexOf(9); } catch (e) {}
const v28 = [v12,f5,v26,v25,v14];
v28[0] = v28;
new Uint32Array();
for (const v35 of Array(2416)) {
    v35 ?? v35;
}
257 !== 257;
new Float64Array(257);
for (let [v41,v42,v43,v44] of "14") {
    try { v41.trimLeft(); } catch (e) {}
    v42 ?? v42;
    v43 ?? v43;
}
function F48(a50, a51, a52) {
    if (!new.target) { throw 'must be called with new'; }
}
const v53 = new F48();
try { v53.valueOf(); } catch (e) {}
