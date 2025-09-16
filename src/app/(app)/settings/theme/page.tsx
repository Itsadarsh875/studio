"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { generateCustomWallpaper } from "@/ai/flows/custom-wallpaper-generation";
import { placeholderImages } from "@/lib/placeholder-images.json";
import { users } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

export default function ThemePage() {
  const [prompt, setPrompt] = useState("A serene beach at sunset with calm waves");
  const [generatedWallpaper, setGeneratedWallpaper] = useState<string>(
    placeholderImages.find(p => p.id === 'wallpaper-preview')?.imageUrl || ''
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt) {
      toast({
        variant: "destructive",
        title: "Prompt is empty",
        description: "Please describe the wallpaper you want to create.",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateCustomWallpaper({ prompt });
      setGeneratedWallpaper(result.wallpaperDataUri);
      toast({
        title: "Wallpaper Generated!",
        description: "Your new custom wallpaper is ready.",
      });
    } catch (error) {
      console.error("Wallpaper generation failed:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not create wallpaper. Please try again.",
      });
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
        <h1 className="font-headline text-2xl font-semibold text-primary">
          Theme & Wallpaper
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  <Wand2 /> AI Wallpaper Generator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="prompt">Describe your wallpaper</Label>
                  <Textarea
                    id="prompt"
                    placeholder="e.g., A futuristic city at night with neon lights"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button onClick={handleGenerate} disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLoading ? "Generating..." : "Generate Wallpaper"}
                </Button>
              </CardContent>
            </Card>
          </div>
          <div>
            <h2 className="mb-2 font-headline text-lg font-semibold">Preview</h2>
            <div className="relative overflow-hidden rounded-lg border bg-card shadow-lg">
                <div className="relative h-[500px] w-full md:h-[600px]">
                    {isLoading ? (
                        <Skeleton className="h-full w-full" />
                    ) : (
                        <Image
                            src={generatedWallpaper}
                            alt="Generated Wallpaper"
                            layout="fill"
                            objectFit="cover"
                            className="transition-opacity duration-500"
                            data-ai-hint="abstract pattern"
                        />
                    )}
                    <div className="absolute inset-0 flex flex-col bg-black/10">
                        {/* Chat Preview UI */}
                        <div className="flex items-center gap-2 p-3 bg-background/70 backdrop-blur-sm">
                            <Avatar>
                                <AvatarImage src={users[1].avatar} />
                                <AvatarFallback>{users[1].name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-semibold text-foreground">{users[1].name}</span>
                        </div>
                        <div className="flex-1 space-y-4 p-4">
                             <div className="max-w-xs rounded-xl rounded-bl-none bg-background/80 px-4 py-2 text-foreground shadow">
                                <p>This new wallpaper looks amazing!</p>
                            </div>
                            <div className="flex justify-end">
                                <div className="max-w-xs rounded-xl rounded-br-none bg-primary/90 px-4 py-2 text-primary-foreground shadow">
                                    <p>Thanks! AI made it for me.</p>
                                </div>
                            </div>
                        </div>
                         <div className="p-2 bg-background/70 backdrop-blur-sm">
                            <Input placeholder="Type a message..." disabled className="bg-background"/>
                        </div>
                    </div>
                </div>
            </div>
            <Button className="mt-4 w-full">Apply Theme</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
