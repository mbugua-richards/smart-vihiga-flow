import { useEffect, useRef } from "react";
import L, { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { BinLocation } from "@/data/mockData";

interface WasteMapProps {
  bins: BinLocation[];
}

export const WasteMap = ({ bins }: WasteMapProps) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  // Helpers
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

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map only once
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current, {
        center: [-0.0685, 34.7225],
        zoom: 14,
        scrollWheelZoom: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(mapRef.current);
    }

    const map = mapRef.current;

    // Clear previous layers group if any
    const layerGroup = L.layerGroup().addTo(map);

    // Add circles for each bin
    bins.forEach((bin) => {
      const color = getBinColor(bin.fill_level);
      const circle = L.circle([bin.location.lat, bin.location.lng], {
        radius: 50,
        color,
        fillColor: color,
        fillOpacity: 0.5,
        weight: 2,
      }).addTo(layerGroup);

      const popupHtml = `
        <div style="min-width: 200px;">
          <h3 style="margin:0 0 6px 0; font-weight:700; color: hsl(var(--foreground));">${bin.bin_id}</h3>
          <div style="font-size: 12px; line-height: 1.4; color: hsl(var(--foreground));">
            <div><span style="font-weight:600;">Ward:</span> ${bin.ward}</div>
            <div><span style="font-weight:600;">Fill Level:</span> ${bin.fill_level}%</div>
            <div><span style="font-weight:600;">Status:</span> ${getBinStatus(bin.fill_level)}</div>
            <div><span style="font-weight:600;">Capacity:</span> ${bin.capacity}</div>
            <div><span style="font-weight:600;">Battery:</span> ${bin.battery_level}%</div>
            <div><span style="font-weight:600;">Signal:</span> ${bin.signal_strength}</div>
          </div>
        </div>
      `;

      circle.bindPopup(popupHtml);
    });

    // Fit bounds if bins available
    if (bins.length > 0) {
      const bounds = L.latLngBounds(bins.map((b) => [b.location.lat, b.location.lng] as [number, number]));
      map.fitBounds(bounds, { padding: [20, 20] });
    }

    // Cleanup function removes this layerGroup but keeps map instance
    return () => {
      map.removeLayer(layerGroup);
    };
  }, [bins]);

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-[var(--shadow-elevated)]">
      <div ref={mapContainerRef} className="h-full w-full" />
    </div>
  );
};
