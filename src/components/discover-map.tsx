"use client";

import { useState } from "react";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from "@vis.gl/react-google-maps";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "./ui/button";

const locations = [
  { lat: 19.0760, lng: 72.8777, name: "Street Food Tour", details: "Explore the best street food Mumbai has to offer!" },
  { lat: 19.0790, lng: 72.8850, name: "Local Market Deals", details: "Get exclusive discounts at nearby markets." },
  { lat: 19.0728, lng: 72.8826, name: "Movie Ticket Booking", details: "Book tickets for the latest blockbusters." },
  { lat: 19.0640, lng: 72.8655, name: "Gaming Zone", details: "Challenge your friends at the new gaming arcade." },
];

export function DiscoverMap({ apiKey }: { apiKey: string }) {
  const [selectedPlace, setSelectedPlace] = useState<{ lat: number; lng: number; name: string, details: string} | null>(null);

  return (
    <APIProvider apiKey={apiKey}>
      <div className="relative h-full w-full">
        <div className="absolute top-0 left-0 z-10 w-full p-4">
            <div className="relative mx-auto max-w-md">
                <Input
                    type="search"
                    placeholder="Search for mini-apps near you..."
                    className="w-full rounded-full border-2 border-border bg-background/80 py-6 pl-12 shadow-lg backdrop-blur-sm"
                />
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            </div>
        </div>
        <Map
          defaultCenter={{ lat: 19.0760, lng: 72.8777 }}
          defaultZoom={13}
          mapId="sonicchat_discover_map"
          disableDefaultUI={true}
          gestureHandling="greedy"
        >
          {locations.map((loc, index) => (
            <AdvancedMarker
              key={index}
              position={loc}
              onClick={() => setSelectedPlace(loc)}
            >
                <Pin 
                    background={"hsl(var(--primary))"} 
                    borderColor={"hsl(var(--primary))"} 
                    glyphColor={"hsl(var(--primary-foreground))"}
                />
            </AdvancedMarker>
          ))}

          {selectedPlace && (
            <InfoWindow
              position={selectedPlace}
              onCloseClick={() => setSelectedPlace(null)}
              pixelOffset={[0, -40]}
            >
              <div className="p-2">
                <h3 className="font-semibold text-primary">{selectedPlace.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedPlace.details}</p>
                <Button size="sm" className="mt-2 w-full">Explore</Button>
              </div>
            </InfoWindow>
          )}
        </Map>
      </div>
    </APIProvider>
  );
}
