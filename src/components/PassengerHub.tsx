import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar, Clock, Car, Shield, AlertTriangle, Users, Navigation, Phone, MessageSquare, CreditCard, CheckCircle, RefreshCw, Star, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ThreeRouteVisualizer } from './ThreeRouteVisualizer';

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
  schedule: string; // Reliability
}

interface PassengerHubProps {
  availableRides: Ride[];
  onBookRide: (ride: Ride) => void;
  activeRide: Ride | null;
  onCancelActiveRide: () => void;
  onAddNotification: (msg: string) => void;
  currentEmployee: { name: string; id: string; email: string };
  onUpdateStats: (co2: number, money: number, rides: number) => void;
  onNavigate: (tab: string) => void;
}

export const PassengerHub: React.FC<PassengerHubProps> = ({
  availableRides,
  onBookRide,
  activeRide,
  onCancelActiveRide,
  onAddNotification,
  currentEmployee,
  onUpdateStats,
  onNavigate,
}) => {
  // Search parameters
  const [pickup, setPickup] = useState('madeenaguda');
  const [drop, setDrop] = useState('kokapet');
  const [isSearched, setIsSearched] = useState(false);
  const [filteredRides, setFilteredRides] = useState<Ride[]>([]);

  // Booking Flow States
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  const [paymentStep, setPaymentStep] = useState<'details' | 'processing' | 'success' | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'wallet'>('upi');
  const [isSplitPayment, setIsSplitPayment] = useState(false);
  const [selectedSplitPeers, setSelectedSplitPeers] = useState<string[]>([]);
  
  // Real-time tracking animation simulation states
  const [trackingProgress, setTrackingProgress] = useState(0);
  const [trackingSpeed, setTrackingSpeed] = useState(45);
  const [trackingETA, setTrackingETA] = useState(12);

  // Direct Call redirection
  const [nearbyDriversMode, setNearbyDriversMode] = useState(false);

  // Search logic
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearched(true);
    setNearbyDriversMode(false);

    const normPickup = pickup.trim().toLowerCase();
    const normDrop = drop.trim().toLowerCase();

    // Check if the search matches the target route (madeenaguda/madeemaguda -> kokapet)
    const isTargetRoute = (normPickup.includes('madeenaguda') || normPickup.includes('madeemaguda')) && normDrop.includes('kokapet');

    if (isTargetRoute) {
      // Find matching rides from availableRides database
      const matches = availableRides.filter((ride) => {
        const ridePickup = ride.pickup.toLowerCase();
        const rideDrop = ride.drop.toLowerCase();
        return (ridePickup.includes('madeenaguda') || ridePickup.includes('madeemaguda')) && rideDrop.includes('kokapet');
      });
      setFilteredRides(matches);
      if (matches.length === 0) {
        setNearbyDriversMode(true);
      }
    } else {
      setFilteredRides([]);
      setNearbyDriversMode(true);
    }
  };

  // Payment Confirmation
  const handleProcessPayment = () => {
    setPaymentStep('processing');
    setTimeout(() => {
      setPaymentStep('success');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      // Calculate final pricing
      const seatPrice = selectedRide ? selectedRide.pricePerSeat : 0;
      const finalPrice = isSplitPayment 
        ? Math.round(seatPrice / (selectedSplitPeers.length + 1)) 
        : seatPrice;
      
      if (selectedRide) {
        onAddNotification(`🎉 Ride booked with Captain ${selectedRide.driverName}!`);
        onBookRide(selectedRide);
        
        // Update dashboard stats (saving emissions and cost!)
        onUpdateStats(selectedRide.carbonSaved, selectedRide.pricePerSeat, 1);
      }
    }, 2000);
  };

  // Reset booking popup
  const closeBookingModal = () => {
    setSelectedRide(null);
    setPaymentStep(null);
    setIsSplitPayment(false);
    setSelectedSplitPeers([]);
  };

  // Real-time Active Ride Tracker simulation loop
  useEffect(() => {
    if (!activeRide) {
      setTrackingProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setTrackingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          onAddNotification("📍 You have arrived at the Alstom Corporate Office!");
          return 100;
        }
        
        // Update ETA and Speed dynamically to feel alive
        const nextProgress = prev + 1.5;
        const remainingTime = Math.max(0, Math.round(12 * (1 - nextProgress / 100)));
        setTrackingETA(remainingTime);
        setTrackingSpeed(35 + Math.floor(Math.sin(nextProgress * 0.5) * 15));
        
        return nextProgress;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [activeRide]);

  // Mock list of Alstom colleagues for splitting fare
  const splitPeers = [
    { name: 'Karthik Rao (Engineering)', id: 'AL-3091' },
    { name: 'Suhasini Sen (HR Operations)', id: 'AL-1299' },
    { name: 'Sameer Khan (R&D)', id: 'AL-4541' }
  ];

  const handleToggleSplitPeer = (name: string) => {
    setSelectedSplitPeers((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* CASE 1: ACTIVE RIDE IN PROGRESS */}
      {activeRide && (
        <div className="grid-2">
          
          {/* Simulated 3D Tracking map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Navigation className="pulse-primary" size={20} color="#00D084" /> Live Ride Tracking
            </h3>
            
            <ThreeRouteVisualizer 
              routeType={activeRide.routeType} 
              trafficCondition="moderate" 
              pickupName={activeRide.pickup} 
              dropName={activeRide.drop} 
            />
          </div>

          {/* Live Stats Board / Ride Card / Safety SOS */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="badge badge-accent">IN TRANSIT</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-sub)' }}>ID: #RP-{activeRide.id}</span>
              </div>

              {/* Progress bar */}
              <div style={{ margin: '16px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-sub)', marginBottom: '6px' }}>
                  <span>Progress: {Math.round(trackingProgress)}%</span>
                  <span>ETA: {trackingETA} mins</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(13, 89, 214, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${trackingProgress}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--accent))', borderRadius: '4px', transition: 'width 0.5s ease' }} />
                </div>
              </div>

              {/* Driver and Car Details */}
              <div className="list-item-glass" style={{ margin: '12px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: 'white' }}>
                    {activeRide.driverAvatar}
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>Captain {activeRide.driverName}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>{activeRide.vehicleColor} {activeRide.vehicleModel} • {activeRide.licensePlate}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--warning)', fontSize: '0.85rem' }}>
                    <Star size={14} fill="currentColor" /> {activeRide.rating}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>{activeRide.completedCommutes} commutes</span>
                </div>
              </div>

              {/* Real-time dashboard readings */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '20px 0' }}>
                <div style={{ padding: '12px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-glass)', borderRadius: '12px', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)', textTransform: 'uppercase' }}>Current Speed</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>{trackingSpeed} km/h</div>
                </div>
                <div style={{ padding: '12px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-glass)', borderRadius: '12px', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)', textTransform: 'uppercase' }}>CO₂ Saving Rate</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#00D084', marginTop: '4px' }}>+{activeRide.carbonSaved} kg</div>
                </div>
              </div>
            </div>

            <button className="btn btn-outline" style={{ width: '100%', padding: '12px', fontSize: '0.9rem', marginTop: '10px' }} onClick={onCancelActiveRide}>
              End Commute Trip (Mock)
            </button>

          </div>
        </div>
      )}

      {/* CASE 2: SEARCH FOR RIDE */}
      {!activeRide && (
        <>
          {/* Search bar Card */}
          <div className="glass-card">
            <h3 style={{ color: 'var(--text-main)', marginBottom: '16px', fontFamily: 'var(--font-poppins)' }}>
              Find a Corporate Commute
            </h3>

            <form onSubmit={handleSearch} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-row">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">
                    <MapPin size={16} color="var(--primary-light)" /> Pickup Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter pickup point (e.g. Madeemaguda, Gachibowli)"
                    className="form-input"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                  />
                </div>
                
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">
                    <MapPin size={16} color="var(--accent)" /> Drop Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter Drop location (e.g. Kokapet Alstom HQ)"
                    className="form-input"
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                <button type="submit" className="btn btn-primary" style={{ height: '46px', minWidth: '200px' }}>
                  <Search size={18} /> Search Active Rides
                </button>
              </div>
            </form>
          </div>

          {/* Results list */}
          {isSearched && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: 'var(--text-main)' }}>
                  {filteredRides.length} Match{filteredRides.length !== 1 ? 'es' : ''} Found
                </h3>
                {nearbyDriversMode && (
                  <span className="badge badge-warning">
                    ⚠️ PROXIMITY MODE ACTIVE
                  </span>
                )}
              </div>

              {filteredRides.length > 0 ? (
                <div className="grid-2">
                  {filteredRides.map((ride) => (
                    <div key={ride.id} className="glass-card interactive" style={{ padding: '20px' }}>
                      
                      {/* Card Header: Profile & Rating */}
                      <div className="driver-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', color: 'white' }}>
                            {ride.driverAvatar}
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <h4 style={{ color: 'var(--text-main)', fontSize: '1rem' }}>Captain {ride.driverName}</h4>
                              <span className="badge badge-primary" style={{ fontSize: '0.6rem', padding: '2px 6px' }}>VERIFIED</span>
                            </div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              Reliability: <span style={{ color: '#00D084', fontWeight: 600 }}>{ride.schedule}</span>
                            </span>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--warning)', fontSize: '0.9rem', justifyContent: 'flex-end' }}>
                            <Star size={14} fill="currentColor" /> {ride.rating}
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>{ride.completedCommutes} rides</span>
                        </div>
                      </div>

                      {/* Card Details: Route & Time */}
                      <div style={{ margin: '16px 0', borderTop: '1px solid var(--border-glass)', borderBottom: '1px solid var(--border-glass)', padding: '12px 0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                          <span style={{ color: 'var(--text-sub)' }}>Commute Time:</span>
                          <span style={{ color: '#000000', fontWeight: 500 }}>{ride.time}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                          <span style={{ color: 'var(--text-sub)' }}>Pickup:</span>
                          <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{ride.pickup}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                          <span style={{ color: 'var(--text-sub)' }}>Drop:</span>
                          <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{ride.drop}</span>
                        </div>
                      </div>

                      {/* Savings info & vehicle */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Car size={14} /> {ride.vehicleColor} {ride.vehicleModel}
                        </span>
                        <span className="badge badge-accent" style={{ fontSize: '0.65rem' }}>
                          🌱 Offsets {ride.carbonSaved}kg CO₂
                        </span>
                      </div>

                      {/* Pricing and Action */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px dotted var(--border-glass)', paddingTop: '12px' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>Fare per seat</span>
                          <h3 style={{ color: 'var(--text-main)', marginTop: '2px' }}>₹{ride.pricePerSeat}</h3>
                        </div>
                        <button className="btn btn-primary" onClick={() => setSelectedRide(ride)}>
                          Book Ride ({ride.availableSeats} Left)
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                /* CASE 3: NO MATCHING RIDE - PROXIMITY MODE DIRECT CALL */
                <div className="glass-card" style={{ textAlign: 'center', padding: '40px 20px', border: '1px solid var(--border-glass)' }}>
                  <AlertTriangle size={48} color="var(--warning)" style={{ margin: '0 auto 16px' }} />
                  <h3 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>No exact commutes matching your search</h3>
                  <p style={{ color: 'var(--text-sub)', maxWidth: '500px', margin: '0 auto 20px', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    However, we detected <strong>3 Alstom Captains</strong> scheduled nearby within a 5km radius. You can initiate a secure in-app negotiation call directly.
                  </p>
                  <button className="btn btn-accent" onClick={() => onNavigate('call')}>
                    View & Contact Nearby Captains
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* BOOKING MODAL (SEAT MAP & PAYMENT SIMULATOR) */}
      {selectedRide && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '560px' }}>
            
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-poppins)' }}>
                {paymentStep === 'success' ? 'Booking Confirmed!' : 'Configure Commute Booking'}
              </h3>
              {paymentStep !== 'success' && paymentStep !== 'processing' && (
                <button 
                  onClick={closeBookingModal}
                  style={{ background: 'none', border: 'none', color: 'var(--text-sub)', cursor: 'pointer', fontSize: '1.2rem' }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* FLOW 1: CONFIGURING SEAT & PAYMENT */}
            {!paymentStep && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* Billing Summary */}
                <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '14px' }}>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px' }}>Billing Summary</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: 'var(--text-sub)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Fare price (1 Seat):</span>
                      <span style={{ color: 'var(--text-main)' }}>₹{selectedRide.pricePerSeat}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dotted var(--border-glass)', paddingTop: '6px', fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-main)' }}>
                      <span>Final Net Payable:</span>
                      <span style={{ color: '#00D084' }}>
                        ₹{selectedRide.pricePerSeat}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Choose Payment Method */}
                <div>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px' }}>Select Payment:</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                    <div 
                      style={{ 
                        padding: '10px', 
                        border: `1px solid ${paymentMethod === 'upi' ? 'var(--primary)' : 'var(--border-glass)'}`, 
                        background: paymentMethod === 'upi' ? 'var(--primary)' : '#FFFFFF',
                        borderRadius: '8px', 
                        textAlign: 'center', 
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: paymentMethod === 'upi' ? '#FFFFFF' : 'var(--text-sub)'
                      }}
                      onClick={() => setPaymentMethod('upi')}
                    >
                      UPI / PhonePe
                    </div>
                    <div 
                      style={{ 
                        padding: '10px', 
                        border: `1px solid ${paymentMethod === 'card' ? 'var(--primary)' : 'var(--border-glass)'}`, 
                        background: paymentMethod === 'card' ? 'var(--primary)' : '#FFFFFF',
                        borderRadius: '8px', 
                        textAlign: 'center', 
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: paymentMethod === 'card' ? '#FFFFFF' : 'var(--text-sub)'
                      }}
                      onClick={() => setPaymentMethod('card')}
                    >
                      Debit Card
                    </div>
                    <div 
                      style={{ 
                        padding: '10px', 
                        border: `1px solid ${paymentMethod === 'wallet' ? 'var(--primary)' : 'var(--border-glass)'}`, 
                        background: paymentMethod === 'wallet' ? 'var(--primary)' : '#FFFFFF',
                        borderRadius: '8px', 
                        textAlign: 'center', 
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: paymentMethod === 'wallet' ? '#FFFFFF' : 'var(--text-sub)'
                      }}
                      onClick={() => setPaymentMethod('wallet')}
                    >
                      Alstom Wallet
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button 
                  className="btn btn-primary" 
                  onClick={handleProcessPayment}
                  style={{ width: '100%', marginTop: '10px' }}
                >
                  Pay ₹{selectedRide.pricePerSeat} & Confirm
                </button>

              </div>
            )}

            {/* FLOW 2: PROCESSING PAYMENT */}
            {paymentStep === 'processing' && (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <RefreshCw className="animate-spin-slow" size={48} color="var(--primary-light)" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>Encrypting Transaction</h3>
                <p style={{ color: 'var(--text-sub)', fontSize: '0.85rem' }}>Processing payment through secured Alstom payment gateway gateway...</p>
              </div>
            )}

            {/* FLOW 3: SUCCESS & TICKET GENERATION */}
            {paymentStep === 'success' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'center' }}>
                <CheckCircle size={52} color="#00D084" style={{ margin: '0 auto' }} />
                
                <div>
                  <h3 style={{ color: 'var(--text-main)', marginBottom: '4px' }}>Ride Booked Successfully!</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-sub)' }}>A confirmation ticket has been dispatched to {currentEmployee.email}</span>
                </div>

                {/* Printable Ticket style */}
                <div style={{ 
                  background: 'rgba(13, 89, 214, 0.04)', 
                  border: '1px solid rgba(13, 89, 214, 0.2)', 
                  borderRadius: '12px', 
                  padding: '16px',
                  textAlign: 'left' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dotted var(--border-glass)', paddingBottom: '10px', marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>ALSTOM CARPOOL TICKET</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#00D084' }}>VERIFIED COMMUTE</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.8rem' }}>
                    <div>
                      <span style={{ color: 'var(--text-sub)' }}>Passenger:</span>
                      <p style={{ color: 'var(--text-main)', fontWeight: 500, marginTop: '2px' }}>{currentEmployee.name}</p>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-sub)' }}>Captain:</span>
                      <p style={{ color: 'var(--text-main)', fontWeight: 500, marginTop: '2px' }}>{selectedRide.driverName}</p>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-sub)' }}>Car Model:</span>
                      <p style={{ color: 'var(--text-main)', fontWeight: 500, marginTop: '2px' }}>{selectedRide.vehicleColor} {selectedRide.vehicleModel}</p>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-sub)' }}>License Plate:</span>
                      <p style={{ color: 'var(--text-main)', fontWeight: 500, marginTop: '2px' }}>{selectedRide.licensePlate}</p>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-sub)' }}>Departure Time:</span>
                      <p style={{ color: 'var(--text-main)', fontWeight: 500, marginTop: '2px' }}>{selectedRide.time}</p>
                    </div>
                  </div>
                </div>

                <button className="btn btn-primary" onClick={closeBookingModal}>
                  Close & Track Ride
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
