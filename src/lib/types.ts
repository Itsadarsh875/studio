export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  status?: string;
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  type: 'text' | 'image' | 'payment_request' | 'poll';
  pollOptions?: { option: string; votes: number }[];
  amount?: number;
};

export type Chat = {
  id: string;
  type: 'private' | 'group';
  name: string;
  avatar: string;
  members: string[];
  messages: Message[];
  unreadCount: number;
  isArchived: boolean;
  isPinned: boolean;
  isHidden: boolean;
  lastMessage: string;
  lastMessageTimestamp: string;
};

export type Story = {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  imageUrl: string;
  timestamp: string;
  viewed: boolean;
};

export type Transaction = {
  id: string;
  type: 'sent' | 'received' | 'requested';
  amount: number;
  peer: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
};

export type MiniApp = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
};
