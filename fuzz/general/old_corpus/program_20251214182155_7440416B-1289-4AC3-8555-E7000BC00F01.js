const v1 = Temporal.PlainTime;
const v7 = {
    hour: 1,
    microsecond: 22,
    minute: 46,
    nanosecond: 415,
    second: 12,
};
v1.from(v7, { overflow: "reject" });
