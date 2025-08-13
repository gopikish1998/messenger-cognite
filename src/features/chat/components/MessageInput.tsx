import { useState } from 'react';
import type { FormEvent } from 'react';

interface MessageInputProps {
    onSendMessage: (text: string) => void;
    disabled?: boolean;
}

export const MessageInput = ({ onSendMessage, disabled }: MessageInputProps) => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (message.trim()) {
            onSendMessage(message.trim());
            setMessage('');
        }
    };

    return (
        <div className="message-input">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    disabled={disabled}
                />
                <button type="submit" disabled={disabled || !message.trim()}>
                    Send
                </button>
            </form>
        </div>
    );
};
