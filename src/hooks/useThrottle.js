function throttle(fn, delay) { // Flag based approach
  let shouldWait = false;

  return function (...args) {
    if (shouldWait) return;
    fn(...args);
    shouldWait = true;

    setTimeout(() => {
      shouldWait = false;
    }, delay);
  }
}

function throttle2(fn, delay) { // Timestamp based approach
  let lastExecuted = 0;

  return function (...args) {
    const now = Date.now();
    if (now - lastExecuted >= delay) {
      fn(...args);
      lastExecuted = now;
    }
  }
}