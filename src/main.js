/**
 * DSA Analyzer — Main Application
 * Wires together editor, templates, execution engine, visualizer, and controls.
 */
import './styles/index.css';
import { Tracer } from './engine/tracer.js';
import { StepManager } from './engine/stepManager.js';
import { templates, getTemplatesByCategory } from './templates/index.js';
import { VisualizerManager } from './visualizers/visualizerManager.js';
import { CodeEditor } from './components/editor.js';

// --- Inject editor active line styles ---
const style = document.createElement('style');
style.textContent = `
  .editor-active-line {
    background: rgba(99, 102, 241, 0.13) !important;
    border-left: 3px solid #6366f1 !important;
  }
  .editor-active-glyph {
    background: #6366f1;
    border-radius: 50%;
    margin-left: 4px;
    width: 8px !important;
    height: 8px !important;
    margin-top: 6px;
  }
`;
document.head.appendChild(style);

// --- Initialize Components ---
const editor = new CodeEditor('monaco-editor');
const tracer = new Tracer();
const stepManager = new StepManager();
const vizContainer = document.getElementById('viz-canvas');
const vizManager = new VisualizerManager(vizContainer);

// DOM refs
const templateSelect = document.getElementById('template-select');
const btnRun = document.getElementById('btn-run');
const btnPlay = document.getElementById('btn-play');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnFirst = document.getElementById('btn-first');
const btnLast = document.getElementById('btn-last');
const progressSlider = document.getElementById('progress-slider');
const stepCounter = document.getElementById('step-counter');
const speedSelect = document.getElementById('speed-select');
const variablesContent = document.getElementById('variables-content');
const logContent = document.getElementById('log-content');
const vizTypeBadge = document.getElementById('viz-type-badge');
const logStepBadge = document.getElementById('log-step-badge');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');

// --- Populate Template Selector ---
function populateTemplates() {
  const cats = getTemplatesByCategory();
  templateSelect.innerHTML = '';
  for (const [cat, temps] of Object.entries(cats)) {
    const group = document.createElement('optgroup');
    group.label = cat;
    temps.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.name;
      group.appendChild(opt);
    });
    templateSelect.appendChild(group);
  }
}

populateTemplates();

// --- Load Template ---
let currentTemplate = null;

function loadTemplate(id) {
  const tmpl = templates.find(t => t.id === id);
  if (!tmpl) return;
  currentTemplate = tmpl;
  editor.setValue(tmpl.code);
  editor.clearHighlight();
  stepManager.stop();
  stepManager.frames = [];
  vizManager.clear();
  variablesContent.innerHTML = '<div class="empty-state">Run the algorithm to inspect variables</div>';
  logContent.innerHTML = '<div class="empty-state">Execution steps will appear here</div>';
  updateControls({ step: 0, total: 0, isPlaying: false });
  vizTypeBadge.textContent = '—';
  logStepBadge.textContent = '—';
}

// Load first template on startup
loadTemplate(templates[0].id);

templateSelect.addEventListener('change', () => {
  loadTemplate(templateSelect.value);
});

// --- Run Algorithm ---
function runAlgorithm() {
  if (!currentTemplate) return;
  tracer.reset();
  try {
    currentTemplate.run(tracer);
  } catch (e) {
    console.error('Execution error:', e);
    logContent.innerHTML = `<div class="log-entry" style="color:var(--rose)">Error: ${e.message}</div>`;
    return;
  }
  const frames = tracer.getFrames();
  if (frames.length === 0) {
    logContent.innerHTML = '<div class="empty-state">No execution steps generated</div>';
    return;
  }

  // Build execution log
  logContent.innerHTML = '';
  frames.forEach((f, i) => {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.id = `log-entry-${i}`;
    entry.innerHTML = `<span class="log-step">#${i + 1}</span><span class="log-desc">${f.description}</span>`;
    entry.addEventListener('click', () => stepManager.goTo(i));
    logContent.appendChild(entry);
  });

  stepManager.load(frames);

  // Show complexity info
  if (currentTemplate.complexity) {
    logStepBadge.textContent = `Time: ${currentTemplate.complexity.time} | Space: ${currentTemplate.complexity.space}`;
  }
}

btnRun.addEventListener('click', runAlgorithm);

