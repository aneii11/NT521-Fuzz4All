const v1 = new SharedArrayBuffer();
v1.b = v1;
%MajorGCForCompilerTesting();
