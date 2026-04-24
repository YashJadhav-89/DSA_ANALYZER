/**
 * Algorithm Templates — each has display code and a run(tracer) function
 * that produces step-by-step execution frames with visualization data.
 */

export const templates = [
  // ===== SORTING =====
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Sorting',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    code: `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

bubbleSort([64, 34, 25, 12, 22, 11, 90]);`,
    run(tracer) {
      const arr = [64, 34, 25, 12, 22, 11, 90];
      const n = arr.length;
      const sorted = [];
      tracer.log(1, 'Initialize array for Bubble Sort', { arr: [...arr], n }, { type: 'array', data: [...arr], sorted: [] });
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          tracer.log(4, `Compare arr[${j}]=${arr[j]} with arr[${j+1}]=${arr[j+1]}`, { i, j, arr: [...arr] }, { type: 'array', data: [...arr], comparing: [j, j + 1], sorted: [...sorted] });
          if (arr[j] > arr[j + 1]) {
            const temp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = temp;
            tracer.log(7, `Swapped! arr[${j}]=${arr[j]}, arr[${j+1}]=${arr[j+1]}`, { i, j, arr: [...arr], temp }, { type: 'array', data: [...arr], swapped: [j, j + 1], sorted: [...sorted] });
          }
        }
        sorted.unshift(n - 1 - i);
        tracer.log(3, `Pass ${i + 1} done. Position ${n - 1 - i} is sorted`, { i, arr: [...arr] }, { type: 'array', data: [...arr], sorted: [...sorted] });
      }
      sorted.unshift(0);
      tracer.log(12, '✓ Array is fully sorted!', { arr: [...arr] }, { type: 'array', data: [...arr], sorted: Array.from({ length: n }, (_, k) => k) });
    }
  },

  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'Sorting',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    code: `function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
  return arr;
}

