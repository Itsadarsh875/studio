
"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Paperclip, Mic, Send, Smile, Languages, Wand2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { transcribeVoiceNote } from "@/ai/flows/voice-to-text-transcription";
import { generateSticker } from "@/ai/flows/sticker-generation";
import { Skeleton } from "../ui/skeleton";

// A mock base64 encoded audio file for demonstration purposes.
const MOCK_VOICE_NOTE_DATA_URI = "data:audio/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAA1gQAWAAAAAAA8A/n7//+0c2RvebUKHgoFdmJveEABAAAAAAAA3CQAAAAA/+kYf/6/+//u3dma3gQAACgAQABALP///+2c2RvebUKHgoFdmJveEABAAAAAAAA3CQAAAAA/+kYf/6/+//u3dma3gQAACgAQABALP///+zcwZGlveEAAACgAQAAAAA4AAAAAAC2c2RvebUKHgoFdmJveEABAAAAAAAA3CQAAAAA/+kYf/6/+//u3dma3gQAACgAQABALP///+zcwZGlveEAAACgAQAAAAA4AAAAAAC4=";


export function ChatInput() {
  const [message, setMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [language, setLanguage] = useState("English");
  const { toast } = useToast();

  const [stickerPrompt, setStickerPrompt] = useState("A happy cat dancing");
  const [generatedSticker, setGeneratedSticker] = useState<string | null>(null);
  const [isGeneratingSticker, setIsGeneratingSticker] = useState(false);

  const handleMicClick = async () => {
    if(isRecording) {
        setIsRecording(false);
        return;
    }
    setIsRecording(true);
    toast({
      title: "Recording...",
      description: `Transcribing voice note in ${language}.`,
    });

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const result = await transcribeVoiceNote({
        voiceNoteDataUri: MOCK_VOICE_NOTE_DATA_URI,
        language,
      });
      
      const mockTranscription = "नमस्ते! आप कैसे हैं?";
      setMessage(mockTranscription);
      toast({
        title: "Transcription Complete",
        description: `Voice note transcribed to: "${mockTranscription}"`,
      });

    } catch (error) {
      console.error("Transcription failed:", error);
      toast({
        variant: "destructive",
        title: "Transcription Failed",
        description: "Could not transcribe the voice note.",
      });
    } finally {
      setIsRecording(false);
    }
  };

  const handleStickerGenerate = async () => {
      if (!stickerPrompt) {
          toast({ variant: "destructive", title: "Prompt is empty" });
          return;
      }
      setIsGeneratingSticker(true);
      setGeneratedSticker(null);
      try {
          const result = await generateSticker({ prompt: stickerPrompt });
          setGeneratedSticker(result.stickerDataUri);
      } catch (error) {
          console.error("Sticker generation failed:", error);
          toast({ variant: "destructive", title: "Sticker Generation Failed" });
      } finally {
          setIsGeneratingSticker(false);
      }
  }


  return (
    <footer className="shrink-0 border-t bg-background p-2 md:p-4">
      <div className="relative mx-auto max-w-4xl">
        <div className="flex items-center gap-2">
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Smile className="h-5 w-5" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                    <div className="grid gap-4">
                        <div className="space-y-2">
                            <h4 className="font-medium leading-none flex items-center gap-2"><Wand2 className="h-4 w-4"/> AI Sticker Generator</h4>
                            <p className="text-sm text-muted-foreground">
                                Describe a sticker and let AI create it for you.
                            </p>
                        </div>
                        <div className="grid gap-2">
                            <Input 
                                id="sticker-prompt" 
                                placeholder="e.g., A dog riding a skateboard" 
                                value={stickerPrompt}
                                onChange={(e) => setStickerPrompt(e.target.value)}
                            />
                            <Button onClick={handleStickerGenerate} disabled={isGeneratingSticker}>
                                {isGeneratingSticker ? 'Generating...' : 'Generate'}
                            </Button>
                        </div>
                         {isGeneratingSticker && (
                            <div className="aspect-square w-full flex items-center justify-center">
                                <Skeleton className="h-32 w-32 rounded-lg" />
                            </div>
                        )}
                        {generatedSticker && (
                            <div className="relative aspect-square w-full">
                                <Image src={generatedSticker} alt="Generated Sticker" layout="fill" objectFit="contain" />
                            </div>
                        )}
                    </div>
                </PopoverContent>
            </Popover>

            <Button variant="ghost" size="icon">
                <Paperclip className="h-5 w-5" />
            </Button>
            <Input
                type="text"
                placeholder="Type a message..."
                className="flex-1"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && message.trim()) {
                        console.log('Sending message:', message);
                        setMessage('');
                    }
                }}
            />
            <div className="flex items-center">
                <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="w-auto border-0 bg-transparent shadow-none focus:ring-0">
                        <SelectValue asChild>
                           <Languages className="h-5 w-5 text-muted-foreground" />
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent align="end">
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Hindi">Hindi</SelectItem>
                        <SelectItem value="Bengali">Bengali</SelectItem>
                        <SelectItem value="Tamil">Tamil</SelectItem>
                        <SelectItem value="Telugu">Telugu</SelectItem>
                        <SelectItem value="Marathi">Marathi</SelectItem>
                        <SelectItem value="Gujarati">Gujarati</SelectItem>
                        <SelectItem value="Kannada">Kannada</SelectItem>
                        <SelectItem value="Malayalam">Malayalam</SelectItem>
                        <SelectItem value="Punjabi">Punjabi</SelectItem>
                        <SelectItem value="Urdu">Urdu</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            {message.trim() ? (
                <Button 
                    size="icon" 
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={() => {
                        console.log('Sending message:', message);
                        setMessage('');
                    }}
                >
                    <Send className="h-5 w-5" />
                </Button>
            ) : (
                <Button 
                    size="icon"
                    variant={isRecording ? "destructive" : "ghost"}
                    onClick={handleMicClick}
                    className={isRecording ? "animate-pulse" : ""}
                >
                    <Mic className="h-5 w-5" />
                </Button>
            )}
        </div>
      </div>
    </footer>
  );
}
