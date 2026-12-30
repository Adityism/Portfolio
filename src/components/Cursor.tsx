import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

const FOLLOW_SPEED = 28;

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let started = false;
    let locked = false;
    let frame = 0;
    let last = 0;

    // Runs only while the cursor is catching up, then stops.
    const loop = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      const ease = 1 - Math.exp(-FOLLOW_SPEED * delta);
      position.x += (target.x - position.x) * ease;
      position.y += (target.y - position.y) * ease;
      const done =
        Math.abs(target.x - position.x) < 0.1 &&
        Math.abs(target.y - position.y) < 0.1;
      if (done) Object.assign(position, target);
      cursor.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      frame = done ? 0 : requestAnimationFrame(loop);
    };
    const moveTo = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      if (!started) {
        started = true;
        Object.assign(position, target);
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!locked) moveTo(e.clientX, e.clientY);
    };
    const onOver = (e: PointerEvent) => {
      const element = (e.target as Element).closest?.<HTMLElement>(
        "[data-cursor]"
      );
      const mode = element?.dataset.cursor;
      locked = mode === "icons";
      cursor.classList.toggle("cursor-icons", locked);
      cursor.classList.toggle("cursor-disable", mode === "disable");
      if (locked && element) {
        const rect = element.getBoundingClientRect();
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        moveTo(rect.left, rect.top);
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
