import "./sidebar.css";

export default function Sidebar({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
}) {
  const grouped = chats.reduce((acc, chat) => {
    if (!acc[chat.createdAt]) acc[chat.createdAt] = [];
    acc[chat.createdAt].push(chat);
    return acc;
  }, {});

  const todayKey = new Date().toISOString().split("T")[0];
  const yesterdayKey = new Date(Date.now() - 86400000)
    .toISOString()
    .split("T")[0];

  const getLabel = (date) => {
    if (date === todayKey) return "Today";
    if (date === yesterdayKey) return "Yesterday";
    return date;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <h1>MPR AI</h1>
        <button className="new-chat" onClick={onNewChat}>
          ✏️ New Chat
        </button>
      </div>

      <div className="sidebar-chats">
        <span className="section-title">Your Chats</span>

        {Object.entries(grouped)
          .sort(([a], [b]) => b.localeCompare(a)) // newest first
          .map(([date, groupChats]) => (
            <div key={date} className="date-group">
              <div className="date-label">{getLabel(date)}</div>

              {groupChats.map((chat) => (
                <div
                  key={chat.id}
                  className={`chat-item ${chat.id === activeChatId ? "active" : ""}`}
                  onClick={() => onSelectChat(chat.id)}
                >
                  {chat.title}
                </div>
              ))}
            </div>
          ))}
      </div>
    </aside>
  );
}
