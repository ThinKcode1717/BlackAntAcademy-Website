"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { Bike, Car, Compass, Loader2, MapPin, Navigation, RotateCcw } from "lucide-react";
import { useLang } from "@/i18n/lang-context";
import { SITE } from "@/content/site";

const MARKER_ICON = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const USER_ICON = L.divIcon({
  className: "",
  html: `<div style="width:18px;height:18px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.5);box-sizing:border-box"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

type Coords = { lat: number; lng: number };
type Status =
  | "idle"
  | "locating"
  | "routing"
  | "ready"
  | "geo-error"
  | "route-error"
  | "provider-error"
  | "unsupported";

type VehicleMode = "car" | "motorcycle";

type ValhallaResponse = {
  trip?: {
    summary?: { length: number; time: number };
    legs?: { shape?: string }[];
  };
};

/** Decode a Valhalla/OSRM polyline (precision 6) into Leaflet [lat, lng] pairs. */
function decodePolyline(encoded: string, precision = 6): [number, number][] {
  const factor = 10 ** precision;
  const coords: [number, number][] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;
  while (index < encoded.length) {
    let result = 0;
    let shift = 0;
    let byte: number;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    lat += result & 1 ? ~(result >> 1) : result >> 1;

    result = 0;
    shift = 0;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    lng += result & 1 ? ~(result >> 1) : result >> 1;

    coords.push([lat / factor, lng / factor]);
  }
  return coords;
}

export default function SiteMap({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const { lang } = useLang();
  const [status, setStatus] = useState<Status>("idle");
  const [origin, setOrigin] = useState<Coords | null>(null);
  const [summary, setSummary] = useState<{ km: number; minutes: number } | null>(null);
  const [mode, setMode] = useState<VehicleMode>("car");
  const modeRef = useRef<VehicleMode>("car");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: [SITE.map.lat, SITE.map.lng],
      zoom: SITE.map.zoom,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.marker([SITE.map.lat, SITE.map.lng], { icon: MARKER_ICON })
      .addTo(map)
      .bindPopup(`<strong>${SITE.name}</strong><br/>${SITE.address.id}`);

    routeLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const timer = window.setTimeout(() => map.invalidateSize(), 120);
    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      routeLayerRef.current = null;
    };
  }, []);

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return lang === "id" ? `${minutes} menit` : `${minutes} min`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return lang === "id" ? `${h} jam ${m} menit` : `${h} hr ${m} min`;
  };

  const fetchRoute = async (o: Coords, vehicleMode: VehicleMode) => {
    const map = mapRef.current;
    const layer = routeLayerRef.current;
    if (!map || !layer) {
      setStatus("route-error");
      return;
    }

    setStatus("routing");
    setSummary(null);
    layer.clearLayers();
    L.marker([o.lat, o.lng], { icon: USER_ICON })
      .addTo(layer)
      .bindPopup(lang === "id" ? "Lokasi kamu" : "Your location");

    // Distinguish "provider trouble" (network/HTTP/timeout) from "no route
    // exists for this vehicle" so the UI can advise the right fallback.
    let failure: "provider" | "noroute" = "provider";
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("https://valhalla1.openstreetmap.de/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locations: [
            { lat: o.lat, lon: o.lng },
            { lat: SITE.map.lat, lon: SITE.map.lng },
          ],
          costing: vehicleMode === "motorcycle" ? "motorcycle" : "auto",
          directions_options: { units: "kilometers" },
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as ValhallaResponse;
      const routeSummary = data.trip?.summary;
      const shape = data.trip?.legs?.[0]?.shape;
      if (!routeSummary || !shape) {
        failure = "noroute";
        throw new Error("no route");
      }

      const coords = decodePolyline(shape, 6);
      if (coords.length < 2) {
        failure = "noroute";
        throw new Error("empty geometry");
      }

      L.polyline(coords, { color: "#ffffff", weight: 8, opacity: 0.9 }).addTo(layer);
      const line = L.polyline(coords, {
        color: "#E31B23",
        weight: 5,
        opacity: 0.95,
      }).addTo(layer);
      map.fitBounds(line.getBounds(), { padding: [40, 40] });

      setSummary({
        km: routeSummary.length,
        minutes: Math.max(1, Math.round(routeSummary.time / 60)),
      });
      setStatus("ready");
    } catch {
      const bounds = L.latLngBounds([
        [o.lat, o.lng],
        [SITE.map.lat, SITE.map.lng],
      ]);
      map.fitBounds(bounds, { padding: [40, 40] });
      setStatus(failure === "provider" ? "provider-error" : "route-error");
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleModeChange = (next: VehicleMode) => {
    setMode(next);
    modeRef.current = next;
    if (origin && status !== "locating" && status !== "routing") {
      void fetchRoute(origin, next);
    }
  };

  const locate = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setStatus("unsupported");
      return;
    }
    setStatus("locating");
    setSummary(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const o: Coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setOrigin(o);
        void fetchRoute(o, modeRef.current);
      },
      () => setStatus("geo-error"),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  };

  const resetRoute = () => {
    const map = mapRef.current;
    const layer = routeLayerRef.current;
    if (layer) layer.clearLayers();
    if (map) {
      map.setView([SITE.map.lat, SITE.map.lng], SITE.map.zoom);
      map.invalidateSize();
    }
    setOrigin(null);
    setSummary(null);
    setStatus("idle");
  };

  const gmapsUrl = origin
    ? `https://www.google.com/maps/dir/?api=1&origin=${origin.lat.toFixed(6)},${origin.lng.toFixed(6)}&destination=${SITE.map.lat},${SITE.map.lng}&travelmode=driving`
    : SITE.map.googleMapsUrl;

  const busy = status === "locating" || status === "routing";

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="h-[360px] w-full sm:h-[440px]"
        role="application"
        aria-label="Black Ant Academy location map"
      />

      <div className="border-t border-border bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary-muted/50">
              <Navigation className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-foreground">
                {lang === "id" ? "Rute ke Black Ant Academy" : "Route to Black Ant Academy"}
              </h3>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-muted">
                {lang === "id"
                  ? "Pilih mobil atau sepeda motor dulu, lalu izinkan lokasi — rute langsung digambar di peta (OpenStreetMap)."
                  : "Pick car or motorcycle first, then allow location — the route is drawn right on the map (OpenStreetMap)."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center rounded-md border border-border bg-background p-1"
              role="radiogroup"
              aria-label={lang === "id" ? "Jenis kendaraan" : "Vehicle type"}
            >
              <button
                type="button"
                role="radio"
                aria-checked={mode === "car"}
                onClick={() => handleModeChange("car")}
                disabled={busy}
                className={
                  mode === "car"
                    ? "inline-flex min-h-9 items-center gap-2 rounded px-3 text-xs font-bold uppercase tracking-[0.08em] bg-primary text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                    : "inline-flex min-h-9 items-center gap-2 rounded px-3 text-xs font-bold uppercase tracking-[0.08em] text-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                }
              >
                <Car className="h-4 w-4" aria-hidden="true" />
                {lang === "id" ? "Mobil" : "Car"}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={mode === "motorcycle"}
                onClick={() => handleModeChange("motorcycle")}
                disabled={busy}
                className={
                  mode === "motorcycle"
                    ? "inline-flex min-h-9 items-center gap-2 rounded px-3 text-xs font-bold uppercase tracking-[0.08em] bg-primary text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                    : "inline-flex min-h-9 items-center gap-2 rounded px-3 text-xs font-bold uppercase tracking-[0.08em] text-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                }
              >
                <Bike className="h-4 w-4" aria-hidden="true" />
                {lang === "id" ? "Sepeda Motor" : "Motorcycle"}
              </button>
            </div>
            <button
              type="button"
              onClick={locate}
              disabled={busy}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Compass className="h-4 w-4" aria-hidden="true" />
              )}
              {status === "locating"
                ? lang === "id"
                  ? "Mencari lokasi..."
                  : "Locating..."
                : status === "routing"
                  ? lang === "id"
                    ? "Menyusun rute..."
                    : "Building route..."
                  : lang === "id"
                    ? "Gunakan Lokasi Saya"
                    : "Use My Location"}
            </button>
            {status === "ready" && (
              <button
                type="button"
                onClick={resetRoute}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-bold text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {lang === "id" ? "Hapus Rute" : "Clear Route"}
              </button>
            )}
            <a
              href={gmapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-bold text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {lang === "id" ? "Buka di Google Maps" : "Open in Google Maps"}
            </a>
          </div>
        </div>

        {status === "ready" && summary && (
          <p className="mt-4 border-t border-border pt-4 text-sm font-semibold text-foreground">
            {lang === "id"
              ? mode === "motorcycle"
                ? `Rute motor ditemukan: ± ${summary.km.toFixed(1)} km, sekitar ${formatDuration(summary.minutes)} berkendara.`
                : `Rute mobil ditemukan: ± ${summary.km.toFixed(1)} km, sekitar ${formatDuration(summary.minutes)} berkendara.`
              : mode === "motorcycle"
                ? `Motorcycle route found: about ${summary.km.toFixed(1)} km, around ${formatDuration(summary.minutes)} by motorcycle.`
                : `Car route found: about ${summary.km.toFixed(1)} km, around ${formatDuration(summary.minutes)} by car.`}
          </p>
        )}

        {status === "geo-error" && (
          <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted">
            {lang === "id"
              ? "Lokasi tidak bisa diakses. Izinkan lokasi di browser (ikon gembok di address bar), lalu coba lagi."
              : "Location could not be accessed. Allow location in your browser (padlock icon in the address bar), then try again."}
          </p>
        )}

        {status === "route-error" && (
          <div className="mt-4 border-t border-border pt-4">
            <p className="text-xs leading-relaxed text-muted">
              {lang === "id"
                ? "Lokasi kamu ditemukan, tapi tidak ditemukan rute jalan untuk kendaraan yang dipilih. Coba pilih kendaraan lain, atau gunakan tombol Google Maps untuk rute lengkap."
                : "Your location was found, but no road route exists for the selected vehicle. Try the other vehicle option, or use the Google Maps button for full directions."}
            </p>
            {origin && (
              <button
                type="button"
                onClick={() => void fetchRoute(origin, mode)}
                disabled={busy}
                className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-md border border-border bg-background px-4 text-xs font-bold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === "id" ? "Coba Lagi" : "Try Again"}
              </button>
            )}
          </div>
        )}

        {status === "provider-error" && (
          <div className="mt-4 border-t border-border pt-4">
            <p className="text-xs leading-relaxed text-muted">
              {lang === "id"
                ? "Server penyedia rute (OpenStreetMap/Valhalla) sedang bermasalah atau tidak merespons, jadi rute tidak bisa dibuat saat ini. Silakan gunakan tombol “Buka di Google Maps” untuk rute lengkap."
                : "The route provider server (OpenStreetMap/Valhalla) is having issues or not responding, so the route could not be built right now. Please use the “Open in Google Maps” button for full directions."}
            </p>
            {origin && (
              <button
                type="button"
                onClick={() => void fetchRoute(origin, mode)}
                disabled={busy}
                className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-md border border-border bg-background px-4 text-xs font-bold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === "id" ? "Coba Lagi" : "Try Again"}
              </button>
            )}
          </div>
        )}

        {status === "unsupported" && (
          <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted">
            {lang === "id"
              ? "Browser ini tidak mendukung akses lokasi. Gunakan tombol Google Maps."
              : "This browser does not support location access. Use the Google Maps button."}
          </p>
        )}

        <p className="mt-4 border-t border-border pt-3 text-[11px] leading-relaxed text-muted/80">
          {lang === "id"
            ? "Lokasi kamu hanya dipakai untuk menghitung rute lewat layanan peta (OpenStreetMap/Valhalla) dan tidak disimpan di website ini."
            : "Your location is only used to compute the route via the map service (OpenStreetMap/Valhalla) and is not stored on this website."}
        </p>
      </div>
    </div>
  );
}
