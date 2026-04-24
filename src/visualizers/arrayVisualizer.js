/**
 * Array Visualizer — renders arrays as animated bar charts with state highlighting.
 */
export class ArrayVisualizer {
  constructor(container) {
    this.container = container;
  }

  render(state) {
    if (!state || !state.data) return;
    const { data, comparing, swapped, sorted, active, pivot, found } = state;
    const maxVal = Math.max(...data, 1);
    const containerHeight = this.container.clientHeight - 50;

    this.container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'array-viz';
    wrap.style.height = '100%';

    data.forEach((val, i) => {
      const barWrap = document.createElement('div');
      barWrap.className = 'array-bar-wrap';

      const bar = document.createElement('div');
      bar.className = 'array-bar';
      const h = Math.max(((val / maxVal) * (containerHeight - 30)), 12);
      bar.style.height = `${h}px`;

      // State classes
      if (sorted && sorted.includes(i)) bar.classList.add('sorted');
      if (comparing && comparing.includes(i)) bar.classList.add('comparing');
      if (swapped && swapped.includes(i)) bar.classList.add('swapped');
      if (active && active.includes(i)) bar.classList.add('active');
      if (found && found.includes(i)) bar.classList.add('found');
      if (pivot === i) bar.classList.add('pivot');

      const valLabel = document.createElement('span');
      valLabel.className = 'bar-val';
      valLabel.textContent = val;
      bar.appendChild(valLabel);

      const idxLabel = document.createElement('span');
      idxLabel.className = 'array-bar-index';
      idxLabel.textContent = i;

      barWrap.appendChild(bar);
      barWrap.appendChild(idxLabel);
      wrap.appendChild(barWrap);
    });

    this.container.appendChild(wrap);
  }

  clear() {
    this.container.innerHTML = '';
  }
}
