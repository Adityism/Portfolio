import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I’m Aditya Goyal, an AI Engineer who takes models from notebook to
          production. I’ve fine-tuned LLaMA for real-time question answering,
          given agents a memory that knows when a fact was true, and built
          fraud detection that automates business decisions. Today I design AI
          solutions for enterprise and Fortune 500 clients at GreyB, and I
          founded Projectory Labs.
        </p>
      </div>
    </div>
  );
};

export default About;

