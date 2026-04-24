/**
 * Visualizer Manager — delegates rendering to the appropriate visualizer based on type.
 */
import { ArrayVisualizer } from './arrayVisualizer.js';
import { TreeVisualizer } from './treeVisualizer.js';
import { LinkedListVisualizer } from './linkedListVisualizer.js';
import { GraphVisualizer } from './graphVisualizer.js';
import { StackQueueVisualizer } from './stackQueueVisualizer.js';

export class VisualizerManager {
  constructor(container) {
    this.container = container;
    this.visualizers = {
      array: new ArrayVisualizer(container),
      tree: new TreeVisualizer(container),
      linkedlist: new LinkedListVisualizer(container),
      graph: new GraphVisualizer(container),
      stack: new StackQueueVisualizer(container),
      queue: new StackQueueVisualizer(container),
    };
    this.currentType = null;
  }

  render(vizState) {
    if (!vizState || !vizState.type) {
      this.clear();
      return;
    }

    const visualizer = this.visualizers[vizState.type];
    if (!visualizer) {
      this.clear();
      return;
    }

    this.currentType = vizState.type;
    visualizer.render(vizState);
  }

  clear() {
    this.container.innerHTML = '';
    this.currentType = null;
  }

  getTypeName() {
    const names = {
      array: 'Array',
      tree: 'Binary Tree',
      linkedlist: 'Linked List',
      graph: 'Graph',
      stack: 'Stack',
      queue: 'Queue'
    };
    return names[this.currentType] || '—';
  }
}
