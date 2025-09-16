
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function PrivacySettingsPage() {
  const [hiddenMode, setHiddenMode] = useState(false);

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-16 shrink-0 items-center border-b px-4 md:px-6 gap-2">
        <Link href="/settings" className="md:hidden">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="font-headline text-2xl font-semibold text-primary">
          Privacy & Security
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <EyeOff /> Hidden Mode
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-1">
                  <Label htmlFor="hidden-mode-switch" className="font-semibold">
                    Enable Hidden Mode
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Hide selected chats behind a PIN or biometric lock.
                  </p>
                </div>
                <Switch
                  id="hidden-mode-switch"
                  checked={hiddenMode}
                  onCheckedChange={setHiddenMode}
                />
              </div>

              {hiddenMode && (
                <div className="divide-y divide-border rounded-lg border">
                  <button className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-secondary">
                    <span className="font-medium">Change PIN</span>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </button>
                  <button className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-secondary">
                    <span className="font-medium">Manage Hidden Chats</span>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </button>
                </div>
              )}
               <div className="text-xs text-muted-foreground pt-4">
                <p><strong>Note:</strong> In this prototype, enabling Hidden Mode reveals a section on the main chat screen where you can unlock and view hidden chats. Biometric security is simulated.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
