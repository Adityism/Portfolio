import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { MouseEvent } from "react";
import HoverLinks from "./HoverLinks";
import { RESUME_URL } from "../data/links";

// Nudges the icon towards the pointer; CSS handles the easing.
const followPointer = (e: MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width / 2) * 0.4;
  const y = (e.clientY - rect.top - rect.height / 2) * 0.4;
  e.currentTarget.style.setProperty("--siX", `${x}px`);
  e.currentTarget.style.setProperty("--siY", `${y}px`);
};
const resetIcon = (e: MouseEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty("--siX", "0px");
  e.currentTarget.style.setProperty("--siY", "0px");
};

const SocialIcons = () => {
  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span onMouseMove={followPointer} onMouseLeave={resetIcon}>
          <a
            href="https://github.com/Adityism"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </span>
        <span onMouseMove={followPointer} onMouseLeave={resetIcon}>
          <a
            href="https://www.linkedin.com/in/adityism"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span onMouseMove={followPointer} onMouseLeave={resetIcon}>
          <a
            href="https://x.com/adityism_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
          >
            <FaXTwitter />
          </a>
        </span>
        <span onMouseMove={followPointer} onMouseLeave={resetIcon}>
          <a
            href="https://www.instagram.com/adityism_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