// --- Step Change Handler ---
stepManager.addEventListener('step', (e) => {
  const { frame, step, total, isPlaying } = e.detail;
  updateControls({ step, total, isPlaying });

  if (!frame) return;

  // Highlight editor line
  if (frame.line > 0) {
    editor.highlightLine(frame.line);
  }

  // Update visualization
  if (frame.visualization) {
    vizManager.render(frame.visualization);
    vizTypeBadge.textContent = vizManager.getTypeName();
  }

  // Update variables
  renderVariables(frame.variables);

  // Highlight active log entry
  document.querySelectorAll('.log-entry.active').forEach(el => el.classList.remove('active'));
  const activeLog = document.getElementById(`log-entry-${step}`);
  if (activeLog) {
    activeLog.classList.add('active');
    activeLog.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
});

// --- Render Variables ---
function renderVariables(vars) {
  if (!vars || Object.keys(vars).length === 0) {
    variablesContent.innerHTML = '<div class="empty-state">No variables in scope</div>';
    return;
  }
  variablesContent.innerHTML = '';
  for (const [name, value] of Object.entries(vars)) {
    const row = document.createElement('div');
    row.className = 'var-row';

    const nameEl = document.createElement('span');
    nameEl.className = 'var-name';
    nameEl.textContent = name;

    const eqEl = document.createElement('span');
    eqEl.className = 'var-eq';
    eqEl.textContent = ' = ';

    const valEl = document.createElement('span');
    valEl.className = 'var-value';
    if (Array.isArray(value)) {
      valEl.classList.add('is-array');
      valEl.textContent = `[${value.join(', ')}]`;
    } else if (typeof value === 'object' && value !== null) {
      valEl.textContent = JSON.stringify(value);
    } else {
      valEl.textContent = String(value);
    }

    row.appendChild(nameEl);
    row.appendChild(eqEl);
    row.appendChild(valEl);
    variablesContent.appendChild(row);
  }
}

// --- Update Controls ---
function updateControls({ step, total, isPlaying }) {
  const hasFrames = total > 0;

  btnPlay.disabled = !hasFrames;
  btnPrev.disabled = !hasFrames || step === 0;
  btnNext.disabled = !hasFrames || step === total - 1;
  btnFirst.disabled = !hasFrames || step === 0;
  btnLast.disabled = !hasFrames || step === total - 1;

  progressSlider.max = Math.max(0, total - 1);
  progressSlider.value = step;
  progressSlider.disabled = !hasFrames;

  stepCounter.textContent = hasFrames ? `Step ${step + 1} / ${total}` : 'Step 0 / 0';

  // Play / Pause icon
  iconPlay.style.display = isPlaying ? 'none' : 'block';
  iconPause.style.display = isPlaying ? 'block' : 'none';

  // Update progress slider background
  if (total > 1) {
    const pct = (step / (total - 1)) * 100;
    progressSlider.style.background = `linear-gradient(to right, #6366f1 0%, #6366f1 ${pct}%, #1e293b ${pct}%, #1e293b 100%)`;
  }
}

// --- Control Event Listeners ---
btnPlay.addEventListener('click', () => stepManager.togglePlay());
btnPrev.addEventListener('click', () => { stepManager.pause(); stepManager.prev(); });
btnNext.addEventListener('click', () => { stepManager.pause(); stepManager.next(); });
btnFirst.addEventListener('click', () => { stepManager.pause(); stepManager.first(); });
btnLast.addEventListener('click', () => { stepManager.pause(); stepManager.last(); });

progressSlider.addEventListener('input', () => {
  stepManager.pause();
  stepManager.goTo(parseInt(progressSlider.value, 10));
});

speedSelect.addEventListener('change', () => {
  stepManager.setSpeed(parseFloat(speedSelect.value));
});

// --- Keyboard Shortcuts ---
document.addEventListener('keydown', (e) => {
  // Don't interfere with editor typing
  if (document.activeElement?.closest('#monaco-editor')) return;

  switch (e.key) {
    case ' ':
      e.preventDefault();
      stepManager.togglePlay();
      break;
    case 'ArrowRight':
      e.preventDefault();
      stepManager.pause();
      stepManager.next();
      break;
    case 'ArrowLeft':
      e.preventDefault();
      stepManager.pause();
      stepManager.prev();
      break;
    case 'Home':
      e.preventDefault();
      stepManager.pause();
      stepManager.first();
      break;
    case 'End':
      e.preventDefault();
      stepManager.pause();
      stepManager.last();
      break;
    case 'Enter':
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        runAlgorithm();
      }
      break;
  }
});

// --- Window resize handler ---
window.addEventListener('resize', () => {
  const frame = stepManager.getCurrent();
  if (frame?.visualization) {
    vizManager.render(frame.visualization);
  }
});

console.log('🧠 DSA Analyzer initialized');
