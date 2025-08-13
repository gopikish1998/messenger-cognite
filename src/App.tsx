import { useState } from "react";
// import type { Friend } from './types/interfaces';
import { ThemeProvider } from "./features/theme/hooks/useTheme";
import { ThemeSwitcher } from "./features/theme/components/ThemeSwitcher";
import { FriendList } from "./features/friends/components/FriendList";
import { ChatWindow } from "./features/chat/components/ChatWindow";
import { MessageInput } from "./features/chat/components/MessageInput";
import { mockFriends } from "./constants/mockData";
import { useChat } from "./hooks/useChat";
import "./styles/app.css";

function App() {
  const [selectedFriendId, setSelectedFriendId] = useState<number | null>(null);
  const { getMessagesForFriend, sendMessage } = useChat();

  const selectedFriend = mockFriends.find((f) => f.id === selectedFriendId);
  const currentMessages = selectedFriendId
    ? getMessagesForFriend(selectedFriendId)
    : [];

  const handleSendMessage = (text: string) => {
    if (!selectedFriendId) return;
    sendMessage(selectedFriendId, text);
  };

  return (
    <ThemeProvider>
      <div className="app">
        <div className="messenger">
          <div className="theme-switcher-container">
            <ThemeSwitcher />
          </div>
          <FriendList
            friends={mockFriends}
            selectedFriendId={selectedFriendId}
            onSelectFriend={setSelectedFriendId}
          />
          <div className="chat-container">
            <ChatWindow
              messages={currentMessages}
              selectedFriendName={selectedFriend?.name || null}
            />
            <MessageInput
              onSendMessage={handleSendMessage}
              disabled={!selectedFriendId}
            />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
