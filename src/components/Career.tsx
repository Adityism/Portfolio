import "./styles/Career.css";

const jobs = [
  {
    company: "GreyB",
    role: "Associate, Solutions",
    dates: "Jan'26 – Present",
    summary:
      "Partner with enterprise and Fortune 500 clients to turn complex business requirements into AI-driven technical solutions, and build Java-based workflows that automate their tasks.",
  },
  {
    company: "Projectory Labs",
    role: "Founder",
    dates: "Jan'25 – Present",
    summary:
      "Founded a digital agency that builds websites, custom software, AI agents, and business automation for clients.",
  },
  {
    company: "OrazoX",
    role: "Machine Learning Intern",
    dates: "Sep'25 – Jan'26",
    summary:
      "Built AI-powered fraud detection and recommendation workflows on high-dimensional transaction data, and delivered REST APIs and GCP pipelines with Vertex AI and BigQuery to bring model outputs into production.",
  },
  {
    company: "IBM",
    role: "SDE Intern (Machine Learning)",
    dates: "Jun'25 – Aug'25",
    summary:
      "Engineered a production-ready document intelligence pipeline: a 2M+ record dataset and a Sentence-BERT model achieving >95% F1 across 27 categories.",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {jobs.map((job) => (
            <div className="career-info-box" key={job.company}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{job.company}</h4>
                  <h5>{job.role}</h5>
                </div>
                <div className="career-date-inline">{job.dates}</div>
              </div>
              <p>{job.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
