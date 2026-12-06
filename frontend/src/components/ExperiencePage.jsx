import { useState } from "react";
import "./ExperiencePage.css";

function ExperiencePage() {
  const [expandedExperience, setExpandedExperience] = useState([1, 2]);

  const experiences = [
    {
      id: 1,
      type: "PROFESSIONAL EXPERIENCE",
      role: "Software Engineer (Java)",
      organization: "Deloitte Touche Tohmatsu LLP India",
      duration: "January 2022 - August 2024",
      period: "2 Years 8 Months",
      location: "India",
      icon: "▦",
      technologies: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Apache Kafka",
        "Redis",
        "MySQL",
        "Resilience4j",
        "Jenkins",
        "JUnit",
        "Mockito",
        "Prometheus",
        "Grafana",
      ],
      highlights: [
        {
          title: "Event-Driven Microservices",
          description:
            "Contributed to reducing inter-service blocking by approximately 45% at 40K-60K+ API requests/day, validated using JMeter. Migrated high-frequency synchronous calls to Apache Kafka pub/sub pipelines across 5+ Spring Boot microservices, retaining synchronous calls where immediate responses were required.",
        },
        {
          title: "Resilience & Service Availability",
          description:
            "Contributed to improving service availability from approximately 97% to 99.5% during peak traffic by implementing Resilience4j retries and circuit breakers for concurrent service-to-service calls, balancing retry attempts against additional load during failures.",
        },
        {
          title: "Database & Caching Optimization",
          description:
            "Contributed to Redis caching improvements and MySQL schema, indexing, and pagination query tuning, reducing average API latency by approximately 55%, from 320ms to 140ms.",
        },
        {
          title: "CI/CD & Automated Testing",
          description:
            "Contributed to Jenkins CI/CD pipelines automating build, test, and release processes across 5+ Java microservices. Implemented JUnit and Mockito unit and integration tests, helping increase automated test coverage to approximately 80% and reduce production defects by approximately 30%.",
        },
        {
          title: "Monitoring & Observability",
          description:
            "Contributed to instrumenting live services with Prometheus metrics and Grafana dashboards for latency, error rates, and service health, helping reduce mean time to detect production incidents by approximately 35%.",
        },
        {
          title: "Production Support & Troubleshooting",
          description:
            "Resolved production bugs and performance bottlenecks in Java/Spring Boot services by analyzing application logs and execution flows, optimizing SQL queries, collaborating with senior engineers, and incorporating code review feedback.",
        },
      ],
    },
    {
      id: 2,
      type: "CAREER DEVELOPMENT & UPSKILLING",
      role: "Software Engineering & AI Engineering",
      organization: "Bosscoder Academy & Self-Directed Projects",
      duration: "August 2024 - Present",
      period: "Continuous Learning & Development",
      location: "Independent Learning",
      icon: "✦",
      technologies: [
        "Java",
        "Spring Boot",
        "DSA",
        "LLD",
        "System Design",
        "Python",
        "LLMs",
        "RAG",
        "LangGraph",
        "MCP",
        "Vector Databases",
      ],
      highlights: [
        {
          title: "Career Transition & Upskilling",
          description:
            "Following my departure from Deloitte in August 2024 after organizational restructuring, I focused on structured technical upskilling, hands-on projects, and preparing to return to a full-time software engineering role.",
        },
        {
          title: "Bosscoder Academy - Software Engineering Program",
          description:
            "Completed the one-year Bosscoder Academy Software Engineering Program in 2025, strengthening foundations in advanced Data Structures and Algorithms, Low-Level Design, object-oriented design, and software engineering principles.",
        },
        {
          title: "Low-Level Design & Java Projects",
          description:
            "Practiced object-oriented design by implementing working LLD solutions and publishing them to Git, including Movie Ticket Booking, Payment Gateway, ATM Machine, and Vending Machine.",
        },
        {
          title: "Java & Spring Boot Projects",
          description:
            "Built multiple Java and Spring Boot applications, including two event-driven microservice systems, applying backend engineering concepts and distributed system design.",
        },
        {
          title: "Generative AI & LLM Application Development",
          description:
            "Built end-to-end AI applications using Python, Groq LLM APIs, prompt engineering, Pydantic structured outputs, and token optimization. Developed practical projects including an AI-powered Resume-JD Matcher and document-based Q&A systems using RAG, embeddings, vector databases, and semantic search.",
        },
        {
          title: "Agentic AI & Advanced RAG Systems",
          description:
            "Designed and implemented AI agent workflows using LangGraph, tool/function calling, state management, MCP, and multi-agent orchestration. Explored advanced RAG, retrieval evaluation, observability, guardrails, prompt-injection mitigation, and deployment practices for reliable LLM-powered applications.",
        },
      ],
    },
  ];

  function toggleExperience(id) {
    setExpandedExperience((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <div className="experience-page">
      {/* Page Heading */}
      <div className="experience-heading">
        <span className="section-eyebrow">MY PROFESSIONAL JOURNEY</span>
        <h1>
          Experience <span>& Growth.</span>
        </h1>
        <p>
          My journey through professional backend engineering, continuous
          learning, and exploring emerging technologies.
        </p>
      </div>

      {/* Career Summary */}
      <div className="experience-summary">
        <div className="experience-summary-card">
          <span className="experience-summary-icon">▦</span>
          <div>
            <h3>Professional Experience</h3>
            <p>Software Engineer (Java)</p>
          </div>
        </div>

        <div className="experience-summary-card">
          <span className="experience-summary-icon">✦</span>
          <div>
            <h3>Career Transition</h3>
            <p>Software & AI Engineering</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="experience-timeline">
        {experiences.map((experience, index) => {
          const isExpanded = expandedExperience.includes(experience.id);

          return (
            <article className="experience-item" key={experience.id}>
              {/* Timeline Marker */}
              <div className="timeline-marker">
                <div className="timeline-icon">{experience.icon}</div>
                {index !== experiences.length - 1 && (
                  <div className="timeline-line"></div>
                )}
              </div>

              {/* Experience Card */}
              <div className="experience-card">
                <div className="experience-card-header">
                  <div>
                    <span className="experience-type">{experience.type}</span>

                    <h2>{experience.role}</h2>
                    <h3>{experience.organization}</h3>
                  </div>

                  <span className="experience-period">{experience.period}</span>
                </div>

                <div className="experience-meta">
                  <span>◷ {experience.period}</span>
                  <span>⌖ {experience.location}</span>
                </div>

                <div className="experience-date">{experience.duration}</div>

                <button
                  className="experience-toggle"
                  onClick={() => toggleExperience(experience.id)}
                  aria-expanded={isExpanded}
                >
                  <span>
                    {isExpanded
                      ? "Hide responsibilities"
                      : "Explore responsibilities"}
                  </span>
                  <span>{isExpanded ? "↑" : "↓"}</span>
                </button>

                {isExpanded && (
                  <div className="experience-details">
                    <h4>Key Contributions & Learning</h4>

                    <div className="experience-highlights">
                      {experience.highlights.map((highlight) => (
                        <div
                          className="experience-highlight"
                          key={highlight.title}
                        >
                          <span className="highlight-dot"></span>
                          <div>
                            <h5>{highlight.title}</h5>
                            <p>{highlight.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="experience-tech">
                      <h4>Technologies & Areas of Focus</h4>

                      <div className="experience-tech-list">
                        {experience.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Closing Message */}
      <div className="experience-footer">
        <span>✦</span>
        <p>Growing through experience, learning through building.</p>
      </div>
    </div>
  );
}

export default ExperiencePage;
