"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Bot, Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { resolveSupportQuery } from "@/ai/flows/ai-support-query-resolution";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

type SupportMessage = {
  sender: "user" | "ai";
  text: string;
};

const rootNames = ["Aarav", "Anya", "Daksh", "Kiran", "Nila", "Pranav", "Ved", "Zia"];
const suffixes = ["Sahay", "Mitra", "Bodhi", "Disha", "Sarthi"];

function generateIdentifier(length = 6) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function SupportPage() {
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiName, setAiName] = useState("AI Support");
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This runs only on the client, after hydration
    const root = rootNames[Math.floor(Math.random() * rootNames.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    const identifier = generateIdentifier();
    const generatedName = `${root} ${suffix} ${identifier}`;
    setAiName(generatedName);

    setMessages([
      {
        sender: "ai",
        text: `Hello! My name is ${generatedName}. I am the SonicChat AI assistant. How can I help you today?`,
      },
    ]);
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: SupportMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await resolveSupportQuery({ query: input });
      const aiMessage: SupportMessage = { sender: "ai", text: result.response };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Support query failed:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Could not get a response. Please try again.",
      });
      const errorMessage: SupportMessage = {
        sender: "ai",
        text: "I'm sorry, but I'm having trouble connecting right now. Please try again later.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col">
       <header className="flex h-16 shrink-0 items-center border-b px-4 md:px-6 gap-2">
        <Link href="/settings" className="md:hidden">
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
            </Button>
        </Link>
        <Avatar>
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Bot />
          </AvatarFallback>
        </Avatar>
        <div>
            <h1 className="font-headline text-xl font-semibold text-primary truncate" title={aiName}>
            {aiName}
            </h1>
            <p className="text-xs text-teal-500">Online</p>
        </div>
      </header>
      <ScrollArea className="flex-1 p-4 md:p-6" ref={scrollAreaRef}>
        <div className="mx-auto flex max-w-2xl flex-col gap-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.sender === "ai" && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-sm rounded-lg px-4 py-2 md:max-w-md ${
                  message.sender === "user"
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
              </div>
              {message.sender === "user" && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <User className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 justify-start">
                 <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-sm rounded-lg px-4 py-2 bg-secondary text-secondary-foreground">
                    <Skeleton className="h-4 w-12" />
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="shrink-0 border-t bg-background p-4">
        <div className="relative mx-auto max-w-2xl">
          <Input
            type="text"
            placeholder="Ask a question..."
            className="pr-12"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={handleSend}
            disabled={isLoading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
