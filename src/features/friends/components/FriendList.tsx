import type { Friend } from '../../../types/interfaces';

interface FriendListProps {
    friends: Friend[];
    selectedFriendId: number | null;
    onSelectFriend: (friendId: number) => void;
}

export const FriendList = ({ friends, selectedFriendId, onSelectFriend }: FriendListProps) => {
    return (
        <div className="friend-list">
            <h2>Friends</h2>
            <ul>
                {friends.map((friend) => (
                    <li
                        key={friend.id}
                        className={`friend-item ${selectedFriendId === friend.id ? 'selected' : ''}`}
                        onClick={() => onSelectFriend(friend.id)}
                    >
                        {friend.name}
                    </li>
                ))}
            </ul>
        </div>
    );
};
