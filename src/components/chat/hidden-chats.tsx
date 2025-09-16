

"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatItem } from "@/app/(app)/page";
import type { Chat } from "@/lib/types";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";

const MOCK_PIN = "1234";

export function HiddenChats({ chats }: { chats: Chat[] }) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [showPin, setShowPin] = useState(false);

  const handleUnlock = () => {
    if (pin === MOCK_PIN) {
      setIsUnlocked(true);
      setError(false);
      setPin("");
    } else {
      setError(true);
    }
  };

  return (
     <Collapsible>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
            <Lock className="h-5 w-5" />
            <span className="font-medium">Hidden</span>
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2">
        {!isUnlocked ? (
           <div className="rounded-lg border bg-card p-6 text-center">
            <p className="mb-4 text-sm text-muted-foreground">
              Enter your PIN to view hidden chats.
            </p>
            <div className="relative mx-auto max-w-xs">
              <Input
                type={showPin ? "text" : "password"}
                placeholder="PIN"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                className={`pr-10 text-center ${error ? "border-destructive" : ""}`}
                maxLength={4}
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 text-muted-foreground"
                onClick={() => setShowPin(!showPin)}
              >
                {showPin ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </Button>
            </div>
            {error && <p className="mt-2 text-xs text-destructive">Incorrect PIN.</p>}
            <Button onClick={handleUnlock} className="mt-4">
              Unlock
            </Button>
          </div>
        ) : (
           <div>
            <div className="flex items-center justify-end px-2 pb-2">
              <Button variant="ghost" size="sm" onClick={() => setIsUnlocked(false)} className="text-xs">
                  <EyeOff className="mr-1 h-3 w-3"/>
                  Lock
              </Button>
            </div>
            <div className="space-y-2 rounded-lg border-2 border-dashed border-yellow-500/50 bg-card p-2">
              {chats.map((chat) => (
                <ChatItem key={chat.id} chat={chat} />
              ))}
            </div>
          </div>
        )}
      </CollapsibleContent>
     </Collapsible>
  );
}
