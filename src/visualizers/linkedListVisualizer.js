/**
 * Linked List Visualizer — renders nodes in a horizontal chain with arrows.
 */
export class LinkedListVisualizer {
  constructor(container) {
    this.container = container;
  }

  render(state) {
    if (!state || !state.nodes) return;
    const { nodes, current = -1, highlighted = [], newNode } = state;

    this.container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'll-viz';

    nodes.forEach((val, i) => {
      const nodeEl = document.createElement('div');
      nodeEl.className = 'll-node';

      const box = document.createElement('div');
      box.className = 'll-box';
      box.textContent = val;

      if (i === current) box.classList.add('current');
      if (highlighted.includes(i)) box.classList.add('highlighted');
      if (val === newNode) box.classList.add('new-node');

      nodeEl.appendChild(box);

      if (i < nodes.length - 1) {
        const arrow = document.createElement('div');
        arrow.className = 'll-arrow';
        arrow.innerHTML = `<svg width="36" height="20" viewBox="0 0 36 20"><line x1="0" y1="10" x2="28" y2="10" stroke="currentColor" stroke-width="2"/><polygon points="28,5 36,10 28,15" fill="currentColor"/></svg>`;
        nodeEl.appendChild(arrow);
      }

      wrap.appendChild(nodeEl);
    });

    // NULL terminator
    const nullEl = document.createElement('div');
    nullEl.className = 'll-node';
    const arrowToNull = document.createElement('div');
    arrowToNull.className = 'll-arrow';
    arrowToNull.innerHTML = `<svg width="36" height="20" viewBox="0 0 36 20"><line x1="0" y1="10" x2="28" y2="10" stroke="currentColor" stroke-width="2"/><polygon points="28,5 36,10 28,15" fill="currentColor"/></svg>`;
    const nullBox = document.createElement('div');
    nullBox.className = 'll-null';
    nullBox.textContent = 'NULL';
    nullEl.appendChild(arrowToNull);
    nullEl.appendChild(nullBox);
    wrap.appendChild(nullEl);

    this.container.appendChild(wrap);
  }

  clear() {
    this.container.innerHTML = '';
  }
}
