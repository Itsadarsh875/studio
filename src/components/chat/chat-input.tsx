"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Paperclip, Mic, Send, Smile, Languages } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { transcribeVoiceNote } from "@/ai/flows/voice-to-text-transcription";

// A mock base64 encoded audio file for demonstration purposes.
const MOCK_VOICE_NOTE_DATA_URI = "data:audio/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAA1gQAWAAAAAAA8A/n7//+0c2RvebUKHgoFdmJveEABAAAAAAAA3CQAAAAA/+kYf/6/+//u3dma3gQAACgAQABALP///+2c2RvebUKHgoFdmJveEABAAAAAAAA3CQAAAAA/+kYf/6/+//u3dma3gQAACgAQABALP///+zcwZGlveEAAACgAQAAAAA4AAAAAAC2c2RvebUKHgoFdmJveEABAAAAAAAA3CQAAAAA/+kYf/6/+//u3dma3gQAACgAQABALP///+zcwZGlveEAAACgAQAAAAA4AAAAAAC4=";


export function ChatInput() {
  const [message, setMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [language, setLanguage] = useState("Hindi");
  const { toast } = useToast();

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
      // Simulate a delay for the recording and transcription process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const result = await transcribeVoiceNote({
        voiceNoteDataUri: MOCK_VOICE_NOTE_DATA_URI,
        language,
      });
      
      // In a real app, you might get a more varied response. We'll use a mock one.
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


  return (
    <footer className="shrink-0 border-t bg-background p-2 md:p-4">
      <div className="relative mx-auto max-w-4xl">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
                <Smile className="h-5 w-5" />
            </Button>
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
                        // Handle send message logic here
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
                        <SelectItem value="Hindi">Hindi</SelectItem>
                        <SelectItem value="Bengali">Bengali</SelectItem>
                        <SelectItem value="Tamil">Tamil</SelectItem>
                        <SelectItem value="Telugu">Telugu</SelectItem>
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
