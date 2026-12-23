import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowUpRight,
  Cross,
  ExternalLink,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
  Route,
  Search,
  Stethoscope,
  X
} from 'lucide-react';
import { SPECIALTY_PROBLEMS } from '../data/clinicalNetworkData';
import './HospitalMapPage.css';

const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter'
];
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';
const facilityCache = new Map();
const geocodeCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000;
let lastNominatimRequestAt = 0;
const FACILITY_TYPES = [
  { id: 'all', label: 'All care' },
  { id: 'hospital', label: 'Hospitals' },
  { id: 'clinic', label: 'Clinics' },
  { id: 'medical_centre', label: 'Medical centres' },
  { id: 'emergency', label: 'Emergency' }
];

function osmFacilityType(tags = {}) {
  if (tags.emergency === 'yes' || tags.healthcare === 'emergency' || tags.amenity === 'emergency') {
    return 'Emergency facility';
  }
  if (tags.amenity === 'hospital' || tags.healthcare === 'hospital') return 'Hospital';
  if (tags.amenity === 'clinic' || tags.healthcare === 'clinic' || tags.healthcare === 'doctor') {
    return 'Clinic';
  }
  if (tags.healthcare === 'centre' || tags.healthcare === 'medical_centre') {
    return 'Medical centre';
  }
  if (tags.amenity === 'doctors' || tags.amenity === 'dentist') return 'Clinic';
  return 'Healthcare facility';
}

function osmCategory(tags = {}) {
  const type = osmFacilityType(tags);
  if (type === 'Hospital') return 'hospital';
  if (type === 'Clinic') return 'clinic';
  if (type === 'Medical centre') return 'medical_centre';
  if (type === 'Emergency facility') return 'emergency';
  return 'all';
}

