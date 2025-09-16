"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";

type MapboxFeature = {
  id: string;
  center: [number, number]; // [longitude, latitude]
  place_name: string;
  text: string;
};

type ViewState = {
  longitude: number;
  latitude: number;
  zoom: number;
};

interface DiscoverMapProps {
  viewState: ViewState;
  onViewStateChange: (viewState: ViewState) => void;
  selectedPlace: MapboxFeature | null;
}

// A helper component to update the map's view programmatically
function MapUpdater({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export default function DiscoverMap({
  viewState,
  onViewStateChange,
  selectedPlace,
}: DiscoverMapProps) {
  const handleMapMove = (event: { target: LeafletMap }) => {
    const map = event.target;
    const newCenter = map.getCenter();
    onViewStateChange({
      latitude: newCenter.lat,
      longitude: newCenter.lng,
      zoom: map.getZoom(),
    });
  };

  const mapCenter: [number, number] = [
    viewState.latitude,
    viewState.longitude,
  ];

  return (
    <MapContainer
      center={mapCenter}
      zoom={viewState.zoom}
      scrollWheelZoom={true}
      className="h-full w-full"
      onMove={handleMapMove}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {selectedPlace && (
        <>
          <Marker
            position={[selectedPlace.center[1], selectedPlace.center[0]]}
          >
            <Popup>{selectedPlace.place_name}</Popup>
          </Marker>
          <MapUpdater
            center={[selectedPlace.center[1], selectedPlace.center[0]]}
            zoom={viewState.zoom}
          />
        </>
      )}
    </MapContainer>
  );
}
