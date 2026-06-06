import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Car, 
  Phone, 
  Shield, 
  Settings, 
  Bell, 
  AlertTriangle, 
  Menu, 
  X,
  LogOut
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { PassengerHub } from './components/PassengerHub';
import { DriverHub } from './components/DriverHub';
import { DirectCallHub } from './components/DirectCallHub';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginScreen } from './components/LoginScreen';
import { ThreeBackground } from './components/ThreeBackground';

interface Ride {
  id: string;
  driverName: string;
  driverAvatar: string;
  rating: number;
  completedCommutes: number;
  vehicleModel: string;
  vehicleColor: string;
  licensePlate: string;
  pickup: string;
  drop: string;
  time: string;
  availableSeats: number;
  pricePerSeat: number;
  carbonSaved: number;
  routeType: 'direct' | 'optimized';
  waypoints: string[];
  schedule: string;
  passengers?: Array<{ name: string; id: string; email: string }>;
}

interface Notification {
  id: string;
  message: string;
}

function App() {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState({
    name: 'Sri Krishna',
    id: 'AL-8902',
    email: 'sri.krishna@alstomgroup.com',
    phone: '+91 98765 43210',
  });

  // Navigation
  const [activeTab, setActiveTab] = useState<'dashboard' | 'commute' | 'call' | 'safety' | 'admin'>('dashboard');
  const [commuteMode, setCommuteMode] = useState<'passenger' | 'driver'>('passenger');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSidebarItems, setShowSidebarItems] = useState(true);

  // Profile Edit Modal States
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileName, setProfileName] = useState(currentEmployee.name);
  const [profileEmail, setProfileEmail] = useState(currentEmployee.email);
  const [profilePhone, setProfilePhone] = useState(currentEmployee.phone);
  const [profileEmpId, setProfileEmpId] = useState(currentEmployee.id);

  const handleOpenProfileModal = () => {
    setProfileName(currentEmployee.name);
    setProfileEmail(currentEmployee.email);
    setProfilePhone(currentEmployee.phone || '+91 98765 43210');
    setProfileEmpId(currentEmployee.id);
    setShowProfileModal(true);
  };

  const handleNavigate = (tab: string) => {
    if (tab === 'passenger') {
      setActiveTab('commute');
      setCommuteMode('passenger');
    } else if (tab === 'driver') {
      setActiveTab('commute');
      setCommuteMode('driver');
    } else {
      setActiveTab(tab as any);
    }
  };

  // Global Personal Dashboard Statistics
  const [stats, setStats] = useState({
    co2Saved: 148,
    moneySaved: 4850,
    ridesShared: 26,
    hoursSaved: 18,
  });

  // Pre-loaded Leaderboard Data
  const leaderboard = {
    ecoWarriors: [
      { name: 'Rohit Verma', dept: 'R&D Engineering', co2: 242, avatar: 'R' },
      { name: 'Shalini Sen', dept: 'HR Talent', co2: 210, avatar: 'S' },
      { name: 'Sameer Khan', dept: 'Operations', co2: 198, avatar: 'S' },
      { name: 'Sri Krishna', dept: 'Engineering', co2: 148, avatar: 'SK' },
      { name: 'Priya Joshi', dept: 'Finance Cell', co2: 124, avatar: 'P' },
    ],
    socialButterflies: [
      { name: 'Vikram Seth', dept: 'Legal Affairs', rides: 42, avatar: 'V' },
      { name: 'Rohit Verma', dept: 'R&D Engineering', rides: 39, avatar: 'R' },
      { name: 'Meera Deshmukh', dept: 'Sales', rides: 31, avatar: 'M' },
    ]
  };

  // Pre-loaded Shared Rides database
  const [availableRides, setAvailableRides] = useState<Ride[]>([
    {
      id: 'rd-101',
      driverName: 'Rohan Sharma',
      driverAvatar: 'R',
      rating: 4.9,
      completedCommutes: 142,
      vehicleModel: 'Eco-SUV',
      vehicleColor: 'Alstom Blue',
      licensePlate: 'TS 07 AL 8920',
      pickup: 'Madeenaguda',
      drop: 'Kokapet Alstom HQ',
      time: '08:30 AM',
      availableSeats: 3,
      pricePerSeat: 60,
      carbonSaved: 5.4,
      routeType: 'optimized',
      waypoints: ['Hafeezpet Flyover', 'ORR Junction'],
      schedule: 'Mon-Fri Regular',
      passengers: []
    },
    {
      id: 'rd-104',
      driverName: 'Sri Krishna',
      driverAvatar: 'SK',
      rating: 4.8,
      completedCommutes: 26,
      vehicleModel: 'Eco-Sedan',
      vehicleColor: 'Alstom Blue',
      licensePlate: 'TS 08 AL 8902',
      pickup: 'Madeenaguda',
      drop: 'Kokapet Alstom HQ',
      time: '08:30 AM',
      availableSeats: 2,
      pricePerSeat: 60,
      carbonSaved: 5.4,
      routeType: 'optimized',
      waypoints: ['Hafeezpet Flyover', 'ORR Junction'],
      schedule: 'Mon-Fri Regular',
      passengers: [
        { name: 'Karthik Rao', id: 'AL-3091', email: 'karthik.rao@alstomgroup.com' }
      ]
    },
    {
      id: 'rd-102',
      driverName: 'Meera Deshmukh',
      driverAvatar: 'M',
      rating: 4.8,
      completedCommutes: 89,
      vehicleModel: 'Eco-Sedan',
      vehicleColor: 'Eco Green',
      licensePlate: 'TS 08 AL 4120',
      pickup: 'Kondapur',
      drop: 'Kokapet Alstom HQ',
      time: '08:45 AM',
      availableSeats: 2,
      pricePerSeat: 50,
      carbonSaved: 4.8,
      routeType: 'optimized',
      waypoints: ['Kothaguda Circle', 'ORR Entrance'],
      schedule: 'Mon-Fri Regular',
      passengers: []
    },
    {
      id: 'rd-103',
      driverName: 'Sanjay Kumar',
      driverAvatar: 'S',
      rating: 4.5,
      completedCommutes: 210,
      vehicleModel: 'Eco-Hatchback',
      vehicleColor: 'Safety Red',
      licensePlate: 'TS 09 AL 6071',
      pickup: 'Miyapur',
      drop: 'Hi-tech City Office',
      time: '08:15 AM',
      availableSeats: 1,
      pricePerSeat: 40,
      carbonSaved: 3.2,
      routeType: 'direct',
      waypoints: ['Hafeezpet Flyover'],
      schedule: 'Mon, Wed, Fri',
      passengers: []
    }
  ]);

  // Passenger active booking state (for tracking)
  const [activeRide, setActiveRide] = useState<Ride | null>(null);

  // Push Notifications toaster array
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Trigger push warning toaster
  const handleAddNotification = (message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications((prev) => [...prev, { id, message }]);

    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((notif) => notif.id !== id));
    }, 5000);
  };

  const handleBookRide = (ride: Ride) => {
    setActiveRide(ride);
    // Deduct one seat
    setAvailableRides((prev) =>
      prev.map((r) => {
        if (r.id === ride.id) {
          const currentPassengers = r.passengers || [];
          return { 
            ...r, 
            availableSeats: Math.max(0, r.availableSeats - 1),
            passengers: [...currentPassengers, {
              name: currentEmployee.name,
              id: currentEmployee.id,
              email: currentEmployee.email
            }]
          };
        }
        return r;
      })
    );
  };

  // Driver route creator callback
  const handleCreateRide = (newRide: Ride) => {
    setAvailableRides((prev) => [
      { ...newRide, passengers: [] },
      ...prev
    ]);
  };

  const handleUpdateRide = (updatedRide: Ride) => {
    setAvailableRides((prev) =>
      prev.map((r) => (r.id === updatedRide.id ? updatedRide : r))
    );
  };

  const handleDeleteRide = (rideId: string) => {
    setAvailableRides((prev) => prev.filter((r) => r.id !== rideId));
  };

  // Global dashboard statistics incrementor (on successful booking / trip completion)
  const handleUpdateStats = (co2Offset: number, costOffset: number, rideCount: number) => {
    setStats((prev) => ({
      co2Saved: Number((prev.co2Saved + co2Offset).toFixed(1)),
      moneySaved: prev.moneySaved + costOffset,
      ridesShared: prev.ridesShared + rideCount,
      hoursSaved: prev.hoursSaved + 2 // Estimate 2 hours saved by pooling priority lanes
    }));
  };

  const handleLoginSuccess = (user: { name: string; id: string; email: string }) => {
    setCurrentEmployee({ ...user, phone: '+91 98765 43210' });
    setIsLoggedIn(true);
    handleAddNotification(`🔑 Welcome, logged in as ${user.name}`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('dashboard');
    handleAddNotification("🔒 Signed out of commute dashboard");
  };

  // Pre-load a notification on load to make it look alive
  useEffect(() => {
    setTimeout(() => {
      if (isLoggedIn) {
        handleAddNotification("🌱 Commute Alert: Traffic ORR Clear. Carpooling saves 14 mins today.");
      }
    }, 4000);
  }, [isLoggedIn]);

  // If not logged in, render the interactive 3D LoginScreen
  if (!isLoggedIn) {
    return (
      <>
        <LoginScreen onLoginSuccess={handleLoginSuccess} />
        {/* Toast Notification for login flow */}
        <div className="toast-container">
          {notifications.map((notif) => (
            <div key={notif.id} className="toast">
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: 'var(--danger)',
                alignSelf: 'center',
                boxShadow: '0 0 10px rgba(255,68,68,0.8)'
              }} />
              <div style={{ fontSize: '0.8rem', fontWeight: 500, color: '#000000', lineHeight: '1.4' }}>
                {notif.message}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <div className="app-container">
      {/* 3D Ride Network Background Animation */}
      <ThreeBackground />
      
      {/* SIDEBAR NAVIGATION */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        
        {/* Logo Branding */}
        <div 
          className="logo-container" 
          style={{ 
            marginBottom: '32px', 
            padding: '8px',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-glass)',
            display: 'flex',
            alignItems: 'center',
            transition: 'all 0.2s ease',
            width: '100%'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              fontSize: '1.4rem',
              color: '#000000',
              letterSpacing: '1px'
            }}>
              ALST
            </span>
            <svg width="22" height="22" viewBox="0 0 100 100" style={{ margin: '0 -2px', transform: 'rotate(-45deg)' }}>
              {/* Outer red swoosh 1 */}
              <path
                d="M 50,12 A 38,38 0 0,1 88,50 A 38,38 0 0,1 50,88 A 38,38 0 0,1 22,76"
                fill="none"
                stroke="#E30613"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Inner red swoosh 2 */}
              <path
                d="M 50,32 A 18,18 0 0,0 32,50 A 18,18 0 0,0 50,68 A 18,18 0 0,0 68,50"
                fill="none"
                stroke="#E30613"
                strokeWidth="14"
                strokeLinecap="round"
              />
            </svg>
            <span style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              fontSize: '1.4rem',
              color: '#000000',
              letterSpacing: '1px',
              marginLeft: '-2px'
            }}>
              M
            </span>
            <span className="logo-sub" style={{ 
              marginLeft: '4px', 
              fontSize: '0.65rem',
              background: 'var(--accent)',
              color: 'white',
              padding: '2px 6px',
              borderRadius: '4px',
              fontWeight: 700,
              letterSpacing: '0.05em'
            }}>
              RideShare
            </span>
          </div>
        </div>

        {/* Sidebar Nav Items */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, marginTop: '16px' }}>
          <div 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => { handleNavigate('dashboard'); setIsSidebarOpen(false); }}
          >
            <LayoutDashboard size={18} /> Dashboard
          </div>

          <div 
            className={`nav-item ${activeTab === 'commute' ? 'active' : ''}`}
            onClick={() => { handleNavigate('passenger'); setIsSidebarOpen(false); }}
          >
            <Car size={18} /> Commute Hub
          </div>

          <div 
            className={`nav-item ${activeTab === 'call' ? 'active' : ''}`}
            onClick={() => { handleNavigate('call'); setIsSidebarOpen(false); }}
          >
            <Phone size={18} /> Direct Connect
          </div>
        </div>

        {/* Sidebar bottom: Log Out & Profile Footer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--border-glass)', paddingTop: '16px' }}>
          
          <div 
            className="nav-item" 
            style={{ margin: 0, color: 'var(--danger)' }}
            onClick={handleLogout}
          >
            <LogOut size={18} /> Log Out
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingLeft: '8px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary), var(--accent))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}>
              {currentEmployee.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h4 style={{ color: '#000000', fontSize: '0.85rem' }}>{currentEmployee.name}</h4>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>ID: {currentEmployee.id}</span>
            </div>
          </div>

        </div>

      </aside>

      {/* MAIN LAYOUT WRAPPER */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
        
        {/* TOP HEADER */}
        <header className="top-header">
          
          {/* Mobile hamburger menu toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button 
              className="btn-icon-only" 
              style={{ display: 'none' }} // Controlled by CSS media queries
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              id="mobile-nav-toggle"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Right Header Actions */}
          <div className="header-actions">
            
            {/* Notification bell */}
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <div className="btn-icon-only">
                <Bell size={18} />
              </div>
              <div style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: 'var(--danger)',
                border: '2px solid var(--bg-deep)'
              }} />
            </div>

            {/* User details badge */}
            <div className="profile-trigger" onClick={handleOpenProfileModal}>
              <div className="profile-avatar">{currentEmployee.name.split(' ').map(n => n[0]).join('')}</div>
              <span className="profile-name" style={{ color: '#000000' }}>{currentEmployee.name}</span>
            </div>

          </div>

        </header>

        {/* MAIN DISPLAY VIEWPORT */}
        <main className="main-content">
          
          {activeTab === 'dashboard' && (
            <Dashboard 
              stats={stats} 
              leaderboard={leaderboard}
              onNavigate={handleNavigate} 
            />
          )}

          {activeTab === 'commute' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Hub Mode Segmented Switcher */}
              <div style={{
                display: 'inline-flex',
                background: 'rgba(13, 89, 214, 0.08)',
                border: '1px solid var(--border-glass)',
                borderRadius: '12px',
                padding: '4px',
                alignSelf: 'flex-start',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 20px rgba(13, 89, 214, 0.06)'
              }}>
                <button 
                  className="btn"
                  style={{ 
                    background: commuteMode === 'passenger' ? 'var(--primary)' : 'transparent',
                    color: 'white',
                    border: 'none',
                    padding: '8px 24px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    boxShadow: commuteMode === 'passenger' ? '0 4px 12px var(--primary-glow)' : 'none',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => setCommuteMode('passenger')}
                >
                  Passenger: Find a Ride
                </button>
                <button 
                  className="btn"
                  style={{ 
                    background: commuteMode === 'driver' ? 'var(--primary)' : 'transparent',
                    color: 'white',
                    border: 'none',
                    padding: '8px 24px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    boxShadow: commuteMode === 'driver' ? '0 4px 12px var(--primary-glow)' : 'none',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => setCommuteMode('driver')}
                >
                  Captain: Offer a Ride
                </button>
              </div>

              {/* View Components */}
              {commuteMode === 'passenger' ? (
                <PassengerHub
                  availableRides={availableRides}
                  onBookRide={handleBookRide}
                  activeRide={activeRide}
                  onCancelActiveRide={() => setActiveRide(null)}
                  onAddNotification={handleAddNotification}
                  currentEmployee={currentEmployee}
                  onUpdateStats={handleUpdateStats}
                  onNavigate={handleNavigate}
                />
              ) : (
                <DriverHub
                  currentEmployee={currentEmployee}
                  onCreateRide={handleCreateRide}
                  onAddNotification={handleAddNotification}
                  availableRides={availableRides}
                  onUpdateRide={handleUpdateRide}
                  onDeleteRide={handleDeleteRide}
                />
              )}

            </div>
          )}

          {activeTab === 'call' && (
            <DirectCallHub
              onAddNotification={handleAddNotification}
              onBookCustomRide={(customRide) => {
                setActiveRide(customRide);
                handleNavigate('passenger');
              }}
            />
          )}

          {activeTab === 'admin' && (
            <AdminDashboard />
          )}

        </main>

      </div>

      {/* GLOBAL PUSH NOTIFICATION ALERTS TOASTER */}
      <div className="toast-container">
        {notifications.map((notif) => (
          <div key={notif.id} className="toast">
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: notif.message.includes('🚨') || notif.message.includes('⚠️') ? 'var(--danger)' : '#00D084',
              alignSelf: 'center',
              boxShadow: notif.message.includes('🚨') ? '0 0 10px rgba(255,68,68,0.8)' : '0 0 10px rgba(0,208,132,0.8)'
            }} />
            <div style={{ fontSize: '0.8rem', fontWeight: 500, color: '#000000', lineHeight: '1.4' }}>
              {notif.message}
            </div>
          </div>
        ))}
      </div>

      {/* PROFILE EDIT MODAL */}
      {showProfileModal && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px', padding: '24px' }}>
            <h3 style={{ marginBottom: '16px', color: '#000000', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
              👤 Update Profile Information
            </h3>
            
            <div className="form-group" style={{ marginBottom: '14px' }}>
              <label className="form-label" style={{ color: '#000000', fontWeight: 600 }}>Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={profileName} 
                onChange={(e) => setProfileName(e.target.value)} 
                style={{ color: '#000000' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '14px' }}>
              <label className="form-label" style={{ color: '#000000', fontWeight: 600 }}>Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                value={profileEmail} 
                onChange={(e) => setProfileEmail(e.target.value)} 
                style={{ color: '#000000' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '14px' }}>
              <label className="form-label" style={{ color: '#000000', fontWeight: 600 }}>Phone Number</label>
              <input 
                type="text" 
                className="form-input" 
                value={profilePhone} 
                onChange={(e) => setProfilePhone(e.target.value)} 
                style={{ color: '#000000' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '14px' }}>
              <label className="form-label" style={{ color: '#000000', fontWeight: 600 }}>Employee ID</label>
              <input 
                type="text" 
                className="form-input" 
                value={profileEmpId} 
                onChange={(e) => setProfileEmpId(e.target.value)} 
                style={{ color: '#000000' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px', justifyContent: 'flex-end' }}>
              <button 
                className="btn btn-outline" 
                onClick={() => setShowProfileModal(false)}
                style={{ padding: '8px 16px', borderRadius: '8px', color: '#000000' }}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={() => {
                  setCurrentEmployee({
                    name: profileName,
                    email: profileEmail,
                    phone: profilePhone,
                    id: profileEmpId
                  });
                  setShowProfileModal(false);
                  handleAddNotification("✨ Profile updated successfully!");
                }}
                style={{ padding: '8px 16px', borderRadius: '8px' }}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