function facilityAddress(tags = {}) {
  if (tags['addr:full']) return tags['addr:full'];
  const street = [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ');
  const locality = [
    tags['addr:suburb'] || tags['addr:neighbourhood'],
    tags['addr:city'] || tags['addr:town'] || tags['addr:village'],
    tags['addr:state'],
    tags['addr:postcode'],
    tags['addr:country']
  ].filter(Boolean);
  return [street, ...locality].filter(Boolean).join(', ') || 'Address not listed in OpenStreetMap';
}

function facilityFromElement(element) {
  const tags = element.tags || {};
  const lat = element.lat ?? element.center?.lat;
  const lon = element.lon ?? element.center?.lon;
  if (!tags.name || !Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return {
    id: `${element.type}/${element.id}`,
    name: tags.name,
    type: osmFacilityType(tags),
    category: osmCategory(tags),
    address: facilityAddress(tags),
    lat,
    lon,
    phone: tags.phone || tags['contact:phone'] || '',
    website: tags.website || tags['contact:website'] || '',
    tags
  };

  const zoomToLocationRadius = (location, radius) => {
    const latitudeDelta = radius / 110.574;
    const longitudeDelta = Math.min(180, radius / (111.32 * Math.max(0.15, Math.cos((location.lat * Math.PI) / 180))));
    mapInstanceRef.current?.fitBounds([
      [Math.max(-85, location.lat - latitudeDelta), location.lon - longitudeDelta],
      [Math.min(85, location.lat + latitudeDelta), location.lon + longitudeDelta]
    ], { maxZoom: 13, padding: [28, 28], animate: true });
  };
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function haversineKm(from, to) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const latDelta = radians(to.lat - from.lat);
  const lonDelta = radians(to.lon - from.lon);
  const a =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(radians(from.lat)) * Math.cos(radians(to.lat)) * Math.sin(lonDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function specialtyMatches(facility, specialty) {
  if (specialty === 'all') return true;
  const tagValue = [
    facility.tags['healthcare:speciality'],
    facility.tags.speciality,
    facility.tags['healthcare:specialty']
  ].filter(Boolean).join(';').toLowerCase();
  return tagValue.split(/[;,]/).some((value) => value.trim().includes(specialty));
}

function customMarkerIcon(selected) {
  const color = selected ? '#0f766e' : '#dc2626';
  const border = selected ? '#99f6e4' : '#fecaca';
  return L.divIcon({
    className: 'healthio-facility-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
    html: `<span class="healthio-facility-marker__inner" style="--marker-color:${color};--marker-border:${border}"><span></span></span>`
  });
}

async function fetchOverpass(bounds, signal) {
  const bbox = [
    bounds.getSouth().toFixed(4),
    bounds.getWest().toFixed(4),
    bounds.getNorth().toFixed(4),
    bounds.getEast().toFixed(4)
  ];
  const cacheKey = bbox.join(',');
  const cached = facilityCache.get(cacheKey);
  if (cached && Date.now() - cached.at < CACHE_DURATION) return cached.items;

  const area = (Number(bbox[2]) - Number(bbox[0])) * (Number(bbox[3]) - Number(bbox[1]));
  if (area > 100) throw new Error('Zoom in closer to search this area.');
  const query = `[out:json][timeout:25];(node["amenity"~"^(hospital|clinic|doctors|dentist|emergency)$"](${bbox.join(',')});way["amenity"~"^(hospital|clinic|doctors|dentist|emergency)$"](${bbox.join(',')});relation["amenity"~"^(hospital|clinic|doctors|dentist|emergency)$"](${bbox.join(',')});node["healthcare"~"^(hospital|clinic|centre|medical_centre|doctor|urgent_care|emergency)$"](${bbox.join(',')});way["healthcare"~"^(hospital|clinic|centre|medical_centre|doctor|urgent_care|emergency)$"](${bbox.join(',')});relation["healthcare"~"^(hospital|clinic|centre|medical_centre|doctor|urgent_care|emergency)$"](${bbox.join(',')}););out center tags;`;

  let lastError;
  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: new URLSearchParams({ data: query }),
        signal
      });
      if (!response.ok) {
        lastError = new Error(
          response.status === 429
            ? 'The map data service is busy. Please wait a moment and try again.'
            : `Hospital data request failed (${response.status}).`
        );
        if (response.status < 500 && response.status !== 429) break;
        continue;
      }
      const data = await response.json();
      const items = (data.elements || []).map(facilityFromElement).filter(Boolean);
      facilityCache.set(cacheKey, { at: Date.now(), items });
      return items;
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      lastError = error;
    }
  }
  throw lastError || new Error('Hospital data is temporarily unavailable.');
}

async function searchNominatim(query, signal) {
  const cached = geocodeCache.get(query.toLowerCase());
  if (cached && Date.now() - cached.at < CACHE_DURATION) return cached.items;
  const delay = Math.max(0, 1000 - (Date.now() - lastNominatimRequestAt));
  if (delay) await new Promise((resolve) => window.setTimeout(resolve, delay));
  if (signal.aborted) throw new DOMException('Search request aborted', 'AbortError');
  lastNominatimRequestAt = Date.now();
  const params = new URLSearchParams({
    q: query,
    format: 'jsonv2',
    addressdetails: '1',
    limit: '6',
    dedupe: '1'
  });
  const response = await fetch(`${NOMINATIM_URL}?${params}`, {
    headers: { Accept: 'application/json' },
    signal
  });
  if (response.status === 429) {
    throw new Error('Location search is busy. Please wait a moment before searching again.');
  }
  if (!response.ok) throw new Error(`Location search failed (${response.status}).`);
  const items = await response.json();
  geocodeCache.set(query.toLowerCase(), { at: Date.now(), items });
  return items;
}

function makeSearchLabel(result) {
  return result.display_name
    .split(',')
    .slice(0, 4)
    .join(',')
    .trim();
}

