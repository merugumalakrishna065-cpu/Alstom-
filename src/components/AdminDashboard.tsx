import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ShieldCheck, Users, TreeDeciduous, Car, FileText, CheckCircle, XCircle, Search, RefreshCw, Star } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  // Mock HR global analytics stats
  const [stats, setStats] = useState({
    activeEmployees: 1420,
    soloCommuteReduction: 42, // percent
    carbonSavedTotal: 5240, // kg CO2
    activeCarpoolsNow: 34
  });

  // Recharts: Department Participation comparison
  const deptData = [
    { name: 'Engineering', activeUsers: 680, carbonSaved: 2800 },
    { name: 'R&D Dept', activeUsers: 340, carbonSaved: 1240 },
    { name: 'Operations', activeUsers: 210, carbonSaved: 780 },
    { name: 'HR / Admin', activeUsers: 110, carbonSaved: 290 },
    { name: 'Finance', activeUsers: 80, carbonSaved: 130 },
  ];

  // Recharts: Monthly Carbon offset growth
  const carbonGrowthData = [
    { month: 'Jan', co2: 840 },
    { month: 'Feb', co2: 1290 },
    { month: 'Mar', co2: 2420 },
    { month: 'Apr', co2: 3100 },
    { month: 'May', co2: 4480 },
    { month: 'Jun', co2: 5240 },
  ];

  // Live active carpools list
  const [activeCommutes, setActiveCommutes] = useState([
    { id: 'AC-309', driver: 'Rohit Verma', route: 'Madeemaguda → Kokapet', seats: '3/4', status: 'En-route (ORR)', time: '08:45 AM' },
    { id: 'AC-124', driver: 'Shalini Sen', route: 'Kondapur → Kokapet', seats: '2/4', status: 'Boarding waypoints', time: '08:50 AM' },
    { id: 'AC-501', driver: 'Vikram Seth', route: 'Miyapur Metro → Kokapet', seats: '1/3', status: 'Departed', time: '09:05 AM' }
  ]);

  // Issue reporting & Verification queue (HR Admin actions!)
  const [verificationTickets, setVerificationTickets] = useState([
    { id: 'TKT-8902', name: 'Varun Grover (Cap-R&D)', docType: 'Driver License & Insurance', status: 'Pending Review', reason: 'New Registration' },
    { id: 'TKT-4122', name: 'Prashant Roy (Cap-Ops)', docType: 'Misconduct Report', status: 'Pending Review', reason: 'Reckless Speeding Flag' }
  ]);

  // HR Action: Approve verification/Resolve incident
  const handleResolveTicket = (id: string, action: 'approve' | 'flag') => {
    setVerificationTickets((prev) =>
      prev.map((tkt) => {
        if (tkt.id === id) {
          return {
            ...tkt,
            status: action === 'approve' ? 'Resolved (Approved)' : 'Flagged (Suspended)'
          };
        }
        return tkt;
      })
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Page Header */}
      <div className="glass-card">
        <h2 style={{ color: '#000000', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-poppins)' }}>
          <ShieldCheck size={22} color="var(--primary)" /> Corporate Admin Command Center
        </h2>
        <p style={{ color: 'var(--text-sub)', fontSize: '0.9rem' }}>
          HR Operations & Safety portal. Monitor environmental impact indices, verify driver credentials, and resolve safety flags.
        </p>
      </div>

      {/* Global Stat cards */}
      <div className="metrics-row">
        <div className="glass-card metric-card interactive">
          <div className="metric-icon-box primary">
            <Users size={24} />
          </div>
          <div className="metric-info">
            <h4>Carpool Users</h4>
            <div className="metric-value">{stats.activeEmployees} Peers</div>
            <div className="metric-change positive">60% target adoption</div>
          </div>
        </div>

        <div className="glass-card metric-card interactive">
          <div className="metric-icon-box accent">
            <TreeDeciduous size={24} />
          </div>
          <div className="metric-info">
            <h4>Total Carbon Saved</h4>
            <div className="metric-value">{stats.carbonSavedTotal} kg CO₂</div>
            <div className="metric-change positive">+400kg this month</div>
          </div>
        </div>

        <div className="glass-card metric-card interactive">
          <div className="metric-icon-box primary" style={{ color: '#00D2FF', backgroundColor: 'rgba(0, 210, 255, 0.1)' }}>
            <Car size={24} />
          </div>
          <div className="metric-info">
            <h4>Solo Drive Reduction</h4>
            <div className="metric-value">-{stats.soloCommuteReduction}%</div>
            <div className="metric-change positive">Target: -60% within 3m</div>
          </div>
        </div>

        <div className="glass-card metric-card interactive">
          <div className="metric-icon-box warning">
            <RefreshCw size={24} className="animate-spin-slow" />
          </div>
          <div className="metric-info">
            <h4>Live Carpools Now</h4>
            <div className="metric-value">{stats.activeCarpoolsNow} Trips</div>
            <div className="metric-change positive">All transits monitored</div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid-2">
        
        {/* Line Chart: Monthly CO2 Savings growth */}
        <div className="glass-card">
          <h3 style={{ color: '#000000', fontFamily: 'var(--font-poppins)', marginBottom: '16px' }}>
            Corporate Carbon Offset Progression (kg CO₂)
          </h3>
          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={carbonGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                <XAxis dataKey="month" stroke="var(--text-sub)" fontSize={11} />
                <YAxis stroke="var(--text-sub)" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(13, 89, 214, 0.15)', borderRadius: '8px' }}
                  itemStyle={{ color: '#000000' }}
                  labelStyle={{ color: '#000000' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" name="Carbon Offset (Cumulative)" dataKey="co2" stroke="#00D084" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Department Active users */}
        <div className="glass-card">
          <h3 style={{ color: '#000000', fontFamily: 'var(--font-poppins)', marginBottom: '16px' }}>
            Departmental Participation Distribution
          </h3>
          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                <XAxis dataKey="name" stroke="var(--text-sub)" fontSize={10} />
                <YAxis stroke="var(--text-sub)" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(13, 89, 214, 0.15)', borderRadius: '8px' }}
                  itemStyle={{ color: '#000000' }}
                  labelStyle={{ color: '#000000' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar name="Active Carpoolers" dataKey="activeUsers" fill="rgba(0, 102, 255, 0.7)" radius={[4, 4, 0, 0]} />
                <Bar name="CO₂ Saved (kg)" dataKey="carbonSaved" fill="#00D2FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Grid: Live carpools list & Verification issues resolution */}
      <div className="grid-2">
        
        {/* Live Active Carpool Monitor */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ color: '#000000', fontFamily: 'var(--font-poppins)' }}>Live Commutes Monitor</h3>
            <span className="badge badge-accent">REAL-TIME GPS</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {activeCommutes.map((ac) => (
              <div key={ac.id} className="list-item-glass" style={{ margin: 0, padding: '12px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#000000' }}>{ac.driver}</span>
                    <span className="badge badge-primary" style={{ fontSize: '0.6rem', padding: '1px 4px' }}>{ac.id}</span>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)', marginTop: '2px', display: 'block' }}>
                    Route: {ac.route} • Departure: {ac.time}
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#00D084', display: 'block' }}>{ac.status}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>Seats: {ac.seats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HR Verification & Audit Queue */}
        <div className="glass-card">
          <h3 style={{ color: '#000000', fontFamily: 'var(--font-poppins)', marginBottom: '16px' }}>
            Safety & Credentials Audit Queue
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {verificationTickets.map((tkt) => (
              <div key={tkt.id} className="list-item-glass" style={{ margin: 0, padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ color: '#000000', fontSize: '0.85rem' }}>{tkt.name}</h4>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>Audit Request: {tkt.docType}</span>
                  </div>
                  <span className={`badge ${tkt.status.includes('Approved') ? 'badge-accent' : (tkt.status.includes('Flagged') ? 'badge-danger' : 'badge-warning')}`} style={{ fontSize: '0.65rem' }}>
                    {tkt.status}
                  </span>
                </div>

                <div style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>
                  Reason: <strong>{tkt.reason}</strong>
                </div>

                {tkt.status === 'Pending Review' && (
                  <div style={{ display: 'flex', gap: '10px', marginTop: '4px', borderTop: '1px solid var(--border-glass)', paddingTop: '8px' }}>
                    <button 
                      className="btn btn-accent" 
                      style={{ flex: 1, padding: '4px 8px', fontSize: '0.7rem' }}
                      onClick={() => handleResolveTicket(tkt.id, 'approve')}
                    >
                      Approve & Verify
                    </button>
                    <button 
                      className="btn btn-danger" 
                      style={{ flex: 1, padding: '4px 8px', fontSize: '0.7rem' }}
                      onClick={() => handleResolveTicket(tkt.id, 'flag')}
                    >
                      Flag & Suspend
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
