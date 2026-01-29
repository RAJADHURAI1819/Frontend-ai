// Chat.jsx
import { useState } from "react";
import axios from "axios";
import MessageList from "./MessageList";
import InputBar from "./InputBar";
import apiConfig from "../server";
import { FaFileDownload } from "react-icons/fa";
import "./chat.css";

export default function Chat({ chats, setChats, activeChatId }) {
  const currentChat = chats.find((c) => c.id === activeChatId) || {
    messages: [],
  };
  const messages = currentChat.messages;

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // NEW: we'll use this ID to identify & later remove the loading bubble
  const [loadingMessageId, setLoadingMessageId] = useState(null);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", text: input.trim() };

    // Auto-set title from first message if chat is new/empty
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              title:
                chat.messages.length === 0
                  ? input.trim().slice(0, 48) + (input.length > 48 ? "..." : "")
                  : chat.title,
              messages: [...chat.messages, userMessage],
            }
          : chat,
      ),
    );

    setInput("");

    // ── Add loading bubble ────────────────────────────────
    const tempId = crypto.randomUUID();
    setLoadingMessageId(tempId);
    setLoading(true);

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                {
                  id: tempId,
                  role: "assistant",
                  isLoading: true, // ← important flag
                },
              ],
            }
          : chat,
      ),
    );
    // ───────────────────────────────────────────────────────

    try {
      const res = await axios.post(apiConfig.askApi, {
        question: input.trim(),
      });

      // Replace loading message with real answer
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? {
                ...chat,
                messages: chat.messages.map((m) =>
                  m.id === tempId
                    ? {
                        role: "assistant",
                        answer: res.data.answer,
                        sources: res.data.sources || [],
                      }
                    : m,
                ),
              }
            : chat,
        ),
      );
    } catch (err) {
      console.error("API error:", err);

      // Replace loading bubble with error message
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? {
                ...chat,
                messages: chat.messages.map((m) =>
                  m.id === tempId
                    ? {
                        role: "assistant",
                        answer:
                          "Sorry, something went wrong. Please try again.",
                      }
                    : m,
                ),
              }
            : chat,
        ),
      );
    } finally {
      setLoading(false);
      setLoadingMessageId(null);
    }
  };

  const downloadChat = () => {
    // ... (unchanged)
  };

  if (!activeChatId) return null;

  return (
    <div className="chat-area">
      <div className="chat-header">
        <h2>{currentChat.title || "New Chat"}</h2>
        <button
          className="download-btn"
          onClick={downloadChat}
          disabled={!messages.length}
          title="Download this conversation as .txt"
        >
          <div className="download-btn-arrange">
            <FaFileDownload className="download-icon" />
            <span className="download-text">Download</span>
          </div>
        </button>
      </div>

      {messages.length === 0 ? (
        <div className="welcome-screen">
          <h1>Welcome to MPR Chat</h1>
          <p>Ask me anything da...</p>
          <div className="input-container">
            <InputBar
              value={input}
              setValue={setInput}
              send={sendMessage}
              loading={loading}
            />
          </div>
        </div>
      ) : (
        <>
          <MessageList messages={messages} />
          <InputBar
            value={input}
            setValue={setInput}
            send={sendMessage}
            loading={loading}
          />
        </>
      )}
    </div>
  );
}
