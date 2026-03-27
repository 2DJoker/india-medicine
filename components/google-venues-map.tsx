"use client";

import { useEffect, useRef, useState } from "react";
import type { Venue } from "@/data/forum-data";

type GoogleMapsWindow = Window & {
  google?: {
    maps: {
      Map: new (
        element: HTMLElement,
        options: {
          center: { lat: number; lng: number };
          zoom: number;
          mapTypeControl?: boolean;
          streetViewControl?: boolean;
          fullscreenControl?: boolean;
        }
      ) => unknown;
      Marker: new (options: {
        position: { lat: number; lng: number };
        map: unknown;
        title: string;
      }) => {
        addListener: (event: string, cb: () => void) => void;
      };
      InfoWindow: new (options: { content: string }) => {
        open: (options: { map: unknown; anchor: unknown }) => void;
      };
    };
  };
  __bricsMapLoaded?: boolean;
};

declare global {
  interface Window {
    __bricsMapLoaded?: boolean;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function GoogleVenuesMap({ venues }: { venues: Venue[] }) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!mapRef.current) return;

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      setError("Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env.local to enable Google Maps API.");
      return;
    }

    const initMap = (): void => {
      const w = window as GoogleMapsWindow;
      if (!w.google?.maps || !mapRef.current) {
        setError("Google Maps API did not load. Please reload the page.");
        return;
      }

      const maps = w.google.maps;
      const map = new maps.Map(mapRef.current, {
        center: { lat: 22.9734, lng: 78.6569 },
        zoom: 4,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false
      });

      venues.forEach((venue) => {
        const marker = new maps.Marker({
          position: { lat: venue.lat, lng: venue.lng },
          map,
          title: `${venue.city}: ${venue.name}`
        });

        const info = new maps.InfoWindow({
          content: `<div style="font-family:Segoe UI,Arial,sans-serif;line-height:1.35"><strong>${escapeHtml(
            venue.name
          )}</strong><br/>${escapeHtml(venue.city)}<br/>${escapeHtml(venue.address)}</div>`
        });

        marker.addListener("click", () => {
          info.open({ map, anchor: marker });
        });
      });
    };

    const w = window as GoogleMapsWindow;
    if (w.google?.maps) {
      initMap();
      return;
    }

    const scriptId = "google-maps-script";
    const existingScript = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (existingScript) {
      existingScript.addEventListener("load", initMap);
      return () => existingScript.removeEventListener("load", initMap);
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = initMap;
    script.onerror = () => {
      setError("Failed to load Google Maps script.");
    };

    document.head.appendChild(script);

    return () => {
      script.onload = null;
      script.onerror = null;
    };
  }, [venues]);

  return (
    <div className="google-map-wrap">
      <div ref={mapRef} className="google-map-canvas" aria-label="Google map with event locations" />
      {error ? <p className="map-error">{error}</p> : null}
    </div>
  );
}
