import type { Message } from '../../../types/interfaces';

const isSameMinute = (date1: Date, date2: Date): boolean => {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate() &&
           date1.getHours() === date2.getHours() &&
           date1.getMinutes() === date2.getMinutes();
};

interface ChatWindowProps {
    messages: Message[];
    selectedFriendName: string | null;
}

export const ChatWindow = ({ messages, selectedFriendName }: ChatWindowProps) => {
    return (
        <div className="chat-window">
            <div className="chat-header">
                {selectedFriendName ? (
                    <h2>Chat with {selectedFriendName}</h2>
                ) : (
                    <h2>Select a friend to start chatting</h2>
                )}
            </div>
            <div className="messages">
                {messages.map((message, index) => {
                    const nextMessage = messages[index + 1];
                    const showTime = !nextMessage || !isSameMinute(message.timestamp, nextMessage.timestamp);
                    
                    return (
                    <div
                        key={message.id}
                        className={`message ${message.senderId === 0 ? 'sent' : 'received'}`}
                    >
                        <div className="message-content">{message.text}</div>
                        {showTime && (
                            <div className="message-time">
                                {message.timestamp.toLocaleTimeString([], { 
                                    hour: '2-digit', 
                                    minute: '2-digit' 
                                })}
                            </div>
                        )}
                    </div>
                )})}
            </div>
        </div>
    );
};
