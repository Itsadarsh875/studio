"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import { useEffect } from "react";

type MapboxFeature = {
  id: string;
  center: [number, number]; // [longitude, latitude]
  place_name: string;
  text: string;
};

interface DiscoverMapProps {
  center: LatLngExpression;
  zoom: number;
  selectedPlace: MapboxFeature | null;
}

// A helper component to update the map's view programmatically
function MapUpdater({
  center,
  zoom,
}: {
  center: LatLngExpression;
  zoom: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function DiscoverMap({
  center,
  zoom,
  selectedPlace,
}: DiscoverMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom={true}
      className="h-full w-full"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {selectedPlace && (
        <Marker
          position={[selectedPlace.center[1], selectedPlace.center[0]]}
        >
          <Popup>{selectedPlace.place_name}</Popup>
        </Marker>
      )}
      <MapUpdater center={center} zoom={zoom} />
    </MapContainer>
  );
}
