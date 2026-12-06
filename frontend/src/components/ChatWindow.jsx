import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, options);

      if (response.ok) {
        return response;
      }

      if (response.status < 500) {
        throw new Error(`Request failed: ${response.status}`);
      }
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
  }

  throw new Error("Maximum retry attempts reached");
}

function ChatWindow() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI resume assistant.  \nFeel free to ask me anything about my skills, experience,   \nprojects or technical expertise.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const suggestedQuestions = [
    "Explain my Deloitte experience",
    "What are my technical skills?",
    "Why does he have gap in his career?",
    "Tell me about my projects",
    "What are my achievements?",
    "Explain your Kafka implementation",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    fetchWithRetry(`${import.meta.env.VITE_API_URL}/health`)
      .then(() => {
        console.log("Backend is ready");
      })
      .catch((error) => {
        console.error("Backend health check failed:", error);
      });
  }, []);

  async function handleSend(customQuestion) {
    const userQuestion = (customQuestion ?? question).trim();

    if (!userQuestion || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: userQuestion }]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetchWithRetry(
        `${import.meta.env.VITE_API_URL}/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: userQuestion,
          }),
        },
      );

      //   if (!response.ok) {
      //     throw new Error("Failed to get response from server");
      //   }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't process your request right now. Please try again in a moment!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSuggestionClick(item) {
    handleSend(item);
  }

  return (
    <div className="chat-interface">
      {/* Conversation */}
      {messages.length > 0 && (
        <div className="conversation">
          {messages.map((message, index) => (
            <div key={index} className={`message-row ${message.role}`}>
              {message.role === "assistant" && (
                <div className="assistant-avatar">✦</div>
              )}

              <div className={`message ${message.role}`}>
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            </div>
          ))}

          {loading && (
            <div className="message-row assistant">
              <div className="assistant-avatar">✦</div>

              <div className="message assistant typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Suggested Questions */}
      {messages.length === 1 && messages[0].role === "assistant" && (
        <div className="chat-suggestions">
          <p>Not sure where to start? Try asking</p>

          <div className="chat-suggestions-grid">
            {suggestedQuestions.map((item, index) => (
              <button
                key={index}
                className="chat-suggestion"
                onClick={() => handleSuggestionClick(item)}
              >
                {["💼", "⚙️", "📈", "🚀", "🏆", "🔄"][index]} {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Input */}
      <div className="chat-composer">
        <input
          ref={inputRef}
          type="text"
          placeholder="Ask me anything about my professional journey..."
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleSend();
            }
          }}
          disabled={loading}
        />

        <button
          className="send-button"
          onClick={() => handleSend()}
          disabled={loading || !question.trim()}
          aria-label="Send message"
        >
          {loading ? "..." : "↑"}
        </button>
      </div>

      <p className="chat-disclaimer">
        AskPraveen AI can make mistakes. Verify important information.
      </p>
    </div>
  );
}

export default ChatWindow;
