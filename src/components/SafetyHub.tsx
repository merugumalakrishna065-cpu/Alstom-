import React, { useState, useEffect } from 'react';
import { ShieldAlert, Shield, Phone, Heart, Users, FileText, CheckCircle, Star, AlertTriangle, AlertCircle } from 'lucide-react';

interface SafetyHubProps {
  onAddNotification: (msg: string) => void;
  isGlobalSOSActive: boolean;
  onToggleGlobalSOS: () => void;
}

export const SafetyHub: React.FC<SafetyHubProps> = ({
  onAddNotification,
  isGlobalSOSActive,
  onToggleGlobalSOS
}) => {
  // SOS Active Call Simulation
  const [sosCallTimer, setSosCallTimer] = useState(0);

  useEffect(() => {
    let interval: number;
    if (isGlobalSOSActive) {
      interval = setInterval(() => {
        setSosCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setSosCallTimer(0);
    }
    return () => clearInterval(interval);
  }, [isGlobalSOSActive]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Misconduct Report State
  const [reportDriver, setReportDriver] = useState('');
  const [reportType, setReportType] = useState('reckless');
  const [reportDesc, setReportDesc] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSubmitted(true);
    onAddNotification("🚨 Safety report submitted. Alstom Security & HR have been notified.");
    
    setTimeout(() => {
      setReportSubmitted(false);
      setReportDriver('');
      setReportDesc('');
    }, 4000);
  };

  // Past Rides Feedback Review State
  const [pendingReviews, setPendingReviews] = useState([
    { id: 'rev-1', date: '2026-06-04', driverName: 'Sanjay Kumar', route: 'Madeemaguda → Kokapet' },
    { id: 'rev-2', date: '2026-06-03', driverName: 'Ananya Roy', route: 'Kondapur → Kokapet' }
  ]);

  const handleReviewDriver = (id: string, rating: number) => {
    setPendingReviews((prev) => prev.filter((r) => r.id !== id));
    onAddNotification(`⭐ Thank you for rating! Captain rated ${rating} Stars.`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Page Header */}
      <div className="glass-card">
        <h2 style={{ color: '#000000', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-poppins)' }}>
          <Shield color="var(--accent)" size={22} /> Passenger Safety & Trust Portal
        </h2>
        <p style={{ color: 'var(--text-sub)', fontSize: '0.9rem' }}>
          Your safety is our top corporate priority. Monitor security coordinates, alert dispatcher response cells, and manage ride ratings.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'flex-start' }}>
        
        {/* LEFT COLUMN: Large SOS Controller Widget */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="glass-card" style={{
            background: isGlobalSOSActive 
              ? 'linear-gradient(135deg, rgba(255, 68, 68, 0.25) 0%, rgba(13, 89, 214, 0.08) 100%)'
              : 'rgba(13, 89, 214, 0.04)',
            border: isGlobalSOSActive ? '1px solid #FF4444' : '1px solid var(--border-glass)',
            textAlign: 'center',
            padding: '30px'
          }}>
            <h3 style={{ color: '#000000', fontFamily: 'var(--font-poppins)', marginBottom: '8px' }}>
              Corporate Emergency SOS Cell
            </h3>
            <p style={{ color: 'var(--text-sub)', fontSize: '0.8rem', marginBottom: '24px', maxWidth: '380px', margin: '0 auto 24px' }}>
              Press the button below in case of any en-route emergency. ASCR security dispatchers will contact you instantly via VoIP.
            </p>

            <button 
              className="sos-pulse-button" 
              onClick={onToggleGlobalSOS}
              style={{
                backgroundColor: isGlobalSOSActive ? '#00D084' : '#FF4444',
                boxShadow: isGlobalSOSActive ? '0 0 0 0 rgba(0, 208, 132, 0.7)' : '',
                animation: isGlobalSOSActive ? 'sosPulseGreen 1.6s infinite' : 'sosPulse 1.6s infinite'
              }}
            >
              {isGlobalSOSActive ? 'DEACTIVATE' : 'SOS'}
            </button>

            {/* Custom keyframes for green deactivation pulse */}
            <style>{`
              @keyframes sosPulseGreen {
                0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 208, 132, 0.7); }
                70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(0, 208, 132, 0); }
                100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 208, 132, 0); }
              }
            `}</style>

            {/* SOS ACTIVE SIMULATION STATUS */}
            {isGlobalSOSActive && (
              <div style={{ marginTop: '24px', borderTop: '1px dashed rgba(255, 68, 68, 0.3)', paddingTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', color: '#FF4444', fontWeight: 700, fontSize: '0.9rem', marginBottom: '6px' }}>
                  <AlertCircle size={18} className="pulse-danger" /> SOS BROADCAST ACTIVE
                </div>
                
                <p style={{ fontSize: '0.75rem', color: 'var(--text-sub)', marginBottom: '14px' }}>
                  Live coordinates broadcasted to: <strong>ASCR Room #B3 (Gachibowli HQ)</strong>
                </p>

                {/* Call Status Box */}
                <div style={{ 
                  background: 'rgba(13, 89, 214, 0.08)', 
                  border: '1px solid rgba(255, 68, 68, 0.3)', 
                  borderRadius: '12px', 
                  padding: '12px' 
                }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>SECURITY VoIP LINE</span>
                  <h4 style={{ color: '#000000', margin: '4px 0' }}>ASCR Dispatcher Helpline</h4>
                  <div style={{ fontSize: '1.2rem', color: '#FF4444', fontWeight: 600 }}>{formatTimer(sosCallTimer)}</div>
                  
                  {/* VoIP log feed simulation */}
                  <div style={{ textAlign: 'left', marginTop: '10px', fontSize: '0.7rem', color: 'var(--text-main)', background: 'rgba(13, 89, 214, 0.05)', padding: '6px 8px', borderRadius: '4px' }}>
                    <strong>ASCR Log:</strong> GPS tracked. Securing team dispatch. Keep line open.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Emergency Contacts card */}
          <div className="glass-card">
            <h3 style={{ color: '#000000', marginBottom: '14px', fontFamily: 'var(--font-poppins)' }}>
              Emergency Broadcast Contacts
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="list-item-glass" style={{ margin: 0, padding: '10px 14px' }}>
                <div>
                  <h4 style={{ color: '#000000', fontSize: '0.85rem' }}>Alstom Security Control Room</h4>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>Corporate Internal Helpdesk</span>
                </div>
                <button className="btn btn-outline btn-icon-only" style={{ width: '32px', height: '32px' }}>
                  <Phone size={14} />
                </button>
              </div>

              <div className="list-item-glass" style={{ margin: 0, padding: '10px 14px' }}>
                <div>
                  <h4 style={{ color: '#000000', fontSize: '0.85rem' }}>Hyderabad Traffic Control</h4>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>Local City Police Assistance</span>
                </div>
                <button className="btn btn-outline btn-icon-only" style={{ width: '32px', height: '32px' }}>
                  <Phone size={14} />
                </button>
              </div>

              <div className="list-item-glass" style={{ margin: 0, padding: '10px 14px' }}>
                <div>
                  <h4 style={{ color: '#000000', fontSize: '0.85rem' }}>HR Employee Support Helpline</h4>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>Workplace Grievances</span>
                </div>
                <button className="btn btn-outline btn-icon-only" style={{ width: '32px', height: '32px' }}>
                  <Phone size={14} />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Incident Misconduct Report & Rating History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Incident Report Form */}
          <div className="glass-card">
            <h3 style={{ color: '#000000', marginBottom: '14px', fontFamily: 'var(--font-poppins)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={18} color="var(--primary-light)" /> Log Incident/Misconduct
            </h3>

            {reportSubmitted ? (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <CheckCircle size={40} color="#00D084" style={{ margin: '0 auto 12px' }} />
                <h4 style={{ color: '#000000' }}>Safety Report Logged</h4>
                <p style={{ color: 'var(--text-sub)', fontSize: '0.75rem', marginTop: '6px' }}>
                  Incident logged under Ticket Ref #AL-SEC-2026-{Math.floor(1000 + Math.random()*9000)}. Corporate Safety will contact you.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReport} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Driver/Captain Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter driver's name or vehicle plate" 
                    className="form-input"
                    value={reportDriver}
                    onChange={(e) => setReportDriver(e.target.value)}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Incident Category</label>
                    <select 
                      className="form-input form-select"
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                    >
                      <option value="reckless">Reckless / Speeding driving</option>
                      <option value="behavior">Verbal Misconduct</option>
                      <option value="vehicle">Vehicle Mismatch (Plate mismatch)</option>
                      <option value="route">Unauthorized detour route</option>
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Detailed Incident Log</label>
                  <textarea 
                    rows={3} 
                    required 
                    placeholder="Provide description of event (include timings and junctions)..." 
                    className="form-input"
                    style={{ resize: 'none' }}
                    value={reportDesc}
                    onChange={(e) => setReportDesc(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-danger" style={{ width: '100%' }}>
                  Submit Incident to Security Board
                </button>
              </form>
            )}
          </div>

          {/* Pending Reviews Ratings system */}
          {pendingReviews.length > 0 && (
            <div className="glass-card">
              <h3 style={{ color: '#000000', marginBottom: '14px', fontFamily: 'var(--font-poppins)' }}>
                Pending Ride Reviews
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {pendingReviews.map((rev) => (
                  <div key={rev.id} className="list-item-glass" style={{ margin: 0, padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                      <div>
                        <h4 style={{ color: '#000000', fontSize: '0.85rem' }}>Captain {rev.driverName}</h4>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>Route: {rev.route} • {rev.date}</span>
                      </div>
                      <span className="badge badge-primary" style={{ fontSize: '0.6rem' }}>PENDING RATING</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-glass)', paddingTop: '8px', width: '100%', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>Rate Safety & Comfort:</span>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => handleReviewDriver(rev.id, star)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--warning)' }}
                          >
                            <Star size={16} fill="none" stroke="currentColor" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
