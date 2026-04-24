/**
 * Monaco Editor wrapper — sets up the code editor with JS highlighting and line decoration.
 */
import * as monaco from 'monaco-editor';
import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';

// Set up workers for Vite
self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'typescript' || label === 'javascript') return new tsWorker();
    return new editorWorker();
  }
};

// Custom dark theme
monaco.editor.defineTheme('dsa-dark', {
  base: 'vs-dark',
  inherit: true,
  rules: [
    { token: 'comment', foreground: '6b7280', fontStyle: 'italic' },
    { token: 'keyword', foreground: 'c084fc' },
    { token: 'string', foreground: '34d399' },
    { token: 'number', foreground: 'fbbf24' },
    { token: 'type', foreground: '60a5fa' },
    { token: 'identifier', foreground: 'e2e8f0' },
    { token: 'delimiter', foreground: '94a3b8' },
  ],
  colors: {
    'editor.background': '#0c1029',
    'editor.foreground': '#e2e8f0',
    'editor.lineHighlightBackground': '#1e293b40',
    'editor.selectionBackground': '#6366f133',
    'editorCursor.foreground': '#6366f1',
    'editorLineNumber.foreground': '#475569',
    'editorLineNumber.activeForeground': '#818cf8',
    'editor.inactiveSelectionBackground': '#6366f11a',
    'editorGutter.background': '#0a0e22',
  }
});

export class CodeEditor {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.decorations = [];
    this.editor = monaco.editor.create(this.container, {
      value: '// Select an algorithm template to begin\n',
      language: 'javascript',
      theme: 'dsa-dark',
      fontSize: 13.5,
      fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
      fontLigatures: true,
      minimap: { enabled: false },
      lineNumbers: 'on',
      scrollBeyondLastLine: false,
      renderLineHighlight: 'gutter',
      smoothScrolling: true,
      cursorBlinking: 'smooth',
      cursorSmoothCaretAnimation: 'on',
      padding: { top: 12 },
      readOnly: false,
      wordWrap: 'on',
      automaticLayout: true,
      overviewRulerBorder: false,
      scrollbar: {
        verticalScrollbarSize: 6,
        horizontalScrollbarSize: 6,
      },
    });
  }

  setValue(code) {
    this.editor.setValue(code);
  }

  getValue() {
    return this.editor.getValue();
  }

  highlightLine(lineNumber) {
    // Clear old decorations
    this.decorations = this.editor.deltaDecorations(this.decorations, []);

    if (lineNumber <= 0) return;

    this.decorations = this.editor.deltaDecorations([], [
      {
        range: new monaco.Range(lineNumber, 1, lineNumber, 1),
        options: {
          isWholeLine: true,
          className: 'editor-active-line',
          glyphMarginClassName: 'editor-active-glyph',
        },
      },
    ]);

    // Scroll to line
    this.editor.revealLineInCenter(lineNumber);
  }

  clearHighlight() {
    this.decorations = this.editor.deltaDecorations(this.decorations, []);
  }

  dispose() {
    this.editor.dispose();
  }
}
