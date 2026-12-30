import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

const FONT_TIMEOUT = 1500;
const WELCOME_DELAY = 500;
const EXPAND_DURATION = 700;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const Loading = () => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Only wait for what the first screen needs: the intro animation and the
  // font. The 3D character streams in afterwards.
  useEffect(() => {
    let cancelled = false;
    const reveal = async () => {
      const [{ initialFX }] = await Promise.all([
        import("./utils/initialFX"),
        Promise.race([
          document.fonts.load('600 16px "Geist"').catch(() => null),
          wait(FONT_TIMEOUT),
        ]),
      ]);
      if (cancelled) return;
      setLoaded(true);
      await wait(WELCOME_DELAY);
      if (cancelled) return;
      setClicked(true);
      await wait(EXPAND_DURATION);
      if (cancelled) return;
      initialFX();
      setIsLoading(false);
    };
    reveal();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          Adityism
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span> An AI Engineer</span> <span>A Problem Solver</span>
            <span> An AI Engineer</span> <span>A Problem Solver</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;
