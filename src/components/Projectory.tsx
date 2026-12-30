import { MdArrowOutward } from "react-icons/md";
import { useLoading } from "../context/LoadingProvider";
import "./styles/Projectory.css";

const services = [
  "AI agents",
  "Business automation",
  "Custom software",
  "SaaS & MVPs",
  "Websites & e-commerce",
  "SEO",
];

const Projectory = () => {
  const { isLoading } = useLoading();
  return (
    <div className="projectory-section section-container" id="projectory">
      <div className="projectory-container">
        <div className="projectory-info">
          <h2>
            My startup, <span>Projectory Labs</span>
          </h2>
          <p>
            I founded Projectory Labs to give growing businesses one team for
            their website, software, and automation. We build the online store,
            the tools behind it, and the workflows that follow up on every
            enquiry.
          </p>
          <ul>
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
          <a
            className="projectory-link"
            href="https://www.projectorylabs.in"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="disable"
          >
            Visit projectorylabs.in <MdArrowOutward />
          </a>
        </div>
        <img
          src="/images/projectory.webp"
          alt="Projectory Labs homepage: Websites, software and automation"
          width={1200}
          height={750}
          loading={isLoading ? "lazy" : "eager"}
          decoding="async"
        />
      </div>
    </div>
  );
};

export default Projectory;
