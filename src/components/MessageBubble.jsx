// MessageBubble.jsx
import "./message.css";

export default function MessageBubble({ message }) {
  if (message.role === "user") {
    return <div className="bubble user">{message.text}</div>;
  }

  // Loading state
  if (message.isLoading) {
    return (
      <div className="bubble assistant loading-bubble">
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    );
  }

  return (
    <div className="bubble assistant">
      <div className="answer">{message.answer}</div>

      {message.sources?.length > 0 && (
        <div className="sources">
          {message.sources.map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      )}
    </div>
  );
}
