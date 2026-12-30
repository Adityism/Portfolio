import "./styles/WhatIDo.css";

const WhatIDo = () => {
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div className="what-content">
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>AI &amp; ML</h3>
              <p>
                Assistants that answer from real sources, agents that remember,
                and models that read documents and catch fraud.
              </p>
              <h5>Skills & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">LLM Fine-tuning</div>
                <div className="what-tags">RAG</div>
                <div className="what-tags">Agent Memory</div>
                <div className="what-tags">Knowledge Graphs</div>
                <div className="what-tags">NER</div>
                <div className="what-tags">Sentence-BERT</div>
                <div className="what-tags">Fraud Detection</div>
                <div className="what-tags">PyTorch</div>
                <div className="what-tags">TensorFlow</div>
                <div className="what-tags">Transformers</div>
                <div className="what-tags">Hugging Face</div>
                <div className="what-tags">LangChain</div>
                <div className="what-tags">scikit-learn</div>
              </div>
            </div>
          </div>
          <div className="what-content">
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>PRODUCTION</h3>
              <p>
                The APIs, data pipelines, and automated workflows that put those
                models to work inside a business.
              </p>
              <h5>Skills & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python</div>
                <div className="what-tags">SQL</div>
                <div className="what-tags">Java</div>
                <div className="what-tags">C++</div>
                <div className="what-tags">FastAPI</div>
                <div className="what-tags">Flask</div>
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">Vertex AI</div>
                <div className="what-tags">BigQuery</div>
                <div className="what-tags">PostgreSQL</div>
                <div className="what-tags">MongoDB</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">n8n</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
