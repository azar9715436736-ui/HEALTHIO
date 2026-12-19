import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  HeartPulse,
  Phone,
  Clock,
  Star,
  Stethoscope,
  Search,
  CalendarCheck,
  CheckCircle2,
  Navigation,
  Bot
} from 'lucide-react';
import {
  SPECIALTY_PROBLEMS,
  MAP_REGIONS,
  HOSPITALS_DIRECTORY,
  SPECIALIST_DOCTORS
} from '../data/clinicalNetworkData';
import { useAuth } from '../context/AuthContext';

function createCustomPinIcon(color, active) {
  const size = active ? 34 : 26;
  return L.divIcon({
    className: 'healthio-map-pin',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
    html: `<div style="
      width:${size}px;
      height:${size}px;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      background:${color};
      border:3px solid #ffffff;
      box-shadow:0 6px 18px rgba(0,0,0,0.45);
      display:flex;
      align-items:center;
      justify-content:center;
    "><div style="width:${Math.round(size * 0.34)}px;height:${Math.round(size * 0.34)}px;border-radius:50%;background:#ffffff;transform:rotate(45deg);"></div></div>`
  });
}

export default function HospitalMapPage({ initialSpecialty = 'all', onAskCopilot }) {
  const { user } = useAuth();
  const [selectedProblem, setSelectedProblem] = useState(initialSpecialty);
  const [selectedRegion, setSelectedRegion] = useState(() => {
    const userPlace = (user?.place || '').toLowerCase();
    const match = MAP_REGIONS.find((r) => userPlace.includes(r.id));
    return match ? match.id : 'chennai';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHospitalId, setSelectedHospitalId] = useState('hosp_1');
  const [bookedDoctors, setBookedDoctors] = useState({});

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);

  const filteredHospitals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HOSPITALS_DIRECTORY.filter((h) => {
      const matchesProblem =
        selectedProblem === 'all' || h.specialties.includes(selectedProblem);
      const matchesQuery =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.place.toLowerCase().includes(q) ||
        h.bestFor.toLowerCase().includes(q);
      const matchesRegion = q ? true : h.region === selectedRegion;
      return matchesProblem && matchesQuery && matchesRegion;
    });
  }, [selectedProblem, selectedRegion, searchQuery]);

  const activeHospital =
    filteredHospitals.find((h) => h.id === selectedHospitalId) ||
    filteredHospitals[0] ||
    HOSPITALS_DIRECTORY[0];

  const matchingDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPECIALIST_DOCTORS.filter((doc) => {
      const matchesProblem =
        selectedProblem === 'all' || doc.specialtyId === selectedProblem;
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialtyName.toLowerCase().includes(q) ||
        doc.hospitalName.toLowerCase().includes(q) ||
        doc.location.toLowerCase().includes(q);
      return matchesProblem && matchesQuery;
    });
  }, [selectedProblem, searchQuery]);

  // Initialize Leaflet OpenStreetMap once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const regionObj = MAP_REGIONS.find((r) => r.id === selectedRegion) || MAP_REGIONS[0];
    const map = L.map(mapContainerRef.current, {
      center: regionObj.center,
      zoom: regionObj.zoom,
      scrollWheelZoom: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map);

    const layer = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layer;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Update markers whenever filtered hospitals or selected hospital changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    filteredHospitals.forEach((hosp) => {
      const primarySpec =
        selectedProblem !== 'all'
          ? SPECIALTY_PROBLEMS.find((s) => s.id === selectedProblem)
          : SPECIALTY_PROBLEMS.find((s) => s.id === hosp.specialties[0]);
      const pinColor = primarySpec?.color || '#10b981';
      const isSelected = activeHospital?.id === hosp.id;

      const marker = L.marker([hosp.lat, hosp.lng], {
        icon: createCustomPinIcon(pinColor, isSelected)
      });

      marker.bindPopup(
        `<div style="min-width:210px">
          <div style="font-weight:700;font-size:14px;margin-bottom:4px">${hosp.name}</div>
          <div style="font-size:12px;opacity:0.85;margin-bottom:6px">${hosp.place}</div>
          <div style="font-size:11px;color:#10b981;font-weight:600">Best For: ${hosp.bestFor}</div>
          <div style="font-size:11px;margin-top:4px">Emergency: ${hosp.phone}</div>
        </div>`
      );

      marker.on('click', () => {
        setSelectedHospitalId(hosp.id);
      });

      marker.addTo(layer);
      if (isSelected) {
        marker.openPopup();
      }
    });
  }, [filteredHospitals, activeHospital?.id, selectedProblem]);

  // Smoothly fly map when region or selected hospital changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (activeHospital && filteredHospitals.some((h) => h.id === activeHospital.id)) {
      map.flyTo([activeHospital.lat, activeHospital.lng], 13, { duration: 0.7 });
    } else {
      const regionObj = MAP_REGIONS.find((r) => r.id === selectedRegion) || MAP_REGIONS[0];
      map.flyTo(regionObj.center, regionObj.zoom, { duration: 0.7 });
    }
  }, [selectedRegion, activeHospital?.id]);

  const handleBookDoctor = (doc) => {
    setBookedDoctors((prev) => ({
      ...prev,
      [doc.id]: {
        refId: `APT-${String(Date.now()).slice(-5)}`,
        time: doc.timings
      }
    }));
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header & Problem Filter Chips */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14,
            marginBottom: 14
          }}
        >
          <div>
            <span className="badge badge-crimson" style={{ marginBottom: 8 }}>
              <MapPin size={13} /> LIVE SPECIALIST HOSPITAL & DOCTOR MAP
            </span>
            <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 700 }}>
              Find the Best Hospital & Specialist by Medical Problem
            </h1>
            <p style={{ margin: '5px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Select a health condition (e.g., Heart Problem, Stroke, Ortho, Pregnancy) to locate
              top-rated specialist centers on OpenStreetMap and view doctors on duty.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {MAP_REGIONS.map((reg) => (
              <button
                key={reg.id}
                type="button"
                onClick={() => {
                  setSelectedRegion(reg.id);
                  setSearchQuery('');
                }}
                className={`btn btn-sm ${selectedRegion === reg.id ? 'btn-primary' : 'btn-secondary'}`}
              >
                <Navigation size={13} /> {reg.name}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Problem Selector */}
        <div style={{ position: 'relative', maxWidth: 460, marginBottom: 14 }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)'
            }}
          />
          <input
            type="search"
            className="input-field"
            style={{ paddingLeft: 40, paddingTop: 9, paddingBottom: 9 }}
            placeholder="Search hospital, doctor name, city, or condition..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {SPECIALTY_PROBLEMS.map((spec) => {
            const active = selectedProblem === spec.id;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => setSelectedProblem(spec.id)}
                className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  borderColor: active ? spec.color : undefined,
                  boxShadow: active ? `0 6px 18px ${spec.color}44` : undefined
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: spec.color
                  }}
                />
                {spec.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live OpenStreetMap + Selected Hospital Card */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 20,
          alignItems: 'stretch'
        }}
      >
        {/* Leaflet Map Container */}
        <div className="glass-card" style={{ padding: 14, minHeight: 420, display: 'flex', flexDirection: 'column' }}>
          <div
            ref={mapContainerRef}
            style={{ width: '100%', height: 410, borderRadius: 'var(--radius-md)', overflow: 'hidden' }}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 10,
              fontSize: '0.76rem',
              color: 'var(--text-muted)'
            }}
          >
            <span>Showing {filteredHospitals.length} specialty hospitals on OpenStreetMap</span>
            <span>Click any colored pin to view specialists</span>
          </div>
        </div>

        {/* Hospital Cards List & Selected Detail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filteredHospitals.length === 0 ? (
            <div className="glass-card" style={{ padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}>
              No hospitals matched your filter in this region. Try switching city or selecting "All Specialties".
            </div>
          ) : (
            filteredHospitals.map((hosp) => {
              const isSelected = activeHospital?.id === hosp.id;
              return (
                <div
                  key={hosp.id}
                  onClick={() => setSelectedHospitalId(hosp.id)}
                  className="glass-card glass-card-interactive"
                  style={{
                    padding: 18,
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--accent-primary)' : undefined,
                    background: isSelected ? 'var(--accent-soft)' : undefined
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{hosp.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                        <MapPin size={13} style={{ verticalAlign: 'middle' }} /> {hosp.place}
                      </div>
                    </div>
                    <span className="badge badge-success">
                      <Star size={12} /> {hosp.rating}
                    </span>
                  </div>

                  <div
                    style={{
                      marginTop: 10,
                      padding: '8px 11px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface)',
                      fontSize: '0.8rem',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <strong style={{ color: '#fb7185' }}>Best Treatment For:</strong> {hosp.bestFor}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                    {hosp.facilities.map((fac) => (
                      <span
                        key={fac}
                        style={{
                          fontSize: '0.72rem',
                          padding: '3px 9px',
                          borderRadius: 999,
                          background: 'var(--bg-pill)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {fac}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      marginTop: 12,
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <span>
                      <Phone size={13} style={{ verticalAlign: 'middle' }} /> {hosp.phone} •{' '}
                      <Clock size={13} style={{ verticalAlign: 'middle' }} /> {hosp.waitTime}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAskCopilot(
                          `Tell me what tests or preparations to bring when visiting ${hosp.name} (${hosp.place}) for ${hosp.bestFor}`
                        );
                      }}
                      className="btn btn-secondary btn-sm"
                    >
                      <Bot size={13} /> Ask Copilot
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Specialist Doctors Directory */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
          <div>
            <span className="badge" style={{ marginBottom: 6 }}>
              <Stethoscope size={13} /> SPECIALIST DOCTORS DIRECTORY
            </span>
            <h2 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 700 }}>
              Verified Specialist Doctors & Exact Clinic Locations ({matchingDoctors.length})
            </h2>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 16
          }}
        >
          {matchingDoctors.map((doc) => {
            const booking = bookedDoctors[doc.id];
            return (
              <div
                key={doc.id}
                style={{
                  padding: 18,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 12
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1rem' }}>{doc.name}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                        {doc.specialtyName}
                      </div>
                    </div>
                    <span className="badge">{doc.experience}</span>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {doc.qualification}
                  </div>

                  <div style={{ marginTop: 10, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <div>
                      <HeartPulse size={13} color="#fb7185" style={{ verticalAlign: 'middle' }} />{' '}
                      <strong>Hospital:</strong> {doc.hospitalName}
                    </div>
                    <div>
                      <MapPin size={13} color="var(--accent-primary)" style={{ verticalAlign: 'middle' }} />{' '}
                      <strong>Location:</strong> {doc.location}
                    </div>
                    <div>
                      <Clock size={13} style={{ verticalAlign: 'middle' }} /> <strong>Timings:</strong>{' '}
                      {doc.timings}
                    </div>
                    <div>
                      <strong>Languages:</strong> {doc.languages}
                    </div>
                  </div>
                </div>

                {booking ? (
                  <div
                    style={{
                      padding: '9px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(16, 185, 129, 0.14)',
                      border: '1px solid rgba(16, 185, 129, 0.35)',
                      fontSize: '0.78rem',
                      color: 'var(--success)',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7
                    }}
                  >
                    <CheckCircle2 size={15} /> Appointment Requested ({booking.refId})
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleBookDoctor(doc)}
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%' }}
                  >
                    <CalendarCheck size={14} /> Book Specialist Consultation
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