selectionSort([29, 10, 14, 37, 13]);`,
    run(tracer) {
      const arr = [29, 10, 14, 37, 13];
      const n = arr.length;
      const sorted = [];
      tracer.log(1, 'Initialize array for Selection Sort', { arr: [...arr], n }, { type: 'array', data: [...arr], sorted: [] });
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        tracer.log(3, `Looking for minimum starting at index ${i}`, { i, minIdx, arr: [...arr] }, { type: 'array', data: [...arr], active: [i], sorted: [...sorted] });
        for (let j = i + 1; j < n; j++) {
          tracer.log(4, `Compare arr[${j}]=${arr[j]} with current min arr[${minIdx}]=${arr[minIdx]}`, { i, j, minIdx, arr: [...arr] }, { type: 'array', data: [...arr], comparing: [j, minIdx], active: [i], sorted: [...sorted] });
          if (arr[j] < arr[minIdx]) {
            minIdx = j;
            tracer.log(6, `New minimum found at index ${j}: ${arr[j]}`, { i, j, minIdx, arr: [...arr] }, { type: 'array', data: [...arr], pivot: minIdx, active: [i], sorted: [...sorted] });
          }
        }
        if (minIdx !== i) {
          [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
          tracer.log(9, `Swap arr[${i}] and arr[${minIdx}]`, { i, minIdx, arr: [...arr] }, { type: 'array', data: [...arr], swapped: [i, minIdx], sorted: [...sorted] });
        }
        sorted.push(i);
        tracer.log(3, `Position ${i} is now sorted`, { i, arr: [...arr] }, { type: 'array', data: [...arr], sorted: [...sorted] });
      }
      sorted.push(n - 1);
      tracer.log(13, '✓ Array is fully sorted!', { arr: [...arr] }, { type: 'array', data: [...arr], sorted: Array.from({ length: n }, (_, k) => k) });
    }
  },

  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'Sorting',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    code: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}

insertionSort([12, 11, 13, 5, 6]);`,
    run(tracer) {
      const arr = [12, 11, 13, 5, 6];
      const sorted = [0];
      tracer.log(1, 'Initialize array for Insertion Sort', { arr: [...arr] }, { type: 'array', data: [...arr], sorted: [0] });
      for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        tracer.log(3, `Pick key = ${key} at index ${i}`, { i, key, j, arr: [...arr] }, { type: 'array', data: [...arr], active: [i], sorted: [...sorted] });
        while (j >= 0 && arr[j] > key) {
          tracer.log(5, `arr[${j}]=${arr[j]} > key=${key}, shift right`, { i, key, j, arr: [...arr] }, { type: 'array', data: [...arr], comparing: [j, j + 1], sorted: [...sorted] });
          arr[j + 1] = arr[j];
          j--;
        }
        arr[j + 1] = key;
        sorted.push(i);
        tracer.log(8, `Insert key=${key} at position ${j + 1}`, { i, key, arr: [...arr] }, { type: 'array', data: [...arr], swapped: [j + 1], sorted: [...sorted] });
      }
      tracer.log(11, '✓ Array is fully sorted!', { arr: [...arr] }, { type: 'array', data: [...arr], sorted: Array.from({ length: arr.length }, (_, k) => k) });
    }
  },

  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'Sorting',
    complexity: { time: 'O(n log n)', space: 'O(log n)' },
    code: `function quickSort(arr, lo, hi) {
  if (lo < hi) {
    let pi = partition(arr, lo, hi);
    quickSort(arr, lo, pi - 1);
    quickSort(arr, pi + 1, hi);
  }
}

function partition(arr, lo, hi) {
  let pivot = arr[hi];
  let i = lo - 1;
  for (let j = lo; j < hi; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
  return i + 1;
}

let data = [38, 27, 43, 3, 9, 82, 10];
quickSort(data, 0, data.length - 1);`,
    run(tracer) {
      const arr = [38, 27, 43, 3, 9, 82, 10];
      const n = arr.length;
      const sortedSet = new Set();
      tracer.log(1, 'Initialize array for Quick Sort', { arr: [...arr] }, { type: 'array', data: [...arr], sorted: [] });
      function qs(lo, hi) {
        if (lo < hi) {
          const pivotVal = arr[hi];
          tracer.log(9, `Partition [${lo}..${hi}], pivot = ${pivotVal} at index ${hi}`, { lo, hi, pivot: pivotVal, arr: [...arr] }, { type: 'array', data: [...arr], pivot: hi, sorted: [...sortedSet] });
          let i = lo - 1;
          for (let j = lo; j < hi; j++) {
            tracer.log(12, `Compare arr[${j}]=${arr[j]} with pivot=${pivotVal}`, { i, j, arr: [...arr] }, { type: 'array', data: [...arr], comparing: [j, hi], pivot: hi, sorted: [...sortedSet] });
            if (arr[j] < pivotVal) {
              i++;
              [arr[i], arr[j]] = [arr[j], arr[i]];
              tracer.log(14, `Swap arr[${i}] and arr[${j}]`, { i, j, arr: [...arr] }, { type: 'array', data: [...arr], swapped: [i, j], pivot: hi, sorted: [...sortedSet] });
            }
          }
          [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
          const pi = i + 1;
          sortedSet.add(pi);
          tracer.log(17, `Pivot ${pivotVal} placed at index ${pi}`, { pi, arr: [...arr] }, { type: 'array', data: [...arr], swapped: [pi, hi], sorted: [...sortedSet] });
          qs(lo, pi - 1);
          qs(pi + 1, hi);
        } else if (lo === hi) {
          sortedSet.add(lo);
        }
      }
      qs(0, n - 1);
      tracer.log(5, '✓ Array is fully sorted!', { arr: [...arr] }, { type: 'array', data: [...arr], sorted: Array.from({ length: n }, (_, k) => k) });
    }
  },

  // ===== SEARCHING =====
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'Searching',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

