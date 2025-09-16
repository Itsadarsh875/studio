
"use client";

import { useState } from "react";
import Link from "next/link";
import { chats, getUserById } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Lock, Archive, Search, MessageSquarePlus } from "lucide-react";
import { HiddenChats } from "@/components/chat/hidden-chats";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ChatsPage() {
  const pinnedChats = chats.filter((c) => c.isPinned && !c.isArchived && !c.isHidden);
  const recentChats = chats.filter((c) => !c.isPinned && !c.isArchived && !c.isHidden);
  const hiddenChats = chats.filter((c) => c.isHidden);
  const archivedChats = chats.filter((c) => c.isArchived);

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-16 shrink-0 items-center justify-between border-b px-6">
        <h1 className="font-headline text-2xl font-semibold text-primary">Chats</h1>
        <Button variant="ghost" size="icon">
            <MessageSquarePlus className="h-6 w-6" />
        </Button>
      </header>

      <div className="border-b p-4">
        <div className="relative">
          <Input
            type="search"
            placeholder="Search or start a new chat"
            className="w-full rounded-full bg-secondary pl-10"
          />
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6">
          <div className="space-y-4">
            
            {archivedChats.length > 0 && (
                <Collapsible>
                    <CollapsibleTrigger asChild>
                         <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
                            <Archive className="h-5 w-5" />
                            <span className="font-medium">Archived</span>
                         </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-2 pt-2">
                        {archivedChats.map((chat) => (
                            <ChatItem key={chat.id} chat={chat} />
                        ))}
                    </CollapsibleContent>
                </Collapsible>
            )}

            {hiddenChats.length > 0 && (
              <HiddenChats chats={hiddenChats} />
            )}

            {pinnedChats.length > 0 && (
              <div>
                <h2 className="px-2 pb-2 text-xs font-medium text-muted-foreground">Pinned</h2>
                <div className="space-y-2">
                  {pinnedChats.map((chat) => (
                    <ChatItem key={chat.id} chat={chat} />
                  ))}
                </div>
              </div>
            )}
            
            <div>
              <h2 className="px-2 pb-2 text-xs font-medium text-muted-foreground">Recent</h2>
              <div className="space-y-2">
                {recentChats.map((chat) => (
                  <ChatItem key={chat.id} chat={chat} />
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 pt-8 text-xs text-muted-foreground">
                <Lock className="h-3 w-3" />
                <span>Your personal messages are end-to-end encrypted</span>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

export function ChatItem({ chat }: { chat: import("@/lib/types").Chat }) {
  const partner = chat.type === 'private' ? getUserById(chat.members.find(m => m !== 'user1')!) : null;
  const name = partner ? partner.name : chat.name;
  const avatarUrl = partner ? partner.avatar : chat.avatar;
  const isOnline = partner?.online ?? false;

  return (
    <Link href={`/chats/${chat.id}`} className="block">
      <div className="flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-secondary">
        <div className="relative">
          <Avatar className="h-12 w-12">
            <AvatarImage src={avatarUrl} alt={name} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          {isOnline && <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full border-2 border-background bg-teal-500" />}
        </div>
        <div className="flex-1 truncate">
          <div className="font-semibold">{name}</div>
          <p className="truncate text-sm text-muted-foreground">{chat.lastMessage}</p>
        </div>
        <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
          <span>{chat.lastMessageTimestamp}</span>
          {chat.unreadCount > 0 && (
            <Badge className="h-5 w-5 justify-center rounded-full bg-accent text-accent-foreground">{chat.unreadCount}</Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
