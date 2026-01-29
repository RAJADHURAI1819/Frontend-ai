import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import "./message.css";

export default function MessageList({ messages }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="messages-area">
      <div className="message-wrapper">
        {" "}
        {/* ← new centering wrapper */}
        {messages.map((m, i) => (
          <MessageBubble key={i} message={m} />
        ))}
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
