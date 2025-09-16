"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

type MapboxFeature = {
  id: string;
  center: [number, number];
  place_name: string;
  text: string;
};

const MAPBOX_API_KEY = process.env.NEXT_PUBLIC_MAPBOX_API_KEY;

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<MapboxFeature[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (query: string) => {
    if (!query) {
      setSearchResults([]);
      return;
    }
    if (!MAPBOX_API_KEY) {
      console.error("Mapbox API Key not found.");
      return;
    }
    setIsSearching(true);
    try {
      const response = await fetch(
        `https://api.mapbox.com/search/geocode/v6/forward?q=${encodeURIComponent(
          query
        )}&access_token=${MAPBOX_API_KEY}&proximity=72.8777,19.0760`
      );
      const data = await response.json();
      setSearchResults(data.features || []);
    } catch (error) {
      console.error("Error fetching from Mapbox API:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleResultClick = (feature: MapboxFeature) => {
    setSearchQuery(feature.place_name);
    setSearchResults([]);
  };

  if (!MAPBOX_API_KEY) {
    return (
      <div className="flex h-full flex-col">
        <header className="flex h-16 shrink-0 items-center border-b px-6">
          <h1 className="font-headline text-2xl font-semibold text-primary">Discover</h1>
        </header>
        <div className="flex flex-1 items-center justify-center bg-background/80">
          <p className="text-muted-foreground">Mapbox API Key not found. Please add NEXT_PUBLIC_MAPBOX_API_KEY to your .env file to enable search.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-16 shrink-0 items-center border-b px-6">
        <h1 className="font-headline text-2xl font-semibold text-primary">Discover</h1>
      </header>
      <div className="flex-1 bg-background/80 p-4">
        <div className="relative mx-auto max-w-md">
          <Input
            type="search"
            placeholder="Search for places near you..."
            className="w-full rounded-full border-2 border-border bg-background/80 py-6 pl-12 shadow-lg backdrop-blur-sm"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              handleSearch(e.target.value);
            }}
          />
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
              onClick={() => {
                setSearchQuery("");
                setSearchResults([]);
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
          {(isSearching || searchResults.length > 0) && (
            <Card className="absolute top-full mt-2 w-full max-h-64 overflow-hidden">
              <ScrollArea className="max-h-64">
                <CardContent className="p-2">
                  {isSearching &&
                    Array.from({ length: 3 }).map((_, i) => (
                      <Skeleton key={i} className="h-10 w-full my-1" />
                    ))}
                  {!isSearching &&
                    searchResults.map((feature) => (
                      <button
                        key={feature.id}
                        onClick={() => handleResultClick(feature)}
                        className="w-full text-left p-2 rounded-md hover:bg-secondary"
                      >
                        <p className="font-medium">{feature.text}</p>
                        <p className="text-sm text-muted-foreground">
                          {feature.place_name}
                        </p>
                      </button>
                    ))}
                </CardContent>
              </ScrollArea>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
