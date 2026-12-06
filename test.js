const assert = require('assert');
const { bfs, dfs, topoSort, hasCycle, dijkstra, numIslands } = require('./graph');

const g = { a: ['b', 'c'], b: ['d'], c: ['d'], d: ['e'], e: [] };
assert.deepStrictEqual(bfs(g, 'a'), ['a', 'b', 'c', 'd', 'e']);
assert.deepStrictEqual(dfs(g, 'a'), ['a', 'b', 'd', 'e', 'c']);

const order = topoSort(g);
for (const node of Object.keys(g)) for (const next of g[node]) assert.ok(order.indexOf(node) < order.indexOf(next));
assert.strictEqual(hasCycle(g), false);
assert.strictEqual(hasCycle({ a: ['b'], b: ['c'], c: ['a'] }), true);

const w = { a: [['b', 4], ['c', 1]], b: [['d', 1]], c: [['b', 2], ['d', 5]], d: [], z: [] };
assert.deepStrictEqual(dijkstra(w, 'a'), { a: 0, b: 3, c: 1, d: 4, z: Infinity });

assert.strictEqual(numIslands(['11000', '11000', '00100', '00011']), 3);
assert.strictEqual(numIslands(['000', '000']), 0);
console.log('all checks passed');
