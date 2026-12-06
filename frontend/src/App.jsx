import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import ProfilePage from "./components/ProfilePage";
import "./App.css";
import ProjectsPage from "./components/ProjectsPage";
import ExperiencePage from "./components/ExperiencePage";
import ContactPage from "./components/ContactPage";
import SkillsPage from "./components/SkillsPage";

function App() {
  const [activeSection, setActiveSection] = useState("assistant");

  const navigation = [
    { id: "assistant", label: "AI Assistant", icon: "✦" },
    { id: "about", label: "My Profile", icon: "▣" },
    { id: "experience", label: "Experience", icon: "▤" },
    { id: "skills", label: "Skills", icon: "⌘" },
    { id: "projects", label: "Projects", icon: "▱" },
    { id: "contact", label: "Contact", icon: "✉" },
  ];

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <div className="logo-icon">✦</div>
          <div>
            <h2 className="logo">
              <span>Ask</span>Praveen
            </h2>
            <p className="logo-subtitle">AI Resume Assistant</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-item ${
                activeSection === item.id ? "active" : ""
              }`}
              onClick={(event) => {
                event.preventDefault();
                setActiveSection(item.id);
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Candidate Profile */}
        <div className="sidebar-profile">
          <div className="profile-avatar">
            <img src="/images/avatar.png" alt="Praveenkumar's profile avatar" />
            <span className="avatar-status-dot"></span>
          </div>

          <h3>Praveenkumar Sulikeri</h3>
          <p>Software Engineer</p>

          <div className="profile-stats">
            <div>
              <strong>2.8+</strong>
              <span>Years Exp.</span>
            </div>

            <div>
              <strong>450+</strong>
              <span>LeetCode</span>
            </div>
          </div>
        </div>

        <div className="sidebar-footer">
          💡 Driven by curiosity, powered by code 💻
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <header className="topbar">
          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/praveenkumards"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.97V9h2.96v9.5ZM6.45 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.08 10.8h-2.96v-4.62c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.7H9.28V9h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.57 1.97 3.57 4.53v5.21Z"
                />
              </svg>
            </a>

            <a
              href="https://leetcode.com/u/Iceburg_123"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              title="LeetCode"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M15.5 3.5 8 12l7.5 8.5M8.5 12H21"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="m15 3 2 2M7 19l2 2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </a>

            <a
              href="https://github.com/Praveenhash"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.25-5.1 5.53.4.35.76 1.03.76 2.08v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                />
              </svg>
            </a>
          </div>
        </header>

        {/* Dynamic Page Content */}

        {activeSection === "about" ? (
          <ProfilePage />
        ) : activeSection === "projects" ? (
          <ProjectsPage />
        ) : activeSection === "experience" ? (
          <ExperiencePage />
        ) : activeSection === "skills" ? (
          <SkillsPage />
        ) : activeSection === "contact" ? (
          <ContactPage />
        ) : activeSection === "assistant" ? (
          <>
            <section className="welcome-section">
              <div className="welcome-icon">✦</div>

              <h1>
                Hi, I'm <span>AskPraveen AI</span> 👋
              </h1>

              <h2>Your intelligent resume assistant.</h2>

              <p>
                Ask me anything about my <strong>experience, skills</strong>,{" "}
                <span className="highlight-primary">
                  projects or career journey!
                </span>
              </p>
            </section>

            <section className="chat-section">
              <ChatWindow />
            </section>
          </>
        ) : (
          <section className="coming-soon">
            <h1>Coming Soon</h1>
            <p>We're working on bringing this section to life.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
