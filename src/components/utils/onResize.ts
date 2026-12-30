// Runs the callback once resizing settles. On touch devices, height-only changes
// are ignored: they are just the browser's address bar sliding in and out.
export function onResize(callback: () => void, delay = 150) {
  let width = window.innerWidth;
  let timer: number | undefined;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  const handler = () => {
    if (isTouch && window.innerWidth === width) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      width = window.innerWidth;
      callback();
    }, delay);
  };
  window.addEventListener("resize", handler);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("resize", handler);
  };
}
