import "./ContactPage.css";

function ContactPage() {
  const contactLinks = [
    {
      icon: "✉",
      title: "Email",
      description: "Reach out for opportunities or discussions.",
      value: "praveenkumarsulikeri@gmail.com",
      link: "mailto:praveenkumarsulikeri@gmail.com",
      label: "Send an Email",
    },
    {
      icon: "in",
      title: "LinkedIn",
      description: "Let's connect professionally.",
      value: "linkedin.com/in/praveenkumards",
      link: "https://www.linkedin.com/in/praveenkumards",
      label: "Visit LinkedIn",
    },
    {
      icon: "⌘",
      title: "GitHub",
      description: "Explore my projects and code.",
      value: "github.com/Praveenhash",
      link: "https://github.com/Praveenhash",
      label: "View GitHub",
    },
    {
      icon: "⚡",
      title: "LeetCode",
      description: "Explore my problem-solving journey.",
      value: "leetcode.com/u/Iceburg_123",
      link: "https://leetcode.com/u/Iceburg_123",
      label: "View LeetCode",
    },
  ];

  return (
    <div className="contact-page">
      <div className="contact-heading">
        <span className="section-eyebrow">GET IN TOUCH</span>
        <h1>
          Let's Start a <span>Conversation.</span>
        </h1>
        <p>
          I'm always open to discussing backend engineering, interesting
          projects, and new opportunities. Feel free to reach out!
        </p>
      </div>

      <div className="contact-status">
        <span className="status-dot"></span>
        Open to exciting opportunities
      </div>

      <div className="contact-grid">
        {contactLinks.map((item) => (
          <div className="contact-card" key={item.title}>
            <div className="contact-card-icon">{item.icon}</div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <span className="contact-value">{item.value}</span>

            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="contact-action"
            >
              {item.label} <span>↗</span>
            </a>
          </div>
        ))}
      </div>

      <div className="contact-footer">
        <div className="contact-footer-icon">✦</div>
        <h2>Have an interesting opportunity?</h2>
        <p>
          I'd love to hear from you. Let's build something meaningful together.
        </p>
        <a
          href="mailto:praveenkumarsulikeri@gmail.com"
          className="contact-main-button"
        >
          Get in Touch <span>↗</span>
        </a>
      </div>
    </div>
  );
}

export default ContactPage;
