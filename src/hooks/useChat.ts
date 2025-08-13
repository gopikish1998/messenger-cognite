import { useState } from 'react';
import type { Message } from '../types/interfaces';

export const useChat = () => {
    const [messages, setMessages] = useState<{ [key: number]: Message[] }>({});

    const sendMessage = (friendId: number, text: string) => {
        const newMessage: Message = {
            id: Date.now(),
            text,
            timestamp: new Date(),
            senderId: 0, // 0 represents the current user
        };

        setMessages(prev => ({
            ...prev,
            [friendId]: [...(prev[friendId] || []), newMessage],
        }));
    };

    const getMessagesForFriend = (friendId: number): Message[] => {
        return messages[friendId] || [];
    };

    return {
        messages,
        sendMessage,
        getMessagesForFriend,
    };
};
