/**
 * StepManager — manages navigation through execution frames.
 * Supports play, pause, step forward/back, speed control.
 */
export class StepManager extends EventTarget {
  constructor() {
    super();
    this.frames = [];
    this.currentStep = 0;
    this.isPlaying = false;
    this.speed = 1;
    this._timer = null;
  }

  load(frames) {
    this.stop();
    this.frames = frames;
    this.currentStep = 0;
    this._emit();
  }

  get total() { return this.frames.length; }

  getCurrent() {
    if (this.currentStep >= 0 && this.currentStep < this.frames.length) {
      return this.frames[this.currentStep];
    }
    return null;
  }

  next() {
    if (this.currentStep < this.frames.length - 1) {
      this.currentStep++;
      this._emit();
      return true;
    }
    return false;
  }

  prev() {
    if (this.currentStep > 0) {
      this.currentStep--;
      this._emit();
      return true;
    }
    return false;
  }

  first() {
    this.currentStep = 0;
    this._emit();
  }

  last() {
    if (this.frames.length > 0) {
      this.currentStep = this.frames.length - 1;
      this._emit();
    }
  }

  goTo(step) {
    if (this.frames.length === 0) return;
    this.currentStep = Math.max(0, Math.min(step, this.frames.length - 1));
    this._emit();
  }

  play() {
    if (this.isPlaying || this.frames.length === 0) return;
    this.isPlaying = true;
    this._emit();
    this._tick();
  }

  pause() {
    this.isPlaying = false;
    clearTimeout(this._timer);
    this._timer = null;
    this._emit();
  }

  stop() {
    this.pause();
    this.currentStep = 0;
  }

  togglePlay() {
    this.isPlaying ? this.pause() : this.play();
  }

  setSpeed(speed) {
    this.speed = speed;
    if (this.isPlaying) {
      clearTimeout(this._timer);
      this._tick();
    }
  }

  _tick() {
    if (!this.isPlaying) return;
    const advanced = this.next();
    if (!advanced) {
      this.pause();
      return;
    }
    this._timer = setTimeout(() => this._tick(), 800 / this.speed);
  }

  _emit() {
    this.dispatchEvent(new CustomEvent('step', {
      detail: {
        frame: this.getCurrent(),
        step: this.currentStep,
        total: this.frames.length,
        isPlaying: this.isPlaying
      }
    }));
  }
}
