export interface Friend {
    id: number;
    name: string;
}

export interface Message {
    id: number;
    text: string;
    timestamp: Date;
    senderId: number;
}
