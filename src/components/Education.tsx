import { MdArrowOutward } from "react-icons/md";
import "./styles/Education.css";

const education = [
  {
    school: "University of Petroleum and Energy Studies",
    degree: "B.Tech in Computer Science and Engineering",
    meta: "2022 – 2026 · CGPA 8.0/10",
    points: [
      "Social Media Head, CSI (2024–25): led a 10-member team for UPES’s largest tech chapter.",
      "Joint Coordinator, UPES Hackathon 2024: led 40+ members and secured Rs. 29+ lakh in sponsorships (+18% YoY).",
    ],
  },
  {
    school: "Indian Institute of Technology Madras",
    degree: "BS in Data Science and Programming",
    meta: "2023 – 2026 · CGPA 8.1/10",
    points: [
      "Completed the Foundation and Diploma levels in Data Science and Programming.",
    ],
  },
];

const certifications = [
  {
    name: "Diploma in Data Science",
    issuer: "IIT Madras",
    link: "https://ds.study.iitm.ac.in/document_verification/21e57ba7e1142d48513b2893f875fd9344f06ddace108d9873e995f6f04f0434",
  },
  {
    name: "Diploma in Programming",
    issuer: "IIT Madras",
    link: "https://ds.study.iitm.ac.in/document_verification/5e25c505ef186f5eab95a3ef1f61aa0b808193ad7114114a15b0ddef0450e549",
  },
  {
    name: "Foundation Level, Data Science and Programming",
    issuer: "IIT Madras",
    link: "https://ds.study.iitm.ac.in/document_verification/0aa2b8d507fd75702bdb1921ecba410853f1aab37f03351dc83b92e6c3080a1a",
  },
  {
    name: "Modern App Development",
    issuer: "IIT Madras · Grade S (100/100)",
    link: "https://drive.google.com/file/d/18MYPAbQH1iECkNyP5YPKKgFPlUofi8p8/view",
  },
  {
    name: "HackVega 2025 Finalist",
    issuer: "Top 1% in a nationwide tech hackathon",
    link: "https://drive.google.com/file/d/1LdoCMqk7xt-jUx69El1fBQ6dPuZ3a4_Q/view",
  },
  {
    name: "Campus Executive",
    issuer: "E-Cell, IIT Bombay",
    link: "https://drive.google.com/file/d/14Dc8a2k7q5mP4LiJZmCiAY4sCo6oA8O0/view",
  },
];

const Education = () => {
  return (
    <div className="education-section section-container" id="education">
      <div className="education-container">
        <h2>
          Education <span>&</span> certifications
        </h2>
        <div className="education-list">
          {education.map((item) => (
            <div className="education-item" key={item.school}>
              <h3>{item.school}</h3>
              <h4>{item.degree}</h4>
              <p className="education-meta">{item.meta}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="certification-list">
          {certifications.map((item) => (
            <a
              key={item.name}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
            >
              <span>
                <strong>{item.name}</strong>
                <small>{item.issuer}</small>
              </span>
              <MdArrowOutward />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;
