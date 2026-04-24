/**
 * Graph Visualizer — renders graph nodes in a circular layout with SVG edges.
 */
export class GraphVisualizer {
  constructor(container) {
    this.container = container;
  }

  render(state) {
    if (!state || !state.nodes) return;
    const { nodes, edges, visited = [], current, queue = [], activeEdge } = state;
    const visitedSet = new Set(visited);
    const queueSet = new Set(queue);

    this.container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'graph-viz';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    wrap.appendChild(svg);

    const w = this.container.clientWidth || 500;
    const h = this.container.clientHeight || 300;
    const cx = w / 2, cy = h / 2;
    const radius = Math.min(w, h) * 0.34;

    // Position nodes in a circle
    const positions = {};
    nodes.forEach((n, i) => {
      const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2;
      positions[n] = { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
    });

    // Draw edges
    edges.forEach(([a, b]) => {
      const pa = positions[a], pb = positions[b];
      if (!pa || !pb) return;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', pa.x);
      line.setAttribute('y1', pa.y);
      line.setAttribute('x2', pb.x);
      line.setAttribute('y2', pb.y);
      line.classList.add('graph-edge');
      if (activeEdge && ((activeEdge[0] === a && activeEdge[1] === b) || (activeEdge[0] === b && activeEdge[1] === a))) {
        line.classList.add('active');
      }
      svg.appendChild(line);
    });

    // Draw nodes
    nodes.forEach(n => {
      const pos = positions[n];
      const el = document.createElement('div');
      el.className = 'graph-node';
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
      el.textContent = n;

      if (n === current) el.classList.add('current');
      else if (visitedSet.has(n)) el.classList.add('visited');
      if (queueSet.has(n)) el.classList.add('in-queue');

      wrap.appendChild(el);
    });

    this.container.appendChild(wrap);
  }

  clear() {
    this.container.innerHTML = '';
  }
}