export default function HospitalMapPage({ initialSpecialty = 'all' }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const routeLayerRef = useRef(null);
  const userLayerRef = useRef(null);
  const loadFacilitiesRef = useRef(null);
  const requestRef = useRef(null);
  const routeRequestRef = useRef(null);
  const searchRequestRef = useRef(null);
  const lastRequestAtRef = useRef(0);

  const [facilities, setFacilities] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [mapStatus, setMapStatus] = useState({ state: 'idle', message: 'Zoom in to load real OpenStreetMap healthcare locations.' });
  const [selectedType, setSelectedType] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [userLocation, setUserLocation] = useState(null);
  const [nearbyOnly, setNearbyOnly] = useState(false);
  const [radiusKm, setRadiusKm] = useState(10);
  const [locationError, setLocationError] = useState('');
  const [routeMode, setRouteMode] = useState('driving');
  const [routeInfo, setRouteInfo] = useState(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState('');

  const filteredFacilities = useMemo(() => facilities.filter((facility) => {
    const typeMatches = selectedType === 'all' || facility.category === selectedType;
    const specialtyMatchesFilter = specialtyMatches(facility, selectedSpecialty);
    const nearbyMatches =
      !nearbyOnly ||
      !userLocation ||
      haversineKm(userLocation, { lat: facility.lat, lon: facility.lon }) <= radiusKm;
    return typeMatches && specialtyMatchesFilter && nearbyMatches;
  }), [facilities, selectedType, selectedSpecialty, nearbyOnly, userLocation, radiusKm]);

  const activeFacility = filteredFacilities.find((facility) => facility.id === selectedId) || null;

  useEffect(() => {
    if (selectedId && !filteredFacilities.some((facility) => facility.id === selectedId)) {
      setSelectedId('');
      setRouteInfo(null);
    }
  }, [filteredFacilities, selectedId]);

  const loadVisibleFacilities = useCallback(async (map) => {
    if (!map || map.getZoom() < 8) {
      setFacilities([]);
      setSelectedId('');
      setMapStatus({ state: 'idle', message: 'Zoom in to load real OpenStreetMap healthcare locations.' });
      return;
    }
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setMapStatus({ state: 'loading', message: 'Searching healthcare locations in this map area…' });
    const delay = Math.max(0, 1100 - (Date.now() - lastRequestAtRef.current));
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    if (controller.signal.aborted) return;
    lastRequestAtRef.current = Date.now();
    try {
      const items = await fetchOverpass(map.getBounds(), controller.signal);
      if (controller.signal.aborted) return;
      setFacilities(items);
      setSelectedId((current) => items.some((item) => item.id === current) ? current : '');
      setMapStatus({
        state: items.length ? 'ready' : 'empty',
        message: items.length
          ? `Showing ${items.length} named healthcare facilities from OpenStreetMap in this area.`
          : 'No named healthcare facilities were found in this map area. Try panning or zooming out.'
      });
    } catch (error) {
      if (error.name === 'AbortError') return;
      setMapStatus({ state: 'error', message: error.message || 'Could not load healthcare locations.' });
    }
  }, []);

  loadFacilitiesRef.current = loadVisibleFacilities;

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return undefined;
    const map = L.map(mapContainerRef.current, {
      center: [20, 0],
      zoom: 2,
      minZoom: 2,
      maxZoom: 19,
      worldCopyJump: true,
      scrollWheelZoom: true
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);
    markersLayerRef.current = L.layerGroup().addTo(map);
    routeLayerRef.current = L.layerGroup().addTo(map);
    userLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    const onMoveEnd = () => loadFacilitiesRef.current?.(map);
    map.on('moveend', onMoveEnd);
    window.setTimeout(() => map.invalidateSize(), 0);

    return () => {
      requestRef.current?.abort();
      routeRequestRef.current?.abort();
      searchRequestRef.current?.abort();
      map.off('moveend', onMoveEnd);
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      routeLayerRef.current = null;
      userLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();
    filteredFacilities.forEach((facility) => {
      const marker = L.marker([facility.lat, facility.lon], {
        icon: customMarkerIcon(facility.id === selectedId)
      });
      const popupParts = [
        `<strong>${escapeHtml(facility.name)}</strong>`,
        `<span class="healthio-popup-type">${escapeHtml(facility.type)}</span>`,
        `<span>${escapeHtml(facility.address)}</span>`,
        `<span>${facility.lat.toFixed(5)}, ${facility.lon.toFixed(5)}</span>`,
        facility.phone ? `<a href="tel:${escapeHtml(facility.phone)}">${escapeHtml(facility.phone)}</a>` : '',
        facility.website && /^https?:\/\//i.test(facility.website)
          ? `<a href="${escapeHtml(facility.website)}" target="_blank" rel="noopener noreferrer">Website <span aria-hidden="true">↗</span></a>`
          : ''
      ].filter(Boolean);
      marker.bindPopup(`<div class="healthio-map-popup">${popupParts.join('')}</div>`);
      marker.on('click', () => {
        setSelectedId(facility.id);
        setRouteInfo(null);
        setRouteError('');
      });
      marker.addTo(layer);
    });
    if (activeFacility) {
      map.panTo([activeFacility.lat, activeFacility.lon], { animate: true });
    }
  }, [filteredFacilities, selectedId, activeFacility]);

  useEffect(() => {
    const layer = userLayerRef.current;
    if (!layer) return;
    layer.clearLayers();
    if (!userLocation) return;
    L.circleMarker([userLocation.lat, userLocation.lon], {
      radius: 8,
      color: '#ffffff',
      weight: 3,
      fillColor: '#2563eb',
      fillOpacity: 1
    })
      .bindPopup('Your current location')
      .addTo(layer);
  }, [userLocation]);

  useEffect(() => {
    const layer = routeLayerRef.current;
    if (!layer) return;
    layer.clearLayers();
    if (!routeInfo?.geometry) return;
    const route = L.geoJSON(routeInfo.geometry, {
      style: { color: '#0f766e', weight: 5, opacity: 0.85, dashArray: '1 8', lineCap: 'round' }
    }).addTo(layer);
    mapInstanceRef.current?.fitBounds(route.getBounds(), { padding: [36, 36], maxZoom: 14 });
  }, [routeInfo]);

  useEffect(() => {
    const clean = query.trim();
    if (clean.length < 2) {
      setSuggestions([]);
      setSearchLoading(false);
      setSearchError('');
      return undefined;
    }
    const controller = new AbortController();
    searchRequestRef.current?.abort();
    searchRequestRef.current = controller;
    const timer = window.setTimeout(async () => {
      setSearchLoading(true);
      setSuggestions([]);
      setSearchError('');
      try {
        const results = await searchNominatim(clean, controller.signal);
        if (!controller.signal.aborted) setSuggestions(results);
      } catch (error) {
        if (error.name !== 'AbortError') setSearchError(error.message || 'Location search failed.');
      } finally {
        if (!controller.signal.aborted) setSearchLoading(false);
      }
    }, 750);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const chooseSearchResult = (result) => {
    const map = mapInstanceRef.current;
    const lat = Number(result.lat);
    const lon = Number(result.lon);
    if (!map || !Number.isFinite(lat) || !Number.isFinite(lon)) return;
    setSuggestionsOpen(false);
    setQuery(makeSearchLabel(result));
    setSearchError('');
    setSelectedId('');
    setRouteInfo(null);
    const bounds = result.boundingbox?.map(Number);
    if (bounds?.length === 4 && bounds.every(Number.isFinite)) {
      map.fitBounds([[bounds[0], bounds[2]], [bounds[1], bounds[3]]], { maxZoom: 14, padding: [24, 24] });
    } else {
      map.flyTo([lat, lon], 14, { duration: 0.8 });
    }
  };

  const handleLocateMe = () => {
    setLocationError('');
    if (!navigator.geolocation) {
      setLocationError('Location services are not available in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const location = { lat: coords.latitude, lon: coords.longitude };
        setUserLocation(location);
        setNearbyOnly(true);
        setQuery('');
        setSuggestions([]);
        setRouteInfo(null);
        zoomToLocationRadius(location, radiusKm);
      },
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? 'Location permission was denied. Allow location access in your browser settings to find nearby care.'
          : error.code === error.TIMEOUT
            ? 'Location lookup timed out. Please try again.'
            : 'Your current location could not be determined.';
        setLocationError(message);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  };

  const handleShowRoute = async () => {
    if (!activeFacility || !userLocation) {
      setRouteError('Allow location access to calculate a route from your current location.');
      return;
    }
    routeRequestRef.current?.abort();
    const controller = new AbortController();
    routeRequestRef.current = controller;
    setRouteLoading(true);
    setRouteError('');
    setRouteInfo(null);
    const baseUrl = routeMode === 'walking'
      ? 'https://routing.openstreetmap.de/routed-foot/route/v1/driving'
      : 'https://router.project-osrm.org/route/v1/driving';
    const coordinates = `${userLocation.lon},${userLocation.lat};${activeFacility.lon},${activeFacility.lat}`;
    try {
      const response = await fetch(
        `${baseUrl}/${coordinates}?overview=full&geometries=geojson&steps=false`,
        { headers: { Accept: 'application/json' }, signal: controller.signal }
      );
      if (!response.ok) throw new Error(`Route service request failed (${response.status}).`);
      const data = await response.json();
      if (data.code !== 'Ok' || !data.routes?.length) {
        throw new Error('No route is available for this travel mode and location.');
      }
      const route = data.routes[0];
      setRouteInfo({
        geometry: route.geometry,
        distanceKm: route.distance / 1000,
        durationMinutes: Math.round(route.duration / 60),
        mode: routeMode
      });
    } catch (error) {
      if (error.name !== 'AbortError') setRouteError(error.message || 'Could not calculate a route.');
    } finally {
      if (!controller.signal.aborted) setRouteLoading(false);
    }
  };

  const resetSearch = () => {
    setQuery('');
    setSuggestions([]);
    setSuggestionsOpen(false);
    setSearchError('');
  };

  const specialtyOptions = SPECIALTY_PROBLEMS.filter((specialty) => specialty.id !== 'all');

  return (
    <div className="hospital-discovery animate-enter">
      <header className="hospital-discovery__header glass-card">
        <div>
          <span className="badge badge-success"><Cross size={13} /> WORLDWIDE CARE DISCOVERY</span>
          <h1>Find healthcare near anywhere</h1>
          <p>Explore real hospitals, clinics and emergency facilities mapped from OpenStreetMap.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleLocateMe}>
          <LocateFixed size={16} /> Use my location
        </button>
      </header>

      <div className="hospital-discovery__toolbar glass-card">
        <div className="hospital-discovery__search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            className="input-field"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSuggestionsOpen(true);
            }}
            onFocus={() => setSuggestionsOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setSuggestionsOpen(false);
              if (event.key === 'Enter' && suggestions[0]) chooseSearchResult(suggestions[0]);
            }}
            placeholder="Search a hospital, city, region, country or postcode"
            aria-label="Search a location or healthcare facility"
            aria-autocomplete="list"
          />
          {query && (
            <button type="button" className="hospital-discovery__clear" onClick={resetSearch} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
          {suggestionsOpen && query.trim().length >= 2 && (
            <div className="hospital-discovery__suggestions" role="listbox">
              {searchLoading && <div className="hospital-discovery__suggestion-note">Searching worldwide…</div>}
              {!searchLoading && suggestions.map((result) => (
                <button
                  type="button"
                  role="option"
                  key={`${result.osm_type}-${result.osm_id}-${result.place_id}`}
                  onClick={() => chooseSearchResult(result)}
                >
                  <MapPin size={15} />
                  <span>{makeSearchLabel(result)}<small>{result.display_name}</small></span>
                </button>
              ))}
              {!searchLoading && !suggestions.length && !searchError && (
                <div className="hospital-discovery__suggestion-note">No matching places found.</div>
              )}
              {searchError && <div className="hospital-discovery__suggestion-error">{searchError}</div>}
              <div className="hospital-discovery__nominatim-credit">Search by OpenStreetMap Nominatim</div>
            </div>
          )}
        </div>
        <label className="hospital-discovery__select-label">
          <span>Within</span>
          <select
            className="input-field"
            value={radiusKm}
            onChange={(event) => {
              const radius = Number(event.target.value);
              setRadiusKm(radius);
              if (nearbyOnly && userLocation) zoomToLocationRadius(userLocation, radius);
            }}
          >
            {[2, 5, 10, 25, 50].map((radius) => <option key={radius} value={radius}>{radius} km</option>)}
          </select>
        </label>
        <button
          type="button"
          className={`btn btn-sm ${nearbyOnly ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => {
            if (!userLocation) {
              handleLocateMe();
              return;
            }
            const enabled = !nearbyOnly;
            setNearbyOnly(enabled);
            if (enabled) zoomToLocationRadius(userLocation, radiusKm);
          }}
        >
          <LocateFixed size={14} /> {nearbyOnly ? 'Nearby on' : 'Nearby'}
        </button>
      </div>

      <div className="hospital-discovery__filters">
        {FACILITY_TYPES.map((type) => (
          <button
            type="button"
            className={`btn btn-sm ${selectedType === type.id ? 'btn-primary' : 'btn-secondary'}`}
            key={type.id}
            onClick={() => setSelectedType(type.id)}
          >
            {type.label}
          </button>
        ))}
        <span className="hospital-discovery__filter-divider" />
        {specialtyOptions.map((specialty) => (
          <button
            type="button"
            className={`btn btn-sm ${selectedSpecialty === specialty.id ? 'btn-primary' : 'btn-secondary'}`}
            key={specialty.id}
            title="Uses OpenStreetMap healthcare specialty tags when available"
            onClick={() => setSelectedSpecialty((value) => value === specialty.id ? 'all' : specialty.id)}
          >
            {specialty.label}
          </button>
        ))}
      </div>

      {(locationError || mapStatus.state === 'error') && (
        <div className="hospital-discovery__alert" role="status">
          {locationError || mapStatus.message}
          {locationError && <button type="button" onClick={() => setLocationError('')} aria-label="Dismiss"><X size={15} /></button>}
        </div>
      )}

      <div className="hospital-discovery__workspace">
        <section className="hospital-discovery__map-card glass-card" aria-label="Worldwide hospital map">
          <div className="hospital-discovery__map-wrap">
            <div ref={mapContainerRef} className="hospital-discovery__map" />
            {mapStatus.state === 'loading' && (
              <div className="hospital-discovery__map-loading" role="status">
                <span className="hospital-discovery__spinner" /> Loading real map data…
              </div>
            )}
            <div className="hospital-discovery__map-controls" aria-label="Map controls">
              <button type="button" onClick={() => mapInstanceRef.current?.zoomIn()} aria-label="Zoom in">+</button>
              <button type="button" onClick={() => mapInstanceRef.current?.zoomOut()} aria-label="Zoom out">−</button>
              <button type="button" onClick={handleLocateMe} aria-label="Go to my location"><LocateFixed size={17} /></button>
            </div>
          </div>
          <div className={`hospital-discovery__map-status is-${mapStatus.state}`} role="status">
            <span>{mapStatus.message}</span>
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Map & data © OpenStreetMap</a>
          </div>
          {userLocation && (
            <div className="hospital-discovery__location-note">
              <LocateFixed size={14} /> Nearby search centered on your current location.
            </div>
          )}
        </section>

        <aside className="hospital-discovery__sidebar" aria-label="Healthcare locations">
          <div className="hospital-discovery__results-head">
            <div>
              <span className="badge"><Stethoscope size={13} /> LIVE OSM RESULTS</span>
              <h2>Healthcare locations <span>{filteredFacilities.length}</span></h2>
            </div>
          </div>
          {activeFacility && (
            <article className="hospital-discovery__details glass-card">
              <button
                type="button"
                className="hospital-discovery__details-close"
                onClick={() => {
                  setSelectedId('');
                  setRouteInfo(null);
                  setRouteError('');
                }}
                aria-label="Close facility details"
              ><X size={16} /></button>
              <span className="hospital-discovery__facility-type">{activeFacility.type}</span>
              <h3>{activeFacility.name}</h3>
              <p><MapPin size={14} /> {activeFacility.address}</p>
              <p><Navigation size={14} /> {activeFacility.lat.toFixed(5)}, {activeFacility.lon.toFixed(5)}</p>
              {activeFacility.phone && <p><Phone size={14} /><a href={`tel:${activeFacility.phone}`}>{activeFacility.phone}</a></p>}
              {activeFacility.website && /^https?:\/\//i.test(activeFacility.website) && (
                <p><ExternalLink size={14} /><a href={activeFacility.website} target="_blank" rel="noopener noreferrer">Visit website</a></p>
              )}
              <div className="hospital-discovery__route-controls">
                <div className="hospital-discovery__route-modes" role="group" aria-label="Travel mode">
                  {['driving', 'walking'].map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      className={routeMode === mode ? 'is-active' : ''}
                      onClick={() => setRouteMode(mode)}
                    >{mode === 'driving' ? 'Driving' : 'Walking'}</button>
                  ))}
                </div>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleShowRoute} disabled={routeLoading}>
                  <Route size={14} /> {routeLoading ? 'Routing…' : 'Get directions'}
                </button>
              </div>
              {routeInfo && (
                <div className="hospital-discovery__route-summary">
                  <strong>{routeInfo.distanceKm.toFixed(1)} km</strong>
                  <span>About {routeInfo.durationMinutes} min by {routeInfo.mode}</span>
                </div>
              )}
              {routeError && <p className="hospital-discovery__route-error" role="alert">{routeError}</p>}
            </article>
          )}
          <div className="hospital-discovery__facility-list">
            {filteredFacilities.map((facility) => {
              const distance = userLocation
                ? haversineKm(userLocation, { lat: facility.lat, lon: facility.lon })
                : null;
              return (
                <button
                  type="button"
                  className={`hospital-discovery__facility ${facility.id === selectedId ? 'is-selected' : ''}`}
                  key={facility.id}
                  onClick={() => {
                    setSelectedId(facility.id);
                    setRouteInfo(null);
                    setRouteError('');
                    mapInstanceRef.current?.flyTo([facility.lat, facility.lon], 16, { duration: 0.6 });
                  }}
                >
                  <span className="hospital-discovery__facility-icon"><Cross size={17} /></span>
                  <span className="hospital-discovery__facility-copy">
                    <strong>{facility.name}</strong>
                    <small>{facility.type} · {facility.address}</small>
                  </span>
                  {distance !== null && <span className="hospital-discovery__distance">{distance.toFixed(1)} km</span>}
                  <ArrowUpRight size={15} className="hospital-discovery__facility-arrow" />
                </button>
              );
            })}
            {mapStatus.state !== 'loading' && !filteredFacilities.length && (
              <div className="hospital-discovery__empty glass-card">
                <MapPin size={22} />
                <strong>{facilities.length ? 'No results match these filters' : 'Explore a map area'}</strong>
                <span>{facilities.length ? 'Try another facility type or turn off specialty/nearby filters.' : 'Pan the map and zoom in to discover real facilities. Search a city, country or postcode above.'}</span>
                {(selectedType !== 'all' || selectedSpecialty !== 'all' || nearbyOnly) && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setSelectedType('all');
                      setSelectedSpecialty('all');
                      setNearbyOnly(false);
                    }}
                  >Clear filters</button>
                )}
              </div>
            )}
          </div>
          <p className="hospital-discovery__data-note">
            Facility data is community-maintained in OpenStreetMap; contact details may not be listed or current.
          </p>
        </aside>
      </div>
      <span className="hospital-discovery__sr-only" aria-live="polite">
        {searchLoading ? 'Searching locations' : ''}
      </span>
    </div>
  );
}
