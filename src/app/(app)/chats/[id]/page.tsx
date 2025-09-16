import { getChatById, getUserById } from "@/lib/data";
import { notFound } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mic, MoreVertical, Paperclip, Phone, Send, Smile, Video } from "lucide-react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { ChatInput } from "@/components/chat/chat-input";

export default function ChatPage({ params }: { params: { id: string } }) {
  const chat = getChatById(params.id);

  if (!chat) {
    notFound();
  }

  const partner = chat.type === 'private' ? getUserById(chat.members.find(m => m !== 'user1')!) : null;
  const name = partner ? partner.name : chat.name;
  const avatarUrl = partner ? partner.avatar : chat.avatar;
  const isOnline = partner?.online ?? false;

  return (
    <div className="flex h-screen flex-col bg-card">
      <header className="flex h-16 shrink-0 items-center gap-4 border-b bg-background px-4">
        <Link href="/" className="md:hidden">
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
            </Button>
        </Link>
        <div className="relative">
          <Avatar className="h-10 w-10">
            <AvatarImage src={avatarUrl} alt={name} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
           {isOnline && <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full border-2 border-background bg-teal-500" />}
        </div>
        <div className="flex-1">
          <div className="font-headline font-semibold">{name}</div>
          {isOnline && <div className="text-xs text-teal-500">Online</div>}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Video className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Phone className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <ScrollArea className="flex-1 bg-background/80 p-4 md:p-6" style={{ backgroundImage: 'url(https://www.transparenttextures.com/patterns/az-subtle.png)'}}>
        <div className="mx-auto flex max-w-4xl flex-col gap-4">
          {chat.messages.map((message) => {
            const sender = getUserById(message.senderId);
            const isYou = message.senderId === 'user1';
            return (
              <div key={message.id} className={`flex items-end gap-2 ${isYou ? 'justify-end' : 'justify-start'}`}>
                {!isYou && sender && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={sender.avatar} />
                    <AvatarFallback>{sender.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div className={`max-w-xs rounded-xl px-4 py-2 md:max-w-md ${isYou ? 'rounded-br-none bg-primary text-primary-foreground' : 'rounded-bl-none bg-secondary text-secondary-foreground'}`}>
                  <p className="text-sm">{message.text}</p>
                </div>
                 {isYou && sender && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={sender.avatar} />
                    <AvatarFallback>{sender.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
      <ChatInput />
    </div>
  );
}
