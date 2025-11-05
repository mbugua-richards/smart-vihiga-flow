import { useEffect, useRef } from "react";
import L, { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { BinLocation } from "@/data/mockData";
import { Signal, BatteryCharging } from "lucide-react";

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

  // Add color helpers
  const getSignalColor = (strength: string) => {
    if (strength === "good") return "#22c55e"; // green
    if (strength === "fair") return "#f59e0b"; // amber
    return "#ef4444"; // red
  };
  const getSignalIcon = (strength: string) => {
    return `<svg width="16" height="16" style="vertical-align:middle;" fill="${getSignalColor(strength)}"><rect width="6" height="10" y="4" x="1" rx="2"/><rect width="6" height="16" x="9" rx="2"/></svg>`;
  };
  const getBatteryColor = (level: number) => {
    if (level >= 80) return "#22c55e"; // green
    if (level >= 50) return "#f59e0b"; // amber
    return "#ef4444"; // red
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
        <div style="min-width: 220px;">
          <h3 style="margin:0 0 6px 0; font-weight:700; color: hsl(var(--foreground));">${bin.bin_id}</h3>
          <div style="font-size: 12px; line-height: 1.4; color: hsl(var(--foreground));">
            <div><span style="font-weight:600;">Ward:</span> ${bin.ward}</div>
            <div><span style="font-weight:600;">Fill Level:</span> <span style="color:${getBinColor(bin.fill_level)};font-weight:600;">${bin.fill_level}%</span> (${getBinStatus(bin.fill_level)})</div>
            <div><span style="font-weight:600;">Capacity:</span> ${bin.capacity}</div>
            <div><span style="font-weight:600;">Battery:</span> <span style="color:${getBatteryColor(bin.battery_level)};">${bin.battery_level}%</span></div>
            <div><span style="font-weight:600;">Signal:</span> <span style="vertical-align:middle;">${getSignalIcon(bin.signal_strength)}</span> ${bin.signal_strength.charAt(0).toUpperCase() + bin.signal_strength.slice(1)}</div>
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
