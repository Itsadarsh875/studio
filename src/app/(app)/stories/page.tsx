
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { stories, users } from "@/lib/data";
import { MoreHorizontal, Plus, UserPlus } from "lucide-react";
import Image from "next/image";

// Mock data for friends and discover stories
const friendsWithStories = users.slice(1, 5).map(user => ({
    ...user,
    story: stories.find(s => s.userId === user.id)
}));

const discoverContent = [
    { id: 'discover1', title: 'Stay Chill in Cool Casuals', image: 'https://picsum.photos/seed/discover1/300/500', hint: 'fashion model' },
    { id: 'discover2', title: 'Cosmic Collaboration', image: 'https://picsum.photos/seed/discover2/300/500', hint: 'galaxy stars' },
    { id: 'discover3', title: 'The Ultimate Street Food Guide', image: 'https://picsum.photos/seed/discover3/300/500', hint: 'street food' },
    { id: 'discover4', title: 'Gaming Legends Live', image: 'https://picsum.photos/seed/discover4/300/500', hint: 'gamer controller' },
];

export default function StoriesPage() {
  const currentUser = users[0];

  return (
    <div className="flex h-full flex-col bg-card">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background px-4">
        <h1 className="font-headline text-2xl font-semibold text-primary">Stories</h1>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
                <UserPlus className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-6 w-6" />
            </Button>
        </div>
      </header>

      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
          
          {/* My Story Section */}
          <section>
            <h2 className="text-lg font-semibold mb-2 font-headline">My Story</h2>
            <div className="flex items-center gap-4">
              <button className="flex flex-col items-center gap-2 text-center">
                 <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center border-2 border-dashed border-muted-foreground">
                    <Plus className="h-8 w-8 text-muted-foreground"/>
                 </div>
                 <span className="text-sm font-medium">Add to Story</span>
              </button>
            </div>
          </section>

          {/* Friends Stories Section */}
          <section>
            <h2 className="text-lg font-semibold mb-2 font-headline">Friends</h2>
            <div className="space-y-3">
              {friendsWithStories.map(friend => (
                <div key={friend.id} className="flex items-center gap-4 p-2 rounded-lg hover:bg-secondary cursor-pointer">
                  <Avatar className="h-14 w-14 border-2 border-accent">
                    <AvatarImage src={friend.avatar} alt={friend.name} />
                    <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{friend.name}</div>
                    <div className="text-sm text-muted-foreground">@{friend.name.toLowerCase().replace(' ', '_')}{Math.floor(Math.random() * 100)}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Discover Section */}
          <section>
            <h2 className="text-lg font-semibold mb-4 font-headline">Discover</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {discoverContent.map(item => (
                <Card key={item.id} className="overflow-hidden relative group aspect-[9/16] cursor-pointer">
                  <Image src={item.image} alt={item.title} layout="fill" objectFit="cover" className="group-hover:scale-105 transition-transform duration-300" data-ai-hint={item.hint} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-white font-bold text-lg drop-shadow-md">{item.title}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </section>

        </div>
      </ScrollArea>
    </div>
  );
}
