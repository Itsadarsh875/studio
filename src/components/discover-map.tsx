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
import { Heart, Search } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "./ui/card";

type Location = {
  lat: number;
  lng: number;
  name: string;
  details: string;
};

const allPlaces: Location[] = [
  { lat: 19.0760, lng: 72.8777, name: "Street Food Tour", details: "Explore the best street food Mumbai has to offer!" },
  { lat: 19.0790, lng: 72.8850, name: "Local Market Deals", details: "Get exclusive discounts at nearby markets." },
  { lat: 19.0728, lng: 72.8826, name: "Movie Ticket Booking", details: "Book tickets for the latest blockbusters." },
  { lat: 19.0640, lng: 72.8655, name: "Gaming Zone", details: "Challenge your friends at the new gaming arcade." },
];

export function DiscoverMap({ apiKey }: { apiKey: string }) {
  const [selectedPlace, setSelectedPlace] = useState<Location | null>(null);
  const [myPlaces, setMyPlaces] = useState<Location[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "myPlaces">("all");

  const isPlaceSaved = (place: Location) => {
    return myPlaces.some(p => p.lat === place.lat && p.lng === place.lng);
  }

  const handleSavePlace = (place: Location) => {
    if (isPlaceSaved(place)) {
        setMyPlaces(myPlaces.filter(p => p.lat !== place.lat || p.lng !== place.lng));
    } else {
        setMyPlaces([...myPlaces, place]);
    }
  }

  const locationsToShow = activeTab === "all" ? allPlaces : myPlaces;

  return (
    <APIProvider apiKey={apiKey}>
      <div className="relative h-full w-full">
        <div className="absolute top-0 left-0 z-10 w-full p-4 space-y-2">
            <div className="relative mx-auto max-w-md">
                <Input
                    type="search"
                    placeholder="Search for mini-apps near you..."
                    className="w-full rounded-full border-2 border-border bg-background/80 py-6 pl-12 shadow-lg backdrop-blur-sm"
                />
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            </div>
             <div className="flex justify-center">
                <div className="flex space-x-1 rounded-full bg-background/80 p-1 shadow-lg backdrop-blur-sm">
                    <Button 
                        variant={activeTab === 'all' ? 'secondary': 'ghost'} 
                        className="rounded-full"
                        onClick={() => setActiveTab('all')}>
                        All Places
                    </Button>
                    <Button 
                        variant={activeTab === 'myPlaces' ? 'secondary': 'ghost'} 
                        className="rounded-full"
                        onClick={() => setActiveTab('myPlaces')}>
                        My Places
                    </Button>
                </div>
            </div>
        </div>
        <Map
          defaultCenter={{ lat: 19.0760, lng: 72.8777 }}
          defaultZoom={13}
          mapId="sonicchat_discover_map"
          disableDefaultUI={true}
          gestureHandling="greedy"
          onClick={() => setSelectedPlace(null)}
        >
          {locationsToShow.map((loc, index) => (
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
              <div className="p-1 max-w-xs">
                <h3 className="font-semibold text-primary">{selectedPlace.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedPlace.details}</p>
                <div className="flex gap-2 mt-2">
                    <Button size="sm" className="w-full">Explore</Button>
                    <Button size="icon" variant="outline" onClick={() => handleSavePlace(selectedPlace)}>
                        <Heart className={cn("h-4 w-4", isPlaceSaved(selectedPlace) ? 'fill-red-500 text-red-500' : '')} />
                    </Button>
                </div>
              </div>
            </InfoWindow>
          )}
        </Map>
         {activeTab === 'myPlaces' && myPlaces.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/50">
            <Card className="max-w-sm text-center">
              <CardContent className="p-6">
                <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">No Saved Places</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Click the heart icon on any location to save it to your list.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </APIProvider>
  );
}
