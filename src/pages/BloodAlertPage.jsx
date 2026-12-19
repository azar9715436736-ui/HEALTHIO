import React, { useMemo, useState } from 'react';
import {
  Droplets,
  BellRing,
  Send,
  Users,
  CheckCircle2,
  MapPin,
  AlertTriangle,
  HeartHandshake
} from 'lucide-react';
import { BLOOD_COMPATIBILITY_DONORS } from '../data/clinicalNetworkData';
import { useAuth } from '../context/AuthContext';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function BloodAlertPage({
  bloodRequests,
  onAddBloodRequest,
  onPledgeDonate,
  donors
}) {
  const { user } = useAuth();
  const userBloodGroup = user?.bloodGroup || 'A+';

  const [patientName, setPatientName] = useState('');
  const [neededGroup, setNeededGroup] = useState('A+');
  const [units, setUnits] = useState(2);
  const [hospital, setHospital] = useState('');
  const [place, setPlace] = useState(user?.place || 'Chennai');
  const [urgency, setUrgency] = useState('Critical');
  const [contactNote, setContactNote] = useState('');
  const [dispatchNotice, setDispatchNotice] = useState('');

  // Requests matching the signed-in user's blood group (exact or compatible donor)
  const matchingRequestsForUser = useMemo(() => {
    return bloodRequests.filter((req) => {
      const acceptedDonors = BLOOD_COMPATIBILITY_DONORS[req.bloodGroup] || [req.bloodGroup];
      return req.bloodGroup === userBloodGroup || acceptedDonors.includes(userBloodGroup);
    });
  }, [bloodRequests, userBloodGroup]);

  const handleBroadcastAlert = (e) => {
    e.preventDefault();
    if (!patientName.trim() || !hospital.trim()) return;

    const matchingDonors = donors.filter((d) => d.bloodGroup === neededGroup);
    const compatibleCount = donors.filter((d) =>
      (BLOOD_COMPATIBILITY_DONORS[neededGroup] || []).includes(d.bloodGroup)
    ).length;

    const newReq = {
      id: `breq_${Date.now()}`,
      patientName: patientName.trim(),
      bloodGroup: neededGroup,
      units: Number(units) || 1,
      hospital: hospital.trim(),
      place: place.trim() || 'Local Hospital',
      urgency,
      postedAt: 'Just now',
      contactNote: contactNote.trim() || 'Hospital Blood Bank Emergency Desk',
      pledgedDonors: []
    };

    onAddBloodRequest(newReq);

    setDispatchNotice(
      `Alert dispatched! ${matchingDonors.length} exact ${neededGroup} profile(s) (${compatibleCount} total compatible donors) in HEALTHIO have been notified immediately.`
    );

    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(`Urgent ${neededGroup} Blood Request`, {
        body: `${newReq.units} unit(s) needed at ${newReq.hospital} (${newReq.place})`
      });
    }

    setPatientName('');
    setHospital('');
    setContactNote('');
  };

  const requestBrowserPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      await Notification.requestPermission();
    }
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Live Matching Alert Banner for Logged-In User's Blood Group */}
      <div
        className="glass-card"
        style={{
          padding: 24,
          borderColor: 'rgba(225, 29, 72, 0.45)',
          background:
            'linear-gradient(125deg, rgba(225, 29, 72, 0.16), var(--bg-card) 60%)'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14
          }}
        >
          <div>
            <span className="badge badge-crimson" style={{ marginBottom: 8 }}>
              <BellRing size={13} /> LIVE BLOOD GROUP ALERT NETWORK
            </span>
            <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 700 }}>
              Your Blood Group: <span className="crimson-text">{userBloodGroup}</span> •{' '}
              {matchingRequestsForUser.length} Active Matching Alert(s)
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Every member stores their blood group in their HEALTHIO profile. Whenever someone
              requests <strong>{userBloodGroup}</strong> (or a compatible recipient group), you
              receive an instant donation alert.
            </p>
          </div>

          <button
            type="button"
            onClick={requestBrowserPermission}
            className="btn btn-secondary btn-sm"
          >
            <BellRing size={14} /> Enable Desktop Push Alerts
          </button>
        </div>
      </div>

      {dispatchNotice && (
        <div
          className="glass-card animate-enter"
          style={{
            padding: '14px 18px',
            background: 'rgba(16, 185, 129, 0.14)',
            borderColor: 'rgba(16, 185, 129, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: '0.88rem',
            fontWeight: 600
          }}
        >
          <CheckCircle2 size={18} color="var(--success)" />
          <span>{dispatchNotice}</span>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
          gap: 20,
          alignItems: 'start'
        }}
      >
        {/* Post Urgent Blood Request Form */}
        <form
          onSubmit={handleBroadcastAlert}
          className="glass-card"
          style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 13 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Droplets size={19} color="#e11d48" />
            <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
              Broadcast Blood Requirement Alert
            </h2>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
              Patient / Case Title
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Arjun S. (Cardiac Surgery)"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
                Blood Group
              </label>
              <select
                className="input-field"
                value={neededGroup}
                onChange={(e) => setNeededGroup(e.target.value)}
              >
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
                Units
              </label>
              <input
                type="number"
                min="1"
                max="10"
                className="input-field"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
                Urgency
              </label>
              <select
                className="input-field"
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
              >
                <option value="Critical">Critical</option>
                <option value="Urgent">Urgent</option>
                <option value="Scheduled">Scheduled</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
              Hospital Name
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Apollo Heart Institute"
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
              Place / City
            </label>
            <input
              type="text"
              className="input-field"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
              Blood Bank Counter / Note
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Ward / Blood Bank extension"
              value={contactNote}
              onChange={(e) => setContactNote(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-crimson" style={{ marginTop: 4 }}>
            <Send size={15} /> Send Alert to Matching {neededGroup} Profiles
          </button>
        </form>

        {/* Active Blood Alerts Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {bloodRequests.map((req) => {
            const isExactMatch = req.bloodGroup === userBloodGroup;
            const compatibleList = BLOOD_COMPATIBILITY_DONORS[req.bloodGroup] || [req.bloodGroup];
            const isCompatible = compatibleList.includes(userBloodGroup);
            const alreadyPledged = req.pledgedDonors.includes(user?.name || 'You');
            const matchedProfiles = donors.filter((d) => d.bloodGroup === req.bloodGroup);

            return (
              <div
                key={req.id}
                className="glass-card"
                style={{
                  padding: 20,
                  borderColor: isExactMatch
                    ? 'rgba(225, 29, 72, 0.55)'
                    : isCompatible
                    ? 'var(--border-strong)'
                    : undefined
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 12,
                    flexWrap: 'wrap'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span
                        className="mono-num"
                        style={{
                          padding: '4px 11px',
                          borderRadius: 999,
                          background: '#e11d48',
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.88rem'
                        }}
                      >
                        {req.bloodGroup} NEEDED
                      </span>
                      <span className="badge badge-warning">
                        <AlertTriangle size={12} /> {req.urgency} • {req.units} Unit(s)
                      </span>
                      {isExactMatch && (
                        <span className="badge badge-crimson">Matches Your Profile ({userBloodGroup})</span>
                      )}
                    </div>
                    <h3 style={{ margin: '10px 0 4px', fontSize: '1.06rem', fontWeight: 700 }}>
                      {req.patientName}
                    </h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MapPin size={13} style={{ verticalAlign: 'middle' }} /> {req.hospital} •{' '}
                      {req.place} ({req.postedAt})
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={alreadyPledged}
                    onClick={() => onPledgeDonate(req.id, user?.name || 'Verified Member')}
                    className={`btn btn-sm ${alreadyPledged ? 'btn-secondary' : 'btn-primary'}`}
                  >
                    <HeartHandshake size={15} />
                    {alreadyPledged ? 'Donation Pledged ✓' : 'I Can Donate'}
                  </button>
                </div>

                <div
                  style={{
                    marginTop: 12,
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: 8
                  }}
                >
                  <span>
                    <strong>Note:</strong> {req.contactNote}
                  </span>
                  <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
                    <Users size={13} style={{ verticalAlign: 'middle' }} /> {matchedProfiles.length}{' '}
                    {req.bloodGroup} profile(s) alerted • {req.pledgedDonors.length} pledged
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Registered Donor Network Directory */}
      <div className="glass-card" style={{ padding: 22 }}>
        <h2 style={{ margin: '0 0 12px', fontSize: '1.12rem', fontWeight: 700 }}>
          Registered Community Blood Group Profiles ({donors.length})
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12
          }}
        >
          {donors.map((d) => (
            <div
              key={d.id}
              style={{
                padding: 14,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border:
                  d.bloodGroup === neededGroup
                    ? '1px solid rgba(225, 29, 72, 0.5)'
                    : '1px solid var(--border-subtle)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.9rem' }}>{d.name}</strong>
                <span className="badge badge-crimson">{d.bloodGroup}</span>
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 6 }}>
                {d.place} • Age {d.age}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--accent-primary)', marginTop: 3 }}>
                Status: {d.available ? 'Ready to Donate' : 'Resting'} ({d.lastDonated})
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
