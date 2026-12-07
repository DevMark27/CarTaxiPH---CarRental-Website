"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type * as LeafletNamespace from "leaflet";

type LatLng = { lat: number; lng: number; label: string };

const KNOWN_PH_LOCATIONS: Record<string, [number, number]> = {
  "naia terminal 1": [14.5086, 121.0014],
  "naia terminal 2": [14.5138, 121.0049],
  "naia terminal 3": [14.5197, 121.0195],
  "makati / bgc": [14.5547, 121.0244],
  makati: [14.5547, 121.0244],
  bgc: [14.5508, 121.0498],
  "quezon city": [14.676, 121.0437],
  "pasay office": [14.5378, 121.0014],
  pasay: [14.5378, 121.0014],
  "pasay city": [14.5378, 121.0014],
  "mactan-cebu international airport": [10.3075, 123.9794],
  cebu: [10.3157, 123.8854],
  "clark international airport": [15.186, 120.56],
  clark: [15.186, 120.56],
  manila: [14.5995, 120.9842],
  "metro manila": [14.5995, 120.9842],
  pampanga: [15.0286, 120.6898],
  "san fernando, pampanga": [15.0286, 120.6898],
  "san fernando": [15.0286, 120.6898],
  "angeles city": [15.145, 120.5887],
  angeles: [15.145, 120.5887],
  baguio: [16.4023, 120.596],
  "baguio city": [16.4023, 120.596],
  tagaytay: [14.1153, 120.9621],
  "tagaytay city": [14.1153, 120.9621],
  batangas: [13.7565, 121.0583],
  "batangas city": [13.7565, 121.0583],
  "laiya, batangas": [13.6819, 121.3948],
  subic: [14.8294, 120.2828],
  bulacan: [14.8527, 120.816],
  cavite: [14.4624, 120.9645],
  laguna: [14.3122, 121.1114],
};

const geocodeCache = new Map<string, LatLng | null>();

async function resolveLocation(query: string, signal: AbortSignal): Promise<LatLng | null> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return null;

  const key = trimmed.toLowerCase();
  const known = KNOWN_PH_LOCATIONS[key];
  if (known) {
    return { lat: known[0], lng: known[1], label: trimmed };
  }

  if (geocodeCache.has(key)) {
    return geocodeCache.get(key) ?? null;
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=ph&limit=1&q=${encodeURIComponent(
      trimmed,
    )}`;
    const res = await fetch(url, {
      signal,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ lat?: string; lon?: string }>;
    const first = data[0];
    if (!first?.lat || !first?.lon) {
      geocodeCache.set(key, null);
      return null;
    }
    const coords: LatLng = {
      lat: Number.parseFloat(first.lat),
      lng: Number.parseFloat(first.lon),
      label: trimmed,
    };
    geocodeCache.set(key, coords);
    return coords;
  } catch {
    return null;
  }
}

function formatDuration(seconds: number): string {
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `~${Math.max(1, mins)} min`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `~${hrs} hr ${rem} min` : `~${hrs} hr`;
}

function createPickupCarIcon(L: typeof LeafletNamespace) {
  return L.divIcon({
    className: "cartaxi-pickup-car-pin",
    html: `<div style="position:relative;width:40px;height:40px;display:flex;align-items:center;justify-content:center;">
      <div style="width:36px;height:36px;border-radius:999px;background:#171717;border:2.5px solid #FFFFFF;box-shadow:0 6px 16px rgba(0,0,0,0.34);display:flex;align-items:center;justify-content:center;">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 17h14v-5l-2.2-5.2A2 2 0 0 0 15 5.5H9a2 2 0 0 0-1.8 1.3L5 12v5z" />
          <circle cx="7.5" cy="17.5" r="1.5" fill="#FFFFFF" />
          <circle cx="16.5" cy="17.5" r="1.5" fill="#FFFFFF" />
          <path d="M5 12h14" />
        </svg>
      </div>
    </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -18],
  });
}

function createDropoffRedPinIcon(L: typeof LeafletNamespace) {
  return L.divIcon({
    className: "cartaxi-dropoff-red-pin",
    html: `<div style="width:32px;height:40px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 5px 10px rgba(0,0,0,0.32));">
      <svg width="30" height="38" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 1C6.477 1 2 5.477 2 11c0 7.5 10 18 10 18s10-10.5 10-18c0-5.523-4.477-10-10-10Z" fill="#D71920" stroke="#FFFFFF" stroke-width="1.75"/>
        <circle cx="12" cy="11" r="4" fill="#FFFFFF"/>
      </svg>
    </div>`,
    iconSize: [32, 40],
    iconAnchor: [16, 38],
    popupAnchor: [0, -34],
  });
}

