import { useState } from "react";
import "./SkillsPage.css";

function SkillsPage() {
  const skillCategories = [
    {
      id: "backend",
      title: "Backend Development",
      icon: "⚙",
      description:
        "Building scalable backend applications and RESTful services.",
      skills: [
        "Java",
        "Spring Boot",
        "Microservices",
        "REST APIs",
        "Spring Security",
        "Hibernate",
        "JPA",
        "JWT",
      ],
    },
    {
      id: "database",
      title: "Messaging & Databases",
      icon: "◈",
      description: "Working with data storage and asynchronous communication.",
      skills: [
        "Apache Kafka",
        "MySQL",
        "Redis",
        "MongoDB",
        "SQL Optimization",
        "Event-Driven Architecture",
      ],
    },
    {
      id: "engineering",
      title: "Engineering Practices",
      icon: "⌘",
      description: "Writing maintainable code and building reliable services.",
      skills: [
        "Docker",
        "Jenkins",
        "JUnit",
        "Mockito",
        "Resilience4j",
        "Prometheus",
        "Grafana",
        "Git",
        "Maven",
        "Gradle",
      ],
    },
    {
      id: "ai",
      title: "AI & LLM Engineering",
      icon: "✦",
      description: "Developing LLM-powered applications and agentic workflows.",
      skills: [
        "Python",
        "LLM APIs",
        "Prompt Engineering",
        "RAG",
        "Embeddings",
        "Vector Databases",
        "LangGraph",
        "Tool Calling",
        "MCP",
        "Pydantic",
      ],
    },
    {
      id: "fundamentals",
      title: "CS Fundamentals & Design",
      icon: "◎",
      description: "Applying problem-solving and software design principles.",
      skills: [
        "Data Structures & Algorithms",
        "Low-Level Design",
        "High-Level Design",
        "Design Patterns",
        "SOLID Principles",
        "Concurrency",
        "Multithreading",
        "Distributed Systems",
      ],
    },
  ];

  const [activeCategory, setActiveCategory] = useState("all");

  const visibleCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((category) => category.id === activeCategory);

  return (
    <div className="skills-page">
      {/* Heading */}
      <div className="skills-heading">
        <span className="skills-eyebrow">MY TECHNICAL TOOLKIT</span>

        <h1>
          Skills & <span>Expertise.</span>
        </h1>

        <p>
          Technologies, tools, and engineering concepts I've worked with and
          explored throughout my software engineering journey.
        </p>
      </div>

      {/* Skill Summary */}
      <div className="skills-summary">
        <div className="skills-summary-item">
          <span className="summary-number">05</span>
          <span className="summary-label">Skill Categories</span>
        </div>

        <div className="skills-summary-divider"></div>

        <div className="skills-summary-item">
          <span className="summary-number">Java</span>
          <span className="summary-label">Backend Focus</span>
        </div>

        <div className="skills-summary-divider"></div>

        <div className="skills-summary-item">
          <span className="summary-number">AI</span>
          <span className="summary-label">Engineering Focus</span>
        </div>
      </div>

      {/* Category Filters */}
      <div className="skills-filters">
        <button
          className={activeCategory === "all" ? "active" : ""}
          onClick={() => setActiveCategory("all")}
        >
          All Skills
        </button>

        {skillCategories.map((category) => (
          <button
            key={category.id}
            className={activeCategory === category.id ? "active" : ""}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Skill Categories */}
      <div className="skills-grid">
        {visibleCategories.map((category) => (
          <div className="skill-category-card" key={category.id}>
            <div className="skill-card-header">
              <div className="skill-category-icon">{category.icon}</div>

              <div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            </div>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>

            <div className="skill-card-footer">
              <span>{category.skills.length} technologies / concepts</span>
              <span className="skill-card-arrow">↗</span>
            </div>
          </div>
        ))}
      </div>

      {/* Closing Section */}
      <div className="skills-footer">
        <div className="skills-footer-icon">✦</div>

        <h2>Always Learning. Always Building.</h2>

        <p>
          Continuously exploring new technologies and strengthening my
          engineering fundamentals to build better software.
        </p>
      </div>
    </div>
  );
}

export default SkillsPage;
