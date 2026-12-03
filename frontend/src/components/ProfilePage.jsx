import { useState } from "react";
import "./ProfilePage.css";

function ProfilePage() {
  const [showMore, setShowMore] = useState(false);

  const highlights = [
    {
      number: "2.8+",
      label: "Years of experience",
      icon: "⌘",
    },
    {
      number: "400+",
      label: "LeetCode problems",
      icon: "◇",
    },
    {
      number: "AI",
      label: "Engineering",
      icon: "▦",
    },
  ];

  const technologies = [
    "Java",
    "Spring Boot",
    "Microservices",
    "Apache Kafka",
    "MySQL",
    "Redis",
    "Docker",
    "Python",
    "RAG",
    "DSA",
  ];

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <span className="section-eyebrow">GET TO KNOW ME</span>
        <h1>
          About <span>Me.</span>
        </h1>
        <p>
          A brief introduction to my professional journey, technical interests,
          and what I enjoy building.
        </p>
      </div>

      <section className="profile-hero">
        <div className="profile-hero-content">
          <span className="availability-label">
            <span className="availability-dot"></span>
            BACKEND ENGINEER
          </span>

          <h2>
            Hello, I'm <span>Praveenkumar</span>
          </h2>

          <h3>Building reliable systems, one service at a time.</h3>

          <p>
            I'm a Backend Software Engineer with nearly 3 years of professional
            experience, primarily focused on Java, Spring Boot, and
            Microservices, and REST API development.
          </p>

          <button
            className="profile-more-button"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Show less" : "Discover my journey"}
            <span>{showMore ? "↑" : "→"}</span>
          </button>
        </div>

        <div className="profile-hero-decoration">
          <div className="profile-orbit orbit-one"></div>
          <div className="profile-orbit orbit-two"></div>
          <div className="profile-monogram">PS</div>
          <span className="orbit-caption">JAVA · BACKEND · AI</span>
        </div>
      </section>

      <section className="profile-stats">
        {highlights.map((item) => (
          <div className="profile-stat-card" key={item.label}>
            <span className="stat-icon">{item.icon}</span>
            <h3>{item.number}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </section>

      {showMore && (
        <section className="profile-expanded">
          <h3>My professional journey</h3>
          <p>
            I'm a Backend Software Engineer with nearly 3 years of professional
            experience, primarily focused on building backend applications using
            Java, Spring Boot, and Microservices. I previously worked at
            Deloitte, contributing to a Direct-to-Consumer (D2C) e-commerce
            platform, where I worked on developing backend features, resolving
            issues, and supporting business-critical services.
          </p>
          <p>
            My core expertise includes designing and developing RESTful APIs,
            building microservices, asynchronous communication using Apache
            Kafka, and working with databases such as MySQL and Redis. I have a
            strong interest in backend performance, system reliability,
            scalability, and writing clean, maintainable code.
          </p>
          <p>
            Beyond day-to-day development, I have invested significant time in
            strengthening my software engineering fundamentals through an
            advanced engineering program, focusing on Data Structures and
            Algorithms, Low-Level Design (LLD), High-Level Design (HLD), design
            patterns, object-oriented principles, and distributed systems.
          </p>
          <p>
            I'm also exploring AI Engineering, learning how to build practical
            AI-powered applications using Python, LLMs, prompt engineering, and
            Retrieval-Augmented Generation (RAG).
          </p>
          <p>
            I enjoy solving challenging engineering problems, understanding the
            trade-offs behind technical decisions, and building software that is
            reliable, scalable, and useful.
          </p>
        </section>
      )}

      <section className="profile-details">
        <div className="profile-section-heading">
          <div>
            <span className="section-eyebrow">WHAT I WORK WITH</span>
            <h2>
              Technical <span>Focus</span>
            </h2>
          </div>
          <span className="heading-symbol">✦</span>
        </div>

        <div className="technology-grid">
          {technologies.map((technology) => (
            <div className="technology-chip" key={technology}>
              <span>✧</span>
              {technology}
            </div>
          ))}
        </div>
      </section>

      <section className="profile-interests">
        <div className="interest-card">
          <span className="interest-icon">⌘</span>
          <h3>Backend Engineering</h3>
          <p>
            Building scalable APIs, microservices, and reliable backend
            applications.
          </p>
        </div>

        <div className="interest-card">
          <span className="interest-icon">◇</span>
          <h3>System Design</h3>
          <p>
            Exploring design patterns, distributed systems, concurrency, and
            architectural decisions.
          </p>
        </div>

        <div className="interest-card">
          <span className="interest-icon">✦</span>
          <h3>AI Engineering</h3>
          <p>
            Experimenting with LLMs, RAG pipelines, and AI-powered applications.
          </p>
        </div>
      </section>
    </div>
  );
}

export default ProfilePage;
