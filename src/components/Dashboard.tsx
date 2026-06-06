import React from 'react';
import { Premium3DCinematicAnimation } from './Premium3DCinematicAnimation';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Shield, ShieldAlert, Award, TrendingUp, Users, Heart, PiggyBank, Leaf, Clock, ArrowRight, Star } from 'lucide-react';

interface DashboardProps {
  stats: {
    co2Saved: number;
    moneySaved: number;
    ridesShared: number;
    hoursSaved: number;
  };
  leaderboard: {
    ecoWarriors: Array<{ name: string; dept: string; co2: number; avatar: string }>;
    socialButterflies: Array<{ name: string; dept: string; rides: number; avatar: string }>;
  };
  onNavigate: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, leaderboard, onNavigate }) => {
  // Chart data: Commute Cost Comparison Over 6 Months
  const costData = [
    { month: 'Jan', SoloCost: 3200, CarpoolCost: 1200, SoloTime: 54, CarpoolTime: 38 },
    { month: 'Feb', SoloCost: 3000, CarpoolCost: 1100, SoloTime: 56, CarpoolTime: 39 },
    { month: 'Mar', SoloCost: 3500, CarpoolCost: 1300, SoloTime: 58, CarpoolTime: 40 },
    { month: 'Apr', SoloCost: 3100, CarpoolCost: 1150, SoloTime: 52, CarpoolTime: 36 },
    { month: 'May', SoloCost: 2900, CarpoolCost: 1050, SoloTime: 51, CarpoolTime: 35 },
    { month: 'Jun', SoloCost: 3400, CarpoolCost: 1250, SoloTime: 55, CarpoolTime: 37 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Welcome / Hero Banner */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(13, 89, 214, 0.1) 0%, rgba(13, 89, 214, 0.02) 100%)',
        border: '1px solid rgba(13, 89, 214, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px',
        padding: '30px'
      }}>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <span className="badge badge-accent" style={{ marginBottom: '12px' }}>🌱 ECO-ACTIVE EMPLOYEE</span>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', fontFamily: 'var(--font-poppins)', marginBottom: '8px' }}>
            Welcome back, Captain Alstom!
          </h2>
          <p style={{ color: 'var(--text-sub)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            Your carpooling efforts have offset major carbon emissions this month.
          </p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <button className="btn btn-primary" onClick={() => onNavigate('passenger')}>
              Find a Ride <ArrowRight size={16} />
            </button>
            <button className="btn btn-outline" onClick={() => onNavigate('driver')}>
              Create a Ride
            </button>
          </div>
        </div>
        
        {/* Premium 3D Animation Visual */}
        <div style={{
          width: '280px',
          height: '220px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '12px',
          overflow: 'hidden',
        }}>
          <Premium3DCinematicAnimation showSlogans={false} />
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="metrics-row">
        <div className="glass-card metric-card interactive">
          <div className="metric-icon-box accent">
            <Leaf size={24} />
          </div>
          <div className="metric-info">
            <h4>Carbon Reduced</h4>
            <div className="metric-value">{stats.co2Saved} kg</div>
            <div className="metric-change positive">
              <TrendingUp size={12} /> +12% from last week
            </div>
          </div>
        </div>

        <div className="glass-card metric-card interactive">
          <div className="metric-icon-box primary">
            <PiggyBank size={24} />
          </div>
          <div className="metric-info">
            <h4>Fuel Cost Saved</h4>
            <div className="metric-value">₹{stats.moneySaved}</div>
            <div className="metric-change positive">
              <TrendingUp size={12} /> Saved ₹840 this week
            </div>
          </div>
        </div>

        <div className="glass-card metric-card interactive">
          <div className="metric-icon-box warning">
            <Users size={24} />
          </div>
          <div className="metric-info">
            <h4>Shared Commutes</h4>
            <div className="metric-value">{stats.ridesShared} Rides</div>
            <div className="metric-change positive">
              <TrendingUp size={12} /> 14 active days
            </div>
          </div>
        </div>

        <div className="glass-card metric-card interactive">
          <div className="metric-icon-box primary" style={{ color: '#00D2FF', backgroundColor: 'rgba(0, 210, 255, 0.1)' }}>
            <Clock size={24} />
          </div>
          <div className="metric-info">
            <h4>Traffic Hours Saved</h4>
            <div className="metric-value">{stats.hoursSaved} Hrs</div>
            <div className="metric-change positive">
              <TrendingUp size={12} /> Avoided peak toll traffic
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts & Leaderboards Row */}
      <div className="grid-2">
        
        {/* Cost Savings Area Chart */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h3 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-poppins)' }}>Commute Expenses Savings</h3>
              <p style={{ color: 'var(--text-sub)', fontSize: '0.8rem' }}>Monthly cost comparison: Solo Commute vs. Alstom Carpool (INR)</p>
            </div>
            <span className="badge badge-accent">
              Avg. 63% Saved
            </span>
          </div>

          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={costData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="soloColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#FF4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="carpoolColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D084" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00D084" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(13, 89, 214, 0.08)" />
                <XAxis dataKey="month" stroke="var(--text-sub)" fontSize={11} />
                <YAxis stroke="var(--text-sub)" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid rgba(13, 89, 214, 0.15)', 
                    borderRadius: '8px'
                  }}
                  itemStyle={{ color: '#000000' }}
                  labelStyle={{ color: '#000000' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', color: 'var(--text-main)' }} />
                <Area type="monotone" name="Driving Solo (Expense)" dataKey="SoloCost" stroke="#FF4444" fillOpacity={1} fill="url(#soloColor)" strokeWidth={2} />
                <Area type="monotone" name="Carpooling (Expense)" dataKey="CarpoolCost" stroke="#00D084" fillOpacity={1} fill="url(#carpoolColor)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Commute Time Savings Chart */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h3 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-poppins)' }}>Commute Time Savings</h3>
              <p style={{ color: 'var(--text-sub)', fontSize: '0.8rem' }}>Average daily transit duration (Minutes per trip)</p>
            </div>
            <span className="badge badge-primary">
              18m Saved/Day
            </span>
          </div>

          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(13, 89, 214, 0.08)" />
                <XAxis dataKey="month" stroke="var(--text-sub)" fontSize={11} />
                <YAxis stroke="var(--text-sub)" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid rgba(13, 89, 214, 0.15)', 
                    borderRadius: '8px'
                  }}
                  itemStyle={{ color: '#000000' }}
                  labelStyle={{ color: '#000000' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar name="Solo (Traffic delays)" dataKey="SoloTime" fill="rgba(0, 102, 255, 0.3)" radius={[4, 4, 0, 0]} />
                <Bar name="Carpool (Priority Lanes)" dataKey="CarpoolTime" fill="#00D2FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