binarySearch([2, 5, 8, 12, 16, 23, 38, 45, 67, 91], 23);`,
    run(tracer) {
      const arr = [2, 5, 8, 12, 16, 23, 38, 45, 67, 91];
      const target = 23;
      let left = 0, right = arr.length - 1;
      tracer.log(1, `Search for target = ${target}`, { arr: [...arr], target, left, right }, { type: 'array', data: [...arr] });
      while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        tracer.log(5, `mid = ${mid}, arr[${mid}] = ${arr[mid]}`, { left, right, mid, target }, { type: 'array', data: [...arr], active: [mid], comparing: [left, right] });
        if (arr[mid] === target) {
          tracer.log(6, `✓ Found target ${target} at index ${mid}!`, { left, right, mid, result: mid }, { type: 'array', data: [...arr], found: [mid] });
          return;
        }
        if (arr[mid] < target) {
          left = mid + 1;
          tracer.log(7, `arr[${mid}]=${arr[mid]} < ${target}, search right half`, { left, right }, { type: 'array', data: [...arr], comparing: [left, right] });
        } else {
          right = mid - 1;
          tracer.log(8, `arr[${mid}]=${arr[mid]} > ${target}, search left half`, { left, right }, { type: 'array', data: [...arr], comparing: [left, right] });
        }
      }
      tracer.log(10, `Target ${target} not found`, { result: -1 }, { type: 'array', data: [...arr] });
    }
  },

  {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'Searching',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}

linearSearch([4, 2, 7, 1, 9, 3], 9);`,
    run(tracer) {
      const arr = [4, 2, 7, 1, 9, 3];
      const target = 9;
      tracer.log(1, `Search for target = ${target}`, { arr: [...arr], target }, { type: 'array', data: [...arr] });
      for (let i = 0; i < arr.length; i++) {
        tracer.log(2, `Check index ${i}: arr[${i}] = ${arr[i]}`, { i, target }, { type: 'array', data: [...arr], active: [i] });
        if (arr[i] === target) {
          tracer.log(3, `✓ Found target ${target} at index ${i}!`, { i, result: i }, { type: 'array', data: [...arr], found: [i] });
          return;
        }
      }
      tracer.log(7, `Target ${target} not found`, { result: -1 }, { type: 'array', data: [...arr] });
    }
  },

  // ===== TREES =====
  {
    id: 'bst-insert',
    name: 'BST Insert',
    category: 'Trees',
    complexity: { time: 'O(h)', space: 'O(h)' },
    code: `class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

function insert(root, val) {
  if (!root) return new Node(val);
  if (val < root.val)
    root.left = insert(root.left, val);
  else
    root.right = insert(root.right, val);
  return root;
}

let root = null;
[15, 10, 20, 8, 12, 18, 25].forEach(v => {
  root = insert(root, v);
});`,
    run(tracer) {
      const values = [15, 10, 20, 8, 12, 18, 25];
      let tree = null;
      function toViz(node) {
        if (!node) return null;
        return { val: node.val, left: toViz(node.left), right: toViz(node.right) };
      }
      function ins(node, val, visited) {
        if (!node) {
          return { val, left: null, right: null };
        }
        visited.push(node.val);
        tracer.log(11, `At node ${node.val}: ${val} ${val < node.val ? '<' : '≥'} ${node.val}, go ${val < node.val ? 'left' : 'right'}`, { currentNode: node.val, inserting: val }, { type: 'tree', root: toViz(tree), visited: [...visited], current: node.val, inserting: val });
        if (val < node.val) node.left = ins(node.left, val, visited);
        else node.right = ins(node.right, val, visited);
        return node;
      }
      values.forEach((v, i) => {
        tracer.log(19, `Insert value ${v} into BST`, { insertValue: v, step: i + 1 }, { type: 'tree', root: toViz(tree), inserting: v });
        if (!tree) {
          tree = { val: v, left: null, right: null };
          tracer.log(9, `Create root node with value ${v}`, { root: v }, { type: 'tree', root: toViz(tree), current: v, inserting: v });
        } else {
          ins(tree, v, []);
          tracer.log(9, `Inserted ${v} into tree`, {}, { type: 'tree', root: toViz(tree), inserting: v });
        }
      });
      tracer.log(21, '✓ BST construction complete!', {}, { type: 'tree', root: toViz(tree), visited: values });
    }
  },

  {
    id: 'inorder-traversal',
    name: 'Inorder Traversal',
    category: 'Trees',
    complexity: { time: 'O(n)', space: 'O(h)' },
    code: `function inorder(node, result = []) {
  if (node === null) return result;
  inorder(node.left, result);
  result.push(node.val);
  inorder(node.right, result);
  return result;
}

// Tree:       15
//           /    \\
//         10      20
//        / \\    / \\
//       8  12  18  25

let result = inorder(root);`,
    run(tracer) {
      const tree = { val: 15, left: { val: 10, left: { val: 8, left: null, right: null }, right: { val: 12, left: null, right: null } }, right: { val: 20, left: { val: 18, left: null, right: null }, right: { val: 25, left: null, right: null } } };
      const result = [];
      const visited = [];
      function toViz(n) {
        if (!n) return null;
        return { val: n.val, left: toViz(n.left), right: toViz(n.right) };
      }
      function inorder(node) {
        if (!node) return;
        tracer.log(2, `Visit left of ${node.val}`, { current: node.val, result: [...result] }, { type: 'tree', root: toViz(tree), visited: [...visited], current: node.val });
        inorder(node.left);
        result.push(node.val);
        visited.push(node.val);
        tracer.log(3, `Process node ${node.val} → result = [${result}]`, { current: node.val, result: [...result] }, { type: 'tree', root: toViz(tree), visited: [...visited], current: node.val });
        inorder(node.right);
      }
      tracer.log(1, 'Start inorder traversal (Left → Root → Right)', { result: [] }, { type: 'tree', root: toViz(tree), visited: [] });
      inorder(tree);
      tracer.log(5, `✓ Inorder traversal complete: [${result}]`, { result: [...result] }, { type: 'tree', root: toViz(tree), visited: [...visited] });
    }
  },

  // ===== GRAPHS =====
  {
    id: 'bfs',
    name: 'BFS (Breadth-First Search)',
    category: 'Graphs',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    code: `function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  const order = [];
  visited.add(start);

  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}

const graph = {
  0: [1, 2],
  1: [0, 3, 4],
  2: [0, 4],
  3: [1, 5],
  4: [1, 2, 5],
  5: [3, 4]
};
bfs(graph, 0);`,
    run(tracer) {
      const graph = { 0: [1, 2], 1: [0, 3, 4], 2: [0, 4], 3: [1, 5], 4: [1, 2, 5], 5: [3, 4] };
      const edges = [[0,1],[0,2],[1,3],[1,4],[2,4],[3,5],[4,5]];
      const nodes = [0, 1, 2, 3, 4, 5];
      const visited = new Set();
      const queue = [0];
      const order = [];
      visited.add(0);
      tracer.log(1, 'Start BFS from node 0', { queue: [...queue], visited: [...visited], order: [] }, { type: 'graph', nodes, edges, visited: [...visited], current: 0, queue: [...queue] });
      while (queue.length > 0) {
        const node = queue.shift();
        order.push(node);
        tracer.log(8, `Dequeue node ${node}, process it`, { node, queue: [...queue], order: [...order] }, { type: 'graph', nodes, edges, visited: [...visited], current: node, queue: [...queue] });
        for (const nb of graph[node]) {
          if (!visited.has(nb)) {
            visited.add(nb);
            queue.push(nb);
            tracer.log(11, `Discover neighbor ${nb}, add to queue`, { neighbor: nb, queue: [...queue] }, { type: 'graph', nodes, edges, visited: [...visited], current: node, queue: [...queue], activeEdge: [node, nb] });
          }
        }
      }
      tracer.log(15, `✓ BFS complete! Order: [${order}]`, { order: [...order] }, { type: 'graph', nodes, edges, visited: [...visited] });
    }
  },

  {
    id: 'dfs',
    name: 'DFS (Depth-First Search)',
    category: 'Graphs',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    code: `function dfs(graph, start) {
  const visited = new Set();
  const order = [];

  function explore(node) {
    visited.add(node);
    order.push(node);
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        explore(neighbor);
      }
    }
  }

  explore(start);
  return order;
}

const graph = {
  0: [1, 2],
  1: [0, 3, 4],
  2: [0, 4],
  3: [1, 5],
  4: [1, 2, 5],
  5: [3, 4]
};
dfs(graph, 0);`,
    run(tracer) {
      const graph = { 0: [1, 2], 1: [0, 3, 4], 2: [0, 4], 3: [1, 5], 4: [1, 2, 5], 5: [3, 4] };
      const edges = [[0,1],[0,2],[1,3],[1,4],[2,4],[3,5],[4,5]];
      const nodes = [0, 1, 2, 3, 4, 5];
      const visited = new Set();
      const order = [];
      const stack = [];
      tracer.log(1, 'Start DFS from node 0', { order: [] }, { type: 'graph', nodes, edges, visited: [], current: 0 });
      function explore(node) {
        visited.add(node);
        order.push(node);
        stack.push(node);
        tracer.log(6, `Visit node ${node}`, { node, order: [...order], stack: [...stack] }, { type: 'graph', nodes, edges, visited: [...visited], current: node });
        for (const nb of graph[node]) {
          if (!visited.has(nb)) {
            tracer.log(8, `Explore neighbor ${nb} from ${node}`, { from: node, to: nb }, { type: 'graph', nodes, edges, visited: [...visited], current: node, activeEdge: [node, nb] });
            explore(nb);
          }
        }
        stack.pop();
        tracer.log(6, `Backtrack from node ${node}`, { node, stack: [...stack] }, { type: 'graph', nodes, edges, visited: [...visited], current: stack[stack.length - 1] ?? node });
      }
      explore(0);
      tracer.log(15, `✓ DFS complete! Order: [${order}]`, { order: [...order] }, { type: 'graph', nodes, edges, visited: [...visited] });
    }
  },

  // ===== LINKED LISTS =====
  {
    id: 'linked-list-ops',
    name: 'Linked List Operations',
    category: 'Linked Lists',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: `class ListNode {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

function buildList(arr) {
  let head = new ListNode(arr[0]);
  let curr = head;
  for (let i = 1; i < arr.length; i++) {
    curr.next = new ListNode(arr[i]);
    curr = curr.next;
  }
  return head;
}

function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    let next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

let list = buildList([1, 2, 3, 4, 5]);
list = reverseList(list);`,
    run(tracer) {
      function toArr(nodes) { return nodes.map(n => n.val); }
      let nodes = [1, 2, 3, 4, 5].map(v => ({ val: v }));
      nodes.forEach((n, i) => n.next = i < nodes.length - 1 ? nodes[i + 1] : null);
      tracer.log(8, 'Build linked list: 1 → 2 → 3 → 4 → 5', { list: toArr(nodes) }, { type: 'linkedlist', nodes: toArr(nodes), current: -1 });
      // Reverse
      tracer.log(18, 'Start reversing the linked list', {}, { type: 'linkedlist', nodes: toArr(nodes), current: 0 });
      let prevIdx = -1, currIdx = 0;
      const vals = [1, 2, 3, 4, 5];
      const reversed = [];
      for (let i = 0; i < vals.length; i++) {
        tracer.log(21, `curr = ${vals[i]}, reverse pointer`, { prev: i > 0 ? vals[i - 1] : null, curr: vals[i] }, { type: 'linkedlist', nodes: vals, current: i, highlighted: reversed.length > 0 ? [...reversed] : [] });
        reversed.unshift(i);
        tracer.log(22, `${vals[i]}.next now points backward`, { curr: vals[i] }, { type: 'linkedlist', nodes: vals, current: i, highlighted: [...reversed] });
      }
      const revVals = [...vals].reverse();
      tracer.log(26, '✓ Linked list reversed: 5 → 4 → 3 → 2 → 1', { reversed: revVals }, { type: 'linkedlist', nodes: revVals, current: 0 });
    }
  },

  // ===== STACKS & QUEUES =====
  {
    id: 'stack-ops',
    name: 'Stack Operations',
    category: 'Stacks & Queues',
    complexity: { time: 'O(1)', space: 'O(n)' },
    code: `class Stack {
  constructor() {
    this.items = [];
  }
  push(val) { this.items.push(val); }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
  isEmpty() { return this.items.length === 0; }
}

const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
stack.push(40);
stack.peek();  // 40
stack.pop();   // 40
stack.pop();   // 30
stack.push(50);`,
    run(tracer) {
      const items = [];
      function op(name, desc, extra = {}) {
        tracer.log(0, desc, { stack: [...items], top: items[items.length - 1] ?? null }, { type: 'stack', items: [...items], ...extra });
      }
      op('init', 'Initialize empty stack');
      items.push(10); op('push', 'Push 10 onto stack', { adding: 10 });
      items.push(20); op('push', 'Push 20 onto stack', { adding: 20 });
      items.push(30); op('push', 'Push 30 onto stack', { adding: 30 });
      items.push(40); op('push', 'Push 40 onto stack', { adding: 40 });
      op('peek', `Peek → top element is ${items[items.length - 1]}`);
      const p1 = items.pop(); op('pop', `Pop → removed ${p1}`, { removing: p1 });
      const p2 = items.pop(); op('pop', `Pop → removed ${p2}`, { removing: p2 });
      items.push(50); op('push', 'Push 50 onto stack', { adding: 50 });
      op('done', `✓ Final stack: [${items}], top = ${items[items.length - 1]}`);
    }
  },

  {
    id: 'queue-ops',
    name: 'Queue Operations',
    category: 'Stacks & Queues',
    complexity: { time: 'O(1)', space: 'O(n)' },
    code: `class Queue {
  constructor() {
    this.items = [];
  }
  enqueue(val) { this.items.push(val); }
  dequeue() { return this.items.shift(); }
  front() { return this.items[0]; }
  isEmpty() { return this.items.length === 0; }
}

const queue = new Queue();
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.front();     // 10
queue.dequeue();   // 10
queue.dequeue();   // 20
queue.enqueue(40);
queue.enqueue(50);`,
    run(tracer) {
      const items = [];
      function op(desc, extra = {}) {
        tracer.log(0, desc, { queue: [...items], front: items[0] ?? null }, { type: 'queue', items: [...items], ...extra });
      }
      op('Initialize empty queue');
      items.push(10); op('Enqueue 10', { adding: 10 });
      items.push(20); op('Enqueue 20', { adding: 20 });
      items.push(30); op('Enqueue 30', { adding: 30 });
      op(`Front → ${items[0]}`);
      const d1 = items.shift(); op(`Dequeue → removed ${d1}`, { removing: d1 });
      const d2 = items.shift(); op(`Dequeue → removed ${d2}`, { removing: d2 });
      items.push(40); op('Enqueue 40', { adding: 40 });
      items.push(50); op('Enqueue 50', { adding: 50 });
      op(`✓ Final queue: [${items}], front = ${items[0]}`);
    }
  },

  // ===== MERGE SORT =====
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'Sorting',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i), right.slice(j));
}

