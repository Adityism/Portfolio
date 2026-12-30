import {
  lazy,
  PropsWithChildren,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Education from "./Education";
import ErrorBoundary from "./ErrorBoundary";
import Landing from "./Landing";
import Navbar from "./Navbar";
import Projectory from "./Projectory";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import { setAllTimeline } from "./utils/GsapScroll";
import { onResize } from "./utils/onResize";
import setSplitText from "./utils/splitText";

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    // Lines can only be measured once the font is in.
    document.fonts
      .load('600 16px "Geist"')
      .catch(() => null)
      .then(setSplitText);
    return onResize(() => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    });
  }, []);

  useEffect(() => {
    setAllTimeline();
  }, []);

  // The physics scene is the largest download on the site, so fetch it only
  // when the visitor reaches the Work section just above it.
  const techStackRef = useRef<HTMLDivElement>(null);
  const [showTechStack, setShowTechStack] = useState(false);
  useEffect(() => {
    if (!isDesktopView) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setShowTechStack(true);
        observer.disconnect();
      }
    });
    const work = document.getElementById("work");
    if (work) observer.observe(work);
    if (techStackRef.current) observer.observe(techStackRef.current);
    return () => observer.disconnect();
  }, [isDesktopView]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Projectory />
            <Work />
            {isDesktopView && (
              <div className="techstack" ref={techStackRef}>
                <h2> My Techstack</h2>
                {showTechStack && (
                  <ErrorBoundary
                    fallback={
                      <p className="techstack-fallback">
                        Python · PyTorch · TensorFlow · Hugging Face ·
                        LangChain · FastAPI · MongoDB · PostgreSQL · Docker ·
                        BigQuery · C++ · Java
                      </p>
                    }
                  >
                    <Suspense>
                      <TechStack />
                    </Suspense>
                  </ErrorBoundary>
                )}
              </div>
            )}
            <Education />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
