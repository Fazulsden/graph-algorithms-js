function bfs(graph, start) {
  const seen = new Set([start]), order = [], queue = [start];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    order.push(node);
    for (const next of graph[node] || []) if (!seen.has(next)) { seen.add(next); queue.push(next); }
  }
  return order;
}

function dfs(graph, start, seen = new Set(), order = []) {
  seen.add(start);
  order.push(start);
  for (const next of graph[start] || []) if (!seen.has(next)) dfs(graph, next, seen, order);
  return order;
}

/* Kahn's algorithm; returns null when the directed graph has a cycle */
function topoSort(graph) {
  const indeg = {};
  for (const node of Object.keys(graph)) {
    indeg[node] = indeg[node] || 0;
    for (const next of graph[node]) indeg[next] = (indeg[next] || 0) + 1;
  }
  const queue = Object.keys(indeg).filter(n => indeg[n] === 0), order = [];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    order.push(node);
    for (const next of graph[node] || []) if (--indeg[next] === 0) queue.push(next);
  }
  return order.length === Object.keys(indeg).length ? order : null;
}

function hasCycle(graph) {
  return topoSort(graph) === null;
}

/* graph[node] = [[neighbour, weight], ...] */
function dijkstra(graph, start) {
  const dist = {}, done = new Set();
  for (const node of Object.keys(graph)) dist[node] = Infinity;
  dist[start] = 0;
  for (;;) {
    let node = null;
    for (const n of Object.keys(dist)) if (!done.has(n) && dist[n] < Infinity && (node === null || dist[n] < dist[node])) node = n;
    if (node === null) return dist;
    done.add(node);
    for (const [next, w] of graph[node] || []) {
      if (!(next in dist)) dist[next] = Infinity;
      if (dist[node] + w < dist[next]) dist[next] = dist[node] + w;
    }
  }
}

function numIslands(grid) {
  const g = grid.map(row => [...row]);
  let count = 0;
  const sink = (r, c) => {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] !== '1') return;
    g[r][c] = '0';
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  };
  for (let r = 0; r < g.length; r++) for (let c = 0; c < g[0].length; c++) if (g[r][c] === '1') { count++; sink(r, c); }
  return count;
}

module.exports = { bfs, dfs, topoSort, hasCycle, dijkstra, numIslands };
