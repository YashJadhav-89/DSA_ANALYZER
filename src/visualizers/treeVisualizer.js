/**
 * Tree Visualizer — renders binary trees with positioned nodes and SVG edges.
 */
export class TreeVisualizer {
  constructor(container) {
    this.container = container;
  }

  render(state) {
    if (!state || !state.root) return;
    this.container.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'tree-viz';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    wrap.appendChild(svg);

    const { root, visited = [], current, inserting } = state;
    const visitedSet = new Set(visited);

    // Calculate positions
    const positions = new Map();
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 300;

    function layout(node, x, y, spread, depth) {
      if (!node) return;
      positions.set(node.val, { x, y, node });
      layout(node.left, x - spread, y + 65, spread * 0.55, depth + 1);
      layout(node.right, x + spread, y + 65, spread * 0.55, depth + 1);
    }

    layout(root, width / 2, 40, Math.min(width / 4, 140), 0);

    // Draw edges
    function drawEdges(node) {
      if (!node) return;
      const pos = positions.get(node.val);
      if (node.left) {
        const lp = positions.get(node.left.val);
        if (pos && lp) {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', pos.x);
          line.setAttribute('y1', pos.y);
          line.setAttribute('x2', lp.x);
          line.setAttribute('y2', lp.y);
          line.classList.add('tree-edge');
          if (visitedSet.has(node.val) && visitedSet.has(node.left.val)) line.classList.add('active');
          svg.appendChild(line);
        }
        drawEdges(node.left);
      }
      if (node.right) {
        const rp = positions.get(node.right.val);
        if (pos && rp) {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', pos.x);
          line.setAttribute('y1', pos.y);
          line.setAttribute('x2', rp.x);
          line.setAttribute('y2', rp.y);
          line.classList.add('tree-edge');
          if (visitedSet.has(node.val) && visitedSet.has(node.right.val)) line.classList.add('active');
          svg.appendChild(line);
        }
        drawEdges(node.right);
      }
    }
    drawEdges(root);

    // Draw nodes
    positions.forEach(({ x, y, node: n }, val) => {
      const el = document.createElement('div');
      el.className = 'tree-node';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.textContent = val;

      if (val === current) el.classList.add('current');
      else if (visitedSet.has(val)) el.classList.add('visited');
      if (val === inserting) el.classList.add('inserting');

      wrap.appendChild(el);
    });

    this.container.appendChild(wrap);
  }

  clear() {
    this.container.innerHTML = '';
  }
}