export function RouteMap({
  pickup,
  dropoff,
}: {
  pickup: string;
  dropoff: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletNamespace.Map | null>(null);
  const layerGroupRef = useRef<LeafletNamespace.LayerGroup | null>(null);
  const leafletRef = useRef<typeof LeafletNamespace | null>(null);
  const lastBoundsRef = useRef<LeafletNamespace.LatLngBounds | null>(null);

  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "partial" | "error">("idle");
  const [routeMeta, setRouteMeta] = useState<{ distanceKm: string; duration: string } | null>(null);
  const [mapInitialized, setMapInitialized] = useState(false);

  // Initialize Leaflet map once on mount
  useEffect(() => {
    let mounted = true;

    async function init() {
      if (!containerRef.current || mapRef.current) return;
      const L = await import("leaflet");
      if (!mounted || !containerRef.current) return;

      leafletRef.current = L;
      const map = L.map(containerRef.current, {
        center: [14.5547, 121.0244],
        zoom: 11,
        scrollWheelZoom: false,
        zoomControl: false,
      });

      L.control.zoom({ position: "bottomright" }).addTo(map);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const group = L.layerGroup().addTo(map);
      mapRef.current = map;
      layerGroupRef.current = group;
      setMapInitialized(true);
    }

    init();

    return () => {
      mounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerGroupRef.current = null;
      }
    };
  }, []);

  // Update markers & OSRM driving route whenever pickup or dropoff changes
  useEffect(() => {
    if (!mapInitialized || !mapRef.current || !layerGroupRef.current || !leafletRef.current) {
      return;
    }

    const cleanPickup = pickup.trim();
    const cleanDropoff = dropoff.trim();

    if (!cleanPickup && !cleanDropoff) {
      layerGroupRef.current.clearLayers();
      lastBoundsRef.current = null;
      mapRef.current.setView([14.5547, 121.0244], 11);
      setRouteMeta(null);
      setStatus("idle");
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      const L = leafletRef.current;
      const map = mapRef.current;
      const group = layerGroupRef.current;
      if (!L || !map || !group) return;

      setStatus("loading");
      setRouteMeta(null);

      const [pickupPt, dropoffPt] = await Promise.all([
        cleanPickup ? resolveLocation(cleanPickup, controller.signal) : Promise.resolve(null),
        cleanDropoff ? resolveLocation(cleanDropoff, controller.signal) : Promise.resolve(null),
      ]);

      if (controller.signal.aborted) return;

      group.clearLayers();
      lastBoundsRef.current = null;

      if (!pickupPt && !dropoffPt) {
        setStatus("error");
        return;
      }

      const boundsPoints: [number, number][] = [];

      if (pickupPt) {
        boundsPoints.push([pickupPt.lat, pickupPt.lng]);
        L.marker([pickupPt.lat, pickupPt.lng], {
          icon: createPickupCarIcon(L),
        })
          .bindPopup(`<strong>Pick-up:</strong> ${pickupPt.label}`)
          .addTo(group);
      }

      if (dropoffPt) {
        boundsPoints.push([dropoffPt.lat, dropoffPt.lng]);
        L.marker([dropoffPt.lat, dropoffPt.lng], {
          icon: createDropoffRedPinIcon(L),
        })
          .bindPopup(`<strong>Drop-off:</strong> ${dropoffPt.label}`)
          .addTo(group);
      }

      if (pickupPt && dropoffPt) {
        const sameSpot =
          Math.abs(pickupPt.lat - dropoffPt.lat) < 0.0005 &&
          Math.abs(pickupPt.lng - dropoffPt.lng) < 0.0005;

        if (sameSpot) {
          map.setView([pickupPt.lat, pickupPt.lng], 14);
          setRouteMeta({ distanceKm: "0.0 km", duration: "Same location" });
          setStatus("ready");
          return;
        }

        try {
          const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${pickupPt.lng},${pickupPt.lat};${dropoffPt.lng},${dropoffPt.lat}?overview=full&geometries=geojson`;
          const res = await fetch(osrmUrl, { signal: controller.signal });
          if (res.ok) {
            const json = (await res.json()) as {
              code?: string;
              routes?: Array<{
                distance: number;
                duration: number;
                geometry?: { coordinates?: Array<[number, number]> };
              }>;
            };
            const route = json.routes?.[0];
            const coords = route?.geometry?.coordinates;

            if (json.code === "Ok" && route && Array.isArray(coords) && coords.length > 0) {
              const latLngs = coords.map(([lng, lat]) => [lat, lng] as [number, number]);

              L.polyline(latLngs, {
                color: "#171717",
                weight: 7,
                opacity: 0.22,
                lineCap: "round",
                lineJoin: "round",
              }).addTo(group);

              const routeLine = L.polyline(latLngs, {
                color: "#D71920",
                weight: 4.5,
                opacity: 0.95,
                lineCap: "round",
                lineJoin: "round",
              }).addTo(group);

              const bounds = routeLine.getBounds();
              lastBoundsRef.current = bounds;
              map.fitBounds(bounds, { padding: [48, 48], maxZoom: 14 });
              setRouteMeta({
                distanceKm: `${(route.distance / 1000).toFixed(1)} km`,
                duration: formatDuration(route.duration),
              });
              setStatus("ready");
              return;
            }
          }
        } catch {
          if (controller.signal.aborted) return;
        }

        const fallbackLine = L.polyline(boundsPoints, {
          color: "#D71920",
          weight: 3,
          dashArray: "6 6",
          opacity: 0.85,
        }).addTo(group);
        const bounds = fallbackLine.getBounds();
        lastBoundsRef.current = bounds;
        map.fitBounds(bounds, { padding: [48, 48], maxZoom: 13 });
        setStatus("ready");
        return;
      }

      if (boundsPoints.length === 1) {
        map.setView(boundsPoints[0], 13);
        setStatus("partial");
      }
    }, 450);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [pickup, dropoff, mapInitialized]);

  function handleRecenter() {
    if (mapRef.current && lastBoundsRef.current) {
      mapRef.current.fitBounds(lastBoundsRef.current, { padding: [48, 48], maxZoom: 14 });
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] shadow-xs">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E5] bg-[#171717] px-4 py-3 text-xs text-[#FFFFFF]">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#D71920]" aria-hidden="true" />
          <span className="font-semibold tracking-wide">Trip Route Preview</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {status === "loading" && (
            <span className="rounded-full bg-[#FFFFFF]/10 px-3 py-1 text-[11px] font-medium text-[#FFFFFF]/85">
              Finding route...
            </span>
          )}
          {status === "error" && (
            <span className="rounded-full bg-[#D71920]/20 px-3 py-1 text-[11px] font-medium text-[#FFFFFF]">
              Location not found — try a city or landmark
            </span>
          )}
          {status === "ready" && routeMeta && (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D71920] px-3 py-1 text-[11px] font-semibold text-[#FFFFFF]">
                <span>{routeMeta.distanceKm}</span>
                <span aria-hidden="true">·</span>
                <span>{routeMeta.duration}</span>
              </span>
              {lastBoundsRef.current && (
                <button
                  type="button"
                  onClick={handleRecenter}
                  className="rounded-full border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-2.5 py-1 text-[11px] font-medium text-[#FFFFFF] transition hover:bg-[#FFFFFF]/20"
                >
                  Fit Route
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className="relative">
        <div
          ref={containerRef}
          className="relative z-0 h-64 w-full bg-[#F5F5F5] sm:h-72"
          aria-label="Interactive pickup to drop-off driving route map"
        />

        {(status === "idle" || status === "partial") && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-[400] flex justify-center px-4">
            <div className="rounded-full border border-[#171717]/15 bg-[#FFFFFF]/95 px-4 py-1.5 text-center text-xs font-medium text-[#171717] shadow-md backdrop-blur-xs">
              {status === "idle"
                ? "Enter your pick-up and drop-off locations above to preview the driving route"
                : "Now enter your other location to draw the full driving route"}
            </div>
          </div>
        )}
      </div>

      {/* Friendly Legend Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E5] bg-[#FAFAFA] px-4 py-2.5 text-[11px] text-[#525252]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#171717]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#171717] text-[#FFFFFF]">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 17h14v-5l-2.2-5.2A2 2 0 0 0 15 5.5H9a2 2 0 0 0-1.8 1.3L5 12v5z" />
                <path d="M5 12h14" />
              </svg>
            </span>
            Pick-up (Car)
          </span>

          <span className="inline-flex items-center gap-1.5 font-medium text-[#171717]">
            <span className="inline-flex h-5 w-5 items-center justify-center">
              <svg width="14" height="17" viewBox="0 0 24 30" fill="none" aria-hidden="true">
                <path d="M12 1C6.477 1 2 5.477 2 11c0 7.5 10 18 10 18s10-10.5 10-18c0-5.523-4.477-10-10-10Z" fill="#D71920" />
                <circle cx="12" cy="11" r="4" fill="#FFFFFF" />
              </svg>
            </span>
            Drop-off (Pin)
          </span>

          <span className="inline-flex items-center gap-1.5 font-medium text-[#171717]">
            <span className="inline-block h-1 w-4 rounded-full bg-[#D71920]" aria-hidden="true" />
            Driving Route
          </span>
        </div>

        <span className="text-[11px] text-[#737373]">Drag or zoom to explore</span>
      </div>
    </div>
  );
}
