"use client";

import { DiscoverMap } from "@/components/discover-map";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export default function DiscoverPage() {
  if (!API_KEY) {
    return (
      <div className="flex h-full flex-col">
        <header className="flex h-16 shrink-0 items-center border-b px-6">
          <h1 className="font-headline text-2xl font-semibold text-primary">Discover</h1>
        </header>
        <div className="flex flex-1 items-center justify-center bg-background/80">
          <p className="text-muted-foreground">Google Maps API Key not found. Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env file to enable this feature.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full">
      <DiscoverMap apiKey={API_KEY} />
    </div>
  );
}
