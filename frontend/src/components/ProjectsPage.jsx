import { useState } from "react";
import "./ProjectsPage.css";

function ProjectsPage() {
  const [expandedProject, setExpandedProject] = useState(null);

  const projects = [
    {
      id: 1,
      number: "01",
      category: "Backend + AI / LLM APPLICATION",
      name: "Expense Tracker: GenAI and Event-Driven Microservices",
      subtitle: "An AI-Powered, Event-Driven Expense Management System",
      description:
        "An AI-powered expense tracker that uses Groq LLM to extract and categorize SMS transactions through event-driven microservices.",
      technologies: [
        "Java",
        "Python",
        "Spring Boot",
        "Groq LLM",
        "React",
        "MySQL",
        "RAG",
      ],
      features: [
        // "LLM-powered conversational question answering",
        // "Backend API integration using FastAPI",
        // "React-based interactive chat interface",
        // "Context-aware retrieval and response generation",
        "Project Overview: Developed a distributed, microservices-based expense tracking system that automates transaction ingestion, expense extraction, and categorization from SMS messages using AI-powered processing.",

        "Working Flow: Designed an event-driven workflow where SMS transactions are received through the API Gateway, authenticated using JWT and OAuth 2.0, and published to Apache Kafka. Dedicated consumer groups process transaction events asynchronously, invoke the Groq LLM API to extract transaction details and categorize expenses from raw SMS text, and route the structured data to the appropriate backend services. Implemented retry mechanisms for handling processing failures and containerized services using Docker.",

        "Impact & Tech Stack: Reduced synchronous dependencies between transaction ingestion and processing, enabling asynchronous and independently scalable workflows. Technologies: Java, Spring Boot, Microservices, Apache Kafka, Groq LLM API, JWT, OAuth 2.0, API Gateway, Docker, REST APIs.",
      ],
      github: "https://github.com/Praveenhash/Expense-Tracker-Application",
      demo: "",
      icon: "✦",
      color: "violet",
    },
    {
      id: 2,
      number: "02",
      category: "BACKEND / JAVA APPLICATION",
      name: "Retail Billing Software",
      subtitle: "A backend application for retail billing operations",
      description:
        "A retail billing application focused on implementing backend business logic, managing billing operations, and organizing application workflows.",
      technologies: ["Java", "Spring Boot", "MySQL", "REST APIs", "Docker"],
      features: [
        // "Backend business logic for billing workflows",
        // "REST API development",
        // "Database integration and data management",
        // "Containerized application setup",
        "Project Overview: Developed a microservices-based retail billing and transaction processing system designed for large-scale retail operations, covering authentication, order management, payment orchestration, and real-time inventory management.",

        "Working Flow: Designed an event-driven architecture where order, payment, and inventory services communicate asynchronously through Apache Kafka pub/sub events. Implemented concurrent inventory updates using multithreaded synchronization to prevent race conditions and stock overselling during simultaneous checkouts, while coordinating distributed state updates across services.",

        "Impact & Tech Stack: Improved reliability and consistency of retail transactions through concurrency control and asynchronous inter-service communication, supporting scalable and fault-tolerant order processing. Technologies: Java, Spring Boot, Microservices, Apache Kafka, Multithreading, Synchronization, OAuth 2.0, REST APIs, Distributed Systems.",
      ],
      github: "https://github.com/Praveenhash/Retail_Billing_Software",
      demo: "",
      icon: "▦",
      color: "blue",
    },
    // {
    //   id: 3,
    //   number: "03",
    //   category: "AI ENGINEERING / RAG",
    //   name: "RAG Knowledge Assistant",
    //   subtitle: "Exploring semantic search and contextual retrieval",
    //   description:
    //     "An AI engineering learning project exploring document retrieval, embedding generation, similarity search, and LLM-based response generation.",
    //   technologies: ["Python", "LLMs", "Embeddings", "NumPy", "RAG"],
    //   features: [
    //     "Text embedding generation",
    //     "Semantic similarity search",
    //     "Relevant context retrieval",
    //     "LLM-powered answer generation",
    //   ],
    //   github: "https://github.com/YOUR_USERNAME/rag-knowledge-assistant",
    //   demo: "",
    //   icon: "◇",
    //   color: "cyan",
    // },
  ];

  function toggleProject(id) {
    setExpandedProject((current) => (current === id ? null : id));
  }

  return (
    <div className="projects-page">
      {/* Page Heading */}
      <div className="projects-heading">
        <span className="section-eyebrow">MY WORK & EXPERIMENTS</span>
        <h1>
          Featured <span>Projects.</span>
        </h1>
        <p>
          A collection of applications and engineering projects I've worked on
          while exploring backend and AI engineering.
        </p>
      </div>

      {/* Project Summary */}
      <div className="projects-summary">
        <div>
          <span className="summary-number">{projects.length}</span>
          <span className="summary-label">Featured projects</span>
        </div>
        <div>
          <span className="summary-number">2</span>
          <span className="summary-label">Engineering domains</span>
        </div>
        <div>
          <span className="summary-number">∞</span>
          <span className="summary-label">Ideas to build</span>
        </div>
      </div>

      {/* Project Cards */}
      <div className="projects-grid">
        {projects.map((project) => {
          const isExpanded = expandedProject === project.id;

          return (
            <article
              className={`project-card ${project.color}`}
              key={project.id}
            >
              <div className="project-card-top">
                <span className="project-number">
                  PROJECT / {project.number}
                </span>
                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-icon">{project.icon}</div>

              <h2>{project.name}</h2>
              <h3>{project.subtitle}</h3>

              <p className="project-description">{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              {isExpanded && (
                <div className="project-expanded">
                  <h4>Key highlights</h4>

                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="project-actions">
                <button
                  className="project-details-button"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? "Show less" : "Explore project"}
                  <span>{isExpanded ? "↑" : "↗"}</span>
                </button>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub repository"
                  >
                    <span>⌘</span> GitHub
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Closing Section */}
      <div className="projects-footer">
        <span>✦</span>
        <p>Always learning. Always building. Always improving.</p>
      </div>
    </div>
  );
}

export default ProjectsPage;
