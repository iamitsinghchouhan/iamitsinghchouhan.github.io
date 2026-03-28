let rawProgress = 0;
let smoothProgress = 0;
const listeners: Array<(p: number) => void> = [];

export function setScrollProgress(p: number) {
  rawProgress = p;
  listeners.forEach((fn) => fn(p));
}

export function getScrollProgress() {
  return smoothProgress;
}

export function getRawScrollProgress() {
  return rawProgress;
}

export function tickSmoothedScroll(delta: number) {
  const dampFactor = 1 - Math.exp(-3.5 * delta);
  smoothProgress += (rawProgress - smoothProgress) * dampFactor;
  if (Math.abs(smoothProgress - rawProgress) < 0.00001) {
    smoothProgress = rawProgress;
  }
}

const pointerState = { x: 0, y: 0 };

export function setPointerState(x: number, y: number) {
  pointerState.x = x;
  pointerState.y = y;
}

export function getPointerState() {
  return pointerState;
}
