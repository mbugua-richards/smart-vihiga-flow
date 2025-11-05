import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import { Icon } from "leaflet";
import "leaflet/dist/leaflet.css";
import { BinLocation } from "@/data/mockData";

// Fix for default marker icons in React-Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// @ts-ignore
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface WasteMapProps {
  bins: BinLocation[];
}

export const WasteMap = ({ bins }: WasteMapProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getBinColor = (fillLevel: number) => {
    if (fillLevel >= 85) return "#ef4444"; // red
    if (fillLevel >= 60) return "#f59e0b"; // amber
    return "#22c55e"; // green
  };

  const getBinStatus = (fillLevel: number) => {
    if (fillLevel >= 85) return "Critical";
    if (fillLevel >= 60) return "Warning";
    return "Normal";
  };

  if (!mounted) {
    return (
      <div className="h-full w-full bg-muted animate-pulse rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    );
  }

  const center: [number, number] = [-0.0685, 34.7225];

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-[var(--shadow-elevated)]">
      <MapContainer
        center={center}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {bins.map((bin) => {
          const color = getBinColor(bin.fill_level);
          return (
            <Circle
              key={bin.bin_id}
              center={[bin.location.lat, bin.location.lng]}
              radius={50}
              pathOptions={{
                color: color,
                fillColor: color,
                fillOpacity: 0.5,
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-bold text-foreground mb-2">{bin.bin_id}</h3>
                  <div className="space-y-1 text-sm">
                    <p className="text-foreground"><span className="font-medium">Ward:</span> {bin.ward}</p>
                    <p className="text-foreground"><span className="font-medium">Fill Level:</span> {bin.fill_level}%</p>
                    <p className="text-foreground"><span className="font-medium">Status:</span> {getBinStatus(bin.fill_level)}</p>
                    <p className="text-foreground"><span className="font-medium">Capacity:</span> {bin.capacity}</p>
                    <p className="text-foreground"><span className="font-medium">Battery:</span> {bin.battery_level}%</p>
                    <p className="text-foreground"><span className="font-medium">Signal:</span> {bin.signal_strength}</p>
                  </div>
                </div>
              </Popup>
            </Circle>
          );
        })}
      </MapContainer>
    </div>
  );
};
