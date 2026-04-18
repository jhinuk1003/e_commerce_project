/**
 * Creates a debounced version of a function that delays
 * invoking the function until after `delay` ms have elapsed
 * since the last time the debounced function was invoked.
 */
export function debounce(fn, delay = 300) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
