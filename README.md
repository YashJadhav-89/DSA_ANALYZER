# 🧠 DSA Analyzer — Visual Algorithm Debugger

A complete **DSA Code Debugger & Step-by-Step Pictorial Analyzer** web application that lets you write algorithm code, execute it step-by-step, and see **animated visual representations** of data structures as the algorithm runs.

---

## ✨ Features

### 🎨 Premium Dark UI
- Glassmorphism panels with backdrop blur
- Custom dark theme for Monaco Editor (VS Code's engine)
- Animated glow effects and smooth CSS transitions
- Inter + JetBrains Mono typography
- Fully responsive layout

### 📊 6 Data Structure Visualizers

| Visualizer | Algorithms |
|---|---|
| **Array** (bar chart) | Bubble Sort, Selection Sort, Insertion Sort, Quick Sort, Merge Sort, Binary Search, Linear Search |
| **Binary Tree** | BST Insert, Inorder Traversal |
| **Graph** (circular layout) | BFS, DFS |
| **Linked List** | Build & Reverse |
| **Stack** (vertical) | Push, Pop, Peek |
| **Queue** (horizontal) | Enqueue, Dequeue |

### 🧠 14 Algorithm Templates

Sorted by category:
- **Sorting (5):** Bubble Sort, Selection Sort, Insertion Sort, Quick Sort, Merge Sort
- **Searching (2):** Binary Search, Linear Search
- **Trees (2):** BST Insert, Inorder Traversal
- **Graphs (2):** BFS, DFS
- **Linked Lists (1):** Build & Reverse
- **Stacks & Queues (2):** Stack Operations, Queue Operations

### 🎮 Full Debugging Controls
- **Play/Pause** auto-playback with speed control (0.25× – 5×)
- **Step Forward/Back** for manual navigation
- **Skip to First/Last** step
- **Progress slider** with visual fill
- **Keyboard shortcuts**: Space (play), ←/→ (step), Home/End (first/last), Ctrl+Enter (run)

### 🔍 Real-time Panels
- **Code Editor** — Monaco Editor with line highlighting on current execution step
- **Variable Inspector** — Live variable values at each execution step
- **Visualization Panel** — Animated data structure rendering with state-based coloring
- **Execution Log** — Step-by-step descriptions with click-to-jump navigation

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- npm

### Installation

```bash
git clone <repo-url>
cd DSA_ANALYZER
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📖 How to Use

1. **Select an algorithm** from the dropdown in the header (e.g., Bubble Sort, BFS, BST Insert)
2. **View the code** in the Monaco Editor on the left panel
3. **Click "Run Analysis"** (or press `Ctrl+Enter`) to execute the algorithm
4. **Step through** using the playback controls at the bottom:
   - ▶ Play / ⏸ Pause for auto-playback
   - ⏪ ⏩ Step backward/forward
   - ⏮ ⏭ Jump to first/last step
   - Drag the **progress slider** to jump to any step
5. **Watch the visualization** update in real-time with color-coded states:
   - 🟣 **Comparing** — elements being compared
   - 🟡 **Swapping** — elements being swapped
   - 🟢 **Sorted** — elements in final position
   - 🔴 **Pivot** — pivot element (Quick Sort)
   - 🔵 **Active/Current** — currently processing
6. **Inspect variables** in the Variable Inspector panel
7. **Read the execution log** for step-by-step descriptions

---

## 🏗️ Architecture

```
DSA_ANALYZER/
├── index.html                           # Main HTML shell
├── vite.config.js                       # Vite configuration
├── package.json                         # Dependencies & scripts
└── src/
    ├── main.js                          # App entry point, wires everything together
    ├── styles/
    │   └── index.css                    # Complete design system (~500 lines)
    ├── engine/
    │   ├── tracer.js                    # Records execution frames with variable snapshots
    │   └── stepManager.js               # Step navigation, play/pause, speed control
    ├── templates/
    │   └── index.js                     # 14 algorithm templates with run() functions
    ├── visualizers/
    │   ├── arrayVisualizer.js           # Bar chart rendering with state highlighting
    │   ├── treeVisualizer.js            # Positioned nodes + SVG edges
    │   ├── linkedListVisualizer.js      # Horizontal chain with SVG arrows
    │   ├── graphVisualizer.js           # Circular layout with SVG edges
    │   ├── stackQueueVisualizer.js      # Vertical stack / horizontal queue
    │   └── visualizerManager.js         # Delegates to correct visualizer by type
    └── components/
        └── editor.js                    # Monaco Editor with custom dark theme
```

### How It Works

1. **Templates** provide both display code and a `run(tracer)` function
2. The `run()` function executes the algorithm, calling `tracer.log()` at each step to record:
   - Line number (for editor highlighting)
   - Description (for the execution log)
   - Variable values (for the inspector)
   - Visualization state (for the pictorial display)
3. **StepManager** manages navigation through the recorded frames
4. **VisualizerManager** delegates rendering to the appropriate visualizer based on data structure type

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` | Play / Pause |
| `→` | Next Step |
| `←` | Previous Step |
| `Home` | First Step |
| `End` | Last Step |
| `Ctrl+Enter` | Run Analysis |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Build Tool | [Vite](https://vitejs.dev/) |
| Code Editor | [Monaco Editor](https://microsoft.github.io/monaco-editor/) |
| Visualization | DOM + SVG with CSS transitions |
| Styling | Vanilla CSS with custom properties |
| Fonts | [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) |

---

## 📝 License

MIT
