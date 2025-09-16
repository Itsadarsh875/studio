import type { User, Chat, Story, Transaction } from './types';
import { placeholderImages } from './placeholder-images.json';

export const users: User[] = [
  { id: 'user1', name: 'You', avatar: placeholderImages[0].imageUrl, online: true, status: 'Vibing to some music 🎶' },
  { id: 'user2', name: 'Aarav Sharma', avatar: placeholderImages[1].imageUrl, online: true },
  { id: 'user3', name: 'Priya Patel', avatar: placeholderImages[2].imageUrl, online: false },
  { id: 'user4', name: 'Rohan Gupta', avatar: placeholderImages[3].imageUrl, online: true },
  { id: 'user5', name: 'Sanya Singh', avatar: placeholderImages[4].imageUrl, online: false },
  { id: 'group1', name: 'Mumbai Foodies', avatar: placeholderImages[5].imageUrl, online: false },
  { id: 'group2', name: 'Cricket Fans Club', avatar: placeholderImages[6].imageUrl, online: false },
];

export const chats: Chat[] = [
  {
    id: 'chat1',
    type: 'private',
    name: 'Priya Patel',
    avatar: placeholderImages[2].imageUrl,
    members: ['user1', 'user3'],
    messages: [
      { id: 'msg1', senderId: 'user3', text: "Hey! Are we still on for coffee tomorrow?", timestamp: "10:30 AM", type: 'text' },
      { id: 'msg2', senderId: 'user1', text: "Absolutely! Same place, same time?", timestamp: "10:31 AM", type: 'text' },
      { id: 'msg3', senderId: 'user3', text: "Perfect. See you then!", timestamp: "10:31 AM", type: 'text' },
    ],
    unreadCount: 1,
    isArchived: false,
    isPinned: true,
    isHidden: false,
    lastMessage: "Perfect. See you then!",
    lastMessageTimestamp: "10:31 AM",
  },
  {
    id: 'chat2',
    type: 'group',
    name: 'Mumbai Foodies',
    avatar: placeholderImages[5].imageUrl,
    members: ['user1', 'user2', 'user4', 'user5'],
    messages: [
        { id: 'g_msg1', senderId: 'user4', text: "Guys, found this new vada pav stall in Bandra. It's a must-try!", timestamp: "Yesterday", type: 'text' },
        { id: 'g_msg2', senderId: 'user5', text: "Oh really? What's it called?", timestamp: "Yesterday", type: 'text' },
        { id: 'g_msg3', senderId: 'user2', text: "Let's go this weekend!", timestamp: "Yesterday", type: 'text' },
        { id: 'g_msg4', senderId: 'user1', text: "I'm in! Let's make a plan.", timestamp: "Yesterday", type: 'text' },
    ],
    unreadCount: 3,
    isArchived: false,
    isPinned: false,
    isHidden: false,
    lastMessage: "I'm in! Let's make a plan.",
    lastMessageTimestamp: "Yesterday",
  },
  {
    id: 'chat3',
    type: 'private',
    name: 'Aarav Sharma',
    avatar: placeholderImages[1].imageUrl,
    members: ['user1', 'user2'],
    messages: [
      { id: 'msg4', senderId: 'user2', text: "Did you watch the match last night? What a nail-biter!", timestamp: "Yesterday", type: 'text' },
    ],
    unreadCount: 0,
    isArchived: false,
    isPinned: false,
    isHidden: false,
    lastMessage: "Did you watch the match last night? What a nail-biter!",
    lastMessageTimestamp: "Yesterday",
  },
  {
    id: 'chat4',
    type: 'private',
    name: 'Rohan Gupta',
    avatar: placeholderImages[3].imageUrl,
    members: ['user1', 'user4'],
    messages: [
        { id: 'msg5', senderId: 'user4', text: "Just sent you the project files. Let me know what you think.", timestamp: "2 days ago", type: 'text' },
    ],
    unreadCount: 0,
    isArchived: true,
    isPinned: false,
    isHidden: false,
    lastMessage: "Just sent you the project files. Let me know what you think.",
    lastMessageTimestamp: "2 days ago",
  },
   {
    id: 'chat5',
    type: 'private',
    name: 'Sanya Singh',
    avatar: placeholderImages[4].imageUrl,
    members: ['user1', 'user5'],
    messages: [
        { id: 'msg6', senderId: 'user5', text: "Don't tell anyone, but I'm planning a surprise party for Priya!", timestamp: "3 days ago", type: 'text' },
    ],
    unreadCount: 0,
    isArchived: false,
    isPinned: false,
    isHidden: true,
    lastMessage: "Don't tell anyone, but I'm planning a surprise party for Priya!",
    lastMessageTimestamp: "3 days ago",
  }
];

export const stories: Story[] = [
    { id: 'story1', userId: 'user2', userName: 'Aarav', userAvatar: placeholderImages[1].imageUrl, imageUrl: placeholderImages[7].imageUrl, timestamp: '2h ago', viewed: false },
    { id: 'story2', userId: 'user4', userName: 'Rohan', userAvatar: placeholderImages[3].imageUrl, imageUrl: placeholderImages[8].imageUrl, timestamp: '5h ago', viewed: false },
    { id: 'story3', userId: 'user5', userName: 'Sanya', userAvatar: placeholderImages[4].imageUrl, imageUrl: placeholderImages[9].imageUrl, timestamp: '12h ago', viewed: true },
];

export const transactions: Transaction[] = [
    { id: 'txn1', type: 'sent', amount: 500, peer: 'Zomato', timestamp: '2024-07-20T14:30:00Z', status: 'completed' },
    { id: 'txn2', type: 'received', amount: 250, peer: 'Priya Patel', timestamp: '2024-07-19T11:05:00Z', status: 'completed' },
    { id: 'txn3', type: 'requested', amount: 1000, peer: 'Cricket Fans Club (3/5 paid)', timestamp: '2024-07-18T09:00:00Z', status: 'pending' },
    { id: 'txn4', type: 'sent', amount: 120, peer: 'Local Grocer', timestamp: '2024-07-17T18:45:00Z', status: 'completed' },
];

export const getUserById = (id: string) => users.find(u => u.id === id);
export const getChatById = (id: string) => chats.find(c => c.id === id);
