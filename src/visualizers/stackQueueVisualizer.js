/**
 * Stack & Queue Visualizer — renders stack (vertical) and queue (horizontal) structures.
 */
export class StackQueueVisualizer {
  constructor(container) {
    this.container = container;
  }

  render(state) {
    if (!state) return;
    if (state.type === 'stack') this.renderStack(state);
    else if (state.type === 'queue') this.renderQueue(state);
  }

  renderStack(state) {
    const { items = [], adding, removing } = state;
    this.container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'stack-viz';

    const label = document.createElement('div');
    label.className = 'sq-label';
    label.textContent = 'STACK';

    const container = document.createElement('div');
    container.className = 'stack-container';

    items.forEach((val, i) => {
      const el = document.createElement('div');
      el.className = 'sq-item';
      el.textContent = val;
      if (i === items.length - 1) el.classList.add('top');
      if (val === adding) el.classList.add('adding');
      if (val === removing) el.classList.add('removing');
      container.appendChild(el);
    });

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Empty';
      empty.style.fontSize = '11px';
      empty.style.padding = '12px';
      container.appendChild(empty);
    }

    wrap.appendChild(label);
    wrap.appendChild(container);
    this.container.appendChild(wrap);
  }

  renderQueue(state) {
    const { items = [], adding, removing } = state;
    this.container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'queue-viz';

    const frontLabel = document.createElement('div');
    frontLabel.className = 'sq-side-label';
    frontLabel.textContent = 'FRONT';

    const container = document.createElement('div');
    container.className = 'queue-container';

    items.forEach((val, i) => {
      const el = document.createElement('div');
      el.className = 'sq-item';
      el.textContent = val;
      if (i === 0) el.classList.add('front');
      if (val === adding) el.classList.add('adding');
      if (val === removing) el.classList.add('removing');
      container.appendChild(el);
    });

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Empty';
      empty.style.fontSize = '11px';
      empty.style.padding = '12px';
      container.appendChild(empty);
    }

    const backLabel = document.createElement('div');
    backLabel.className = 'sq-side-label';
    backLabel.textContent = 'BACK';

    wrap.appendChild(frontLabel);
    wrap.appendChild(container);
    wrap.appendChild(backLabel);
    this.container.appendChild(wrap);
  }

  clear() {
    this.container.innerHTML = '';
  }
}