mergeSort([38, 27, 43, 3, 9, 82, 10]);`,
    run(tracer) {
      const original = [38, 27, 43, 3, 9, 82, 10];
      tracer.log(1, 'Start Merge Sort', { arr: [...original] }, { type: 'array', data: [...original] });
      function ms(arr, depth) {
        if (arr.length <= 1) return arr;
        const mid = Math.floor(arr.length / 2);
        const leftArr = arr.slice(0, mid);
        const rightArr = arr.slice(mid);
        tracer.log(3, `Split: [${arr}] → [${leftArr}] | [${rightArr}]`, { left: leftArr, right: rightArr, depth }, { type: 'array', data: arr, active: Array.from({length: mid}, (_, i) => i) });
        const sortedLeft = ms(leftArr, depth + 1);
        const sortedRight = ms(rightArr, depth + 1);
        const merged = [];
        let i = 0, j = 0;
        while (i < sortedLeft.length && j < sortedRight.length) {
          if (sortedLeft[i] <= sortedRight[j]) { merged.push(sortedLeft[i++]); }
          else { merged.push(sortedRight[j++]); }
        }
        const result = merged.concat(sortedLeft.slice(i), sortedRight.slice(j));
        tracer.log(9, `Merge: [${sortedLeft}] + [${sortedRight}] → [${result}]`, { merged: result, depth }, { type: 'array', data: result, sorted: Array.from({length: result.length}, (_, k) => k) });
        return result;
      }
      const sorted = ms(original, 0);
      tracer.log(17, `✓ Merge Sort complete: [${sorted}]`, { result: sorted }, { type: 'array', data: sorted, sorted: Array.from({length: sorted.length}, (_, k) => k) });
    }
  }
];

export function getTemplatesByCategory() {
  const cats = {};
  templates.forEach(t => {
    if (!cats[t.category]) cats[t.category] = [];
    cats[t.category].push(t);
  });
  return cats;
}

export function getTemplateById(id) {
  return templates.find(t => t.id === id);
}
