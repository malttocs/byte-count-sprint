# Byte Count Sprint — make.fun entry

A Node 22 program that counts occurrences of each byte value (0–255) in
the input and writes "byte count" lines, ascending by byte value. Built
for the make.fun bounty "Byte Count Sprint: Fastest Node 22 Counter" —
fastest correct entry wins.

Run: `node main.ts` (reads `/input/<id>.in`, writes `/output/<id>.out`).

The counter is an unrolled x16 loop over two striped counter arrays:
striping breaks the load-add-store dependency chain on repeated bytes,
unrolling cuts loop overhead on random data.
