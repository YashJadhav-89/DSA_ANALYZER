/**
 * Tracer — records step-by-step execution frames for visualization.
 * Templates call tracer.log() at each step to record state.
 */
export class Tracer {
  constructor() {
    this.frames = [];
  }

  /**
   * Record one execution frame.
   * @param {number} line - Line number in the displayed code (1-based)
   * @param {string} description - Human-readable description of this step
   * @param {Object} variables - Snapshot of all current variable values
   * @param {Object|null} visualization - Visualization state for this step
   *   { type: 'array'|'tree'|'linkedlist'|'graph'|'stack'|'queue',
   *     ...typeSpecificData }
   */
  log(line, description, variables, visualization = null) {
    this.frames.push({
      line,
      description,
      variables: this._clone(variables),
      visualization: visualization ? this._clone(visualization) : null
    });
  }

  getFrames() {
    return this.frames;
  }

  reset() {
    this.frames = [];
  }

  _clone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch {
      return { ...obj };
    }
  }
}
