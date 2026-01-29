import { useState, useEffect } from "react"; // ← add useEffect
import Sidebar from "./components/Sidebar";
import Chat from "./components/Chat";
import "./App.css";

// utility to get YYYY-MM-DD
function getDateKey(date = new Date()) {
  return date.toISOString().split("T")[0];
}

export default function App() {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  // Auto-create first chat when app loads and there are no chats
  useEffect(() => {
    if (chats.length === 0) {
      const firstChat = {
        id: crypto.randomUUID(),
        title: "New Chat",
        createdAt: getDateKey(),
        messages: [],
      };
      setChats([firstChat]);
      setActiveChatId(firstChat.id);
    }
  }, []); // empty dependency → runs only once on mount

  function startNewChat() {
    // Optional: if current chat is empty, just reuse it instead of creating new
    const active = chats.find((c) => c.id === activeChatId);
    if (active && active.messages.length === 0) {
      return; // already on empty → do nothing
    }

    const newChat = {
      id: crypto.randomUUID(),
      title: "New Chat",
      createdAt: getDateKey(),
      messages: [],
    };

    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  }

  return (
    <div className="app-layout">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={startNewChat}
        onSelectChat={setActiveChatId}
      />

      <Chat
        chats={chats}
        setChats={setChats}
        activeChatId={activeChatId}
        // setActiveChatId={setActiveChatId}  // optional
      />
    </div>
  );
}
