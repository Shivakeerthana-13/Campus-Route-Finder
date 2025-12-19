// script.js

export function dijkstra(graph, start, end) {
  const distances = {};
  const prev = {};
  const pq = new Set(Object.keys(graph));

  Object.keys(graph).forEach(node => {
    distances[node] = Infinity;
    prev[node] = null;
  });
  distances[start] = 0;

  while (pq.size > 0) {
    let minNode = [...pq].reduce((a, b) => distances[a] < distances[b] ? a : b);
    pq.delete(minNode);

    if (minNode === end) break;

    for (let neighbor of graph[minNode]) {
      let alt = distances[minNode] + neighbor.weight;
      if (alt < distances[neighbor.node]) {
        distances[neighbor.node] = alt;
        prev[neighbor.node] = minNode;
      }
    }
  }

  const path = [];
  let curr = end;
  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }

  return { distance: distances[end], path };
}
