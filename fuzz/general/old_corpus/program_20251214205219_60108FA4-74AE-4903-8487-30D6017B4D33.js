const v4 = {
    p(a1, ...a2) {
        return { __proto__: a2, ...a2 };
    },
};
v4.p();
JSON.isRawJSON(v4);
