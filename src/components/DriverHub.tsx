import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Info, Sparkles, Check, CheckSquare, PlusCircle } from 'lucide-react';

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

interface DriverHubProps {
  currentEmployee: { name: string; id: string; email: string };
  onCreateRide: (rideDetails: any) => void;
  onAddNotification: (msg: string) => void;
  availableRides: Ride[];
  onUpdateRide: (ride: Ride) => void;
  onDeleteRide: (rideId: string) => void;
}

export const DriverHub: React.FC<DriverHubProps> = ({
  currentEmployee,
  onCreateRide,
  onAddNotification,
  availableRides,
  onUpdateRide,
  onDeleteRide,
}) => {
  // Form Fields
  const [pickup, setPickup] = useState('Madeenaguda');
  const [drop, setDrop] = useState('Kokapet Alstom HQ');
  const [commuteTime, setCommuteTime] = useState('08:30');
  const [commuteDate, setCommuteDate] = useState('2026-06-08'); // Mon morning
  const [availableSeats, setAvailableSeats] = useState(3);
  const [pricePerSeat, setPricePerSeat] = useState(60);
  const [isRecurring, setIsRecurring] = useState(true);
  const [recurringDays, setRecurringDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);

  // Editing State
  const [editingRideId, setEditingRideId] = useState<string | null>(null);
  const [editPickup, setEditPickup] = useState('');
  const [editDrop, setEditDrop] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editSeats, setEditSeats] = useState(3);
  const [editPrice, setEditPrice] = useState(60);

  // Contact Modal State
  const [contactingPassenger, setContactingPassenger] = useState<{ name: string; id: string; email: string } | null>(null);
  const [simulatedMessage, setSimulatedMessage] = useState('');

  const startEditing = (ride: Ride) => {
    setEditingRideId(ride.id);
    setEditPickup(ride.pickup);
    setEditDrop(ride.drop);
    setEditTime(ride.time);
    setEditSeats(ride.availableSeats);
    setEditPrice(ride.pricePerSeat);
  };

  const saveEdit = (ride: Ride) => {
    const updated = {
      ...ride,
      pickup: editPickup,
      drop: editDrop,
      time: editTime,
      availableSeats: editSeats,
      pricePerSeat: editPrice
    };
    onUpdateRide(updated);
    setEditingRideId(null);
    onAddNotification("✓ Ride details updated successfully.");
  };

  const myRides = availableRides.filter((ride) => ride.driverName === currentEmployee.name);

  const resolvedVehicleModel = 'Eco-Sedan';
  const resolvedColorName = 'Blue';

  // Pre-route calculations simulation state (updated based on input)
  const isFormFilled = pickup.length > 3 && drop.length > 3;
  const simulatedTimeSaved = 22; // minutes
  const simulatedCarbonSaved = 5.4; // kg
  const simulatedFuelCostSaved = 140; // INR
  const waypoints = ['Hafeezpet Flyover', 'Gachibowli Outer Ring Road'];

  const handleToggleDay = (day: string) => {
    setRecurringDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newRide = {
      id: Math.random().toString(36).substr(2, 9),
      driverName: currentEmployee.name,
      driverAvatar: currentEmployee.name.charAt(0),
      rating: 4.8,
      completedCommutes: 32,
      vehicleModel: resolvedVehicleModel,
      vehicleColor: resolvedColorName,
      licensePlate: `TS 08 AL ${Math.floor(1000 + Math.random() * 9000)}`,
      pickup,
      drop,
      time: commuteTime,
      availableSeats,
      pricePerSeat,
      carbonSaved: simulatedCarbonSaved,
      routeType: 'optimized' as const,
      waypoints,
      schedule: isRecurring ? 'Mon-Fri Regular' : 'One-time Commute'
    };

    onCreateRide(newRide);
    onAddNotification("🚀 Your commute route has been optimized and published!");
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div className="glass-card">
        <h2 style={{ color: '#000000', marginBottom: '8px', fontFamily: 'var(--font-poppins)' }}>
          Offer a Ride & Earn Badges
        </h2>
        <p style={{ color: 'var(--text-sub)', fontSize: '0.9rem' }}>
          Publish your regular route commute, save fuel, reduce Alstom carbon footprint, and commute with friendly colleagues.
        </p>
      </div>

      {/* ACTIVE COMMUTE OFFERINGS */}
      {myRides.length > 0 && (
        <div className="glass-card" style={{ border: '1px solid rgba(0, 102, 255, 0.25)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ color: '#000000', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckSquare color="#00D084" size={20} /> Active Commutes You Are Offering
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {myRides.map((ride) => {
              const isEditing = editingRideId === ride.id;
              const passengers = ride.passengers || [];

              return (
                <div 
                  key={ride.id} 
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.01)', 
                    border: '1px solid var(--border-glass)', 
                    borderRadius: '12px', 
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  
                  {/* EDIT MODE */}
                  {isEditing ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div className="form-row">
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" style={{ color: '#000000' }}>Pickup Location</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={editPickup} 
                            onChange={(e) => setEditPickup(e.target.value)} 
                          />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" style={{ color: '#000000' }}>Drop Location</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={editDrop} 
                            onChange={(e) => setEditDrop(e.target.value)} 
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" style={{ color: '#000000' }}>Departure Time</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={editTime} 
                            onChange={(e) => setEditTime(e.target.value)} 
                          />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" style={{ color: '#000000' }}>Available Seats</label>
                          <select 
                            className="form-input form-select" 
                            value={editSeats} 
                            onChange={(e) => setEditSeats(Number(e.target.value))}
                          >
                            <option value={1}>1 Seat</option>
                            <option value={2}>2 Seats</option>
                            <option value={3}>3 Seats</option>
                            <option value={4}>4 Seats</option>
                          </select>
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" style={{ color: '#000000' }}>Price per Seat (₹)</label>
                          <input 
                            type="number" 
                            className="form-input" 
                            value={editPrice} 
                            onChange={(e) => setEditPrice(Number(e.target.value))} 
                          />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                        <button 
                          type="button" 
                          className="btn btn-accent" 
                          onClick={() => saveEdit(ride)}
                          style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                        >
                          Save Changes
                        </button>
                        <button 
                          type="button" 
                          className="btn btn-outline" 
                          onClick={() => setEditingRideId(null)}
                          style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* VIEW MODE */
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>Route Commute:</span>
                          <h4 style={{ color: '#000000', marginTop: '2px', fontSize: '0.95rem' }}>{ride.pickup} ➔ {ride.drop}</h4>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>Time / Date:</span>
                          <h4 style={{ color: '#000000', marginTop: '2px', fontSize: '0.95rem' }}>{ride.time} ({ride.schedule})</h4>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '24px', fontSize: '0.85rem', color: 'var(--text-sub)', borderTop: '1px solid var(--border-glass)', paddingTop: '10px' }}>
                        <div>Available Seats: <strong style={{ color: '#000000' }}>{ride.availableSeats}</strong></div>
                        <div>Price per Seat: <strong style={{ color: '#00D084' }}>₹{ride.pricePerSeat}</strong></div>
                        <div>Vehicle: <strong style={{ color: '#000000' }}>{ride.vehicleColor} {ride.vehicleModel}</strong></div>
                      </div>

                      {/* Booked Passengers / Customers */}
                      <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '10px', marginTop: '4px' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-sub)', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                          Booked Passengers ({passengers.length}):
                        </span>
                        {passengers.length === 0 ? (
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                            No co-workers booked yet. You will receive an alert once someone reserves a seat.
                          </p>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {passengers.map((passenger, idx) => (
                              <div 
                                key={idx} 
                                className="list-item-glass" 
                                style={{ margin: 0, padding: '10px 14px', background: 'rgba(255, 255, 255, 0.02)' }}
                              >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <div style={{ 
                                    width: '32px', 
                                    height: '32px', 
                                    borderRadius: '50%', 
                                    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.8rem',
                                    fontWeight: 700,
                                    color: 'white'
                                  }}>
                                    {passenger.name.split(' ').map(n => n[0]).join('')}
                                  </div>
                                  <div>
                                    <h5 style={{ color: '#000000', fontSize: '0.85rem', fontWeight: 600 }}>{passenger.name}</h5>
                                    <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)' }}>ID: {passenger.id} • {passenger.email}</span>
                                  </div>
                                </div>
                                <button 
                                  type="button"
                                  className="btn btn-outline" 
                                  onClick={() => setContactingPassenger(passenger)}
                                  style={{ padding: '6px 12px', fontSize: '0.75rem', borderRadius: '8px' }}
                                >
                                  Contact
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Ride Actions */}
                      <div style={{ display: 'flex', gap: '10px', marginTop: '6px', justifyContent: 'flex-end' }}>
                        <button 
                          type="button" 
                          className="btn btn-outline" 
                          onClick={() => startEditing(ride)}
                          style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px' }}
                        >
                          Edit Ride Details
                        </button>
                        <button 
                          type="button" 
                          className="btn btn-danger" 
                          onClick={() => {
                            onDeleteRide(ride.id);
                            onAddNotification("✓ Ride offering cancelled successfully.");
                          }}
                          style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px', background: 'rgba(255, 68, 68, 0.15)', borderColor: 'rgba(255, 68, 68, 0.3)', color: '#FF4444' }}
                        >
                          Cancel Commute
                        </button>
                      </div>

                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CONTACT MODAL SIMULATOR */}
      {contactingPassenger && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '400px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ color: 'var(--text-main)' }}>Contact Passenger</h3>
              <button 
                type="button"
                onClick={() => setContactingPassenger(null)}
                style={{ background: 'none', border: 'none', color: 'var(--text-sub)', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                ✕
              </button>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <p style={{ color: 'var(--text-sub)', fontSize: '0.85rem' }}>Send a secure corporate message to:</p>
              <h4 style={{ color: 'var(--text-main)', marginTop: '4px' }}>{contactingPassenger.name} (ID: {contactingPassenger.id})</h4>
            </div>
            <textarea
              className="form-input"
              style={{ minHeight: '100px', resize: 'vertical', marginBottom: '16px' }}
              placeholder="Type your message here (e.g. 'I will pick you up at the main gate at 08:30')..."
              value={simulatedMessage}
              onChange={(e) => setSimulatedMessage(e.target.value)}
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                type="button"
                className="btn btn-primary" 
                style={{ flex: 1 }}
                onClick={() => {
                  onAddNotification(`✉ Message sent to ${contactingPassenger.name}!`);
                  setContactingPassenger(null);
                  setSimulatedMessage('');
                }}
              >
                Send Message
              </button>
              <button 
                type="button"
                className="btn btn-outline"
                style={{ flex: 1 }}
                onClick={() => {
                  onAddNotification(`📞 Initiated Teams call with ${contactingPassenger.name}...`);
                  setContactingPassenger(null);
                }}
              >
                Call (Teams)
              </button>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '680px', width: '100%', margin: '0 auto' }}>
        
        <div className="glass-card">
          <h3 style={{ color: 'var(--text-main)', marginBottom: '16px', fontFamily: 'var(--font-poppins)' }}>
            Commute Specifications
          </h3>

          <div className="form-group">
            <label className="form-label">
              <MapPin size={14} color="var(--primary-light)" /> Pick-up Location (Home Address)
            </label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="Enter Home Location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <MapPin size={14} color="var(--accent)" /> Drop-off Location (Office Building)
            </label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="Enter Alstom Corporate HQ or Office"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                <Calendar size={14} color="var(--warning)" /> Departure Date
              </label>
              <input
                type="date"
                required
                className="form-input"
                value={commuteDate}
                onChange={(e) => setCommuteDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <Clock size={14} color="var(--primary-light)" /> Departure Time
              </label>
              <input
                type="time"
                required
                className="form-input"
                value={commuteTime}
                onChange={(e) => setCommuteTime(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                <Users size={14} /> Available Seats
              </label>
              <select
                className="form-input form-select"
                value={availableSeats}
                onChange={(e) => setAvailableSeats(Number(e.target.value))}
              >
                <option value={1}>1 Seat Available</option>
                <option value={2}>2 Seats Available</option>
                <option value={3}>3 Seats Available</option>
                <option value={4}>4 Seats Available</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                ₹ Price per Seat (Subsidy suggestions)
              </label>
              <input
                type="number"
                min="0"
                max="300"
                className="form-input"
                value={pricePerSeat}
                onChange={(e) => setPricePerSeat(Number(e.target.value))}
              />
            </div>
          </div>

          {/* Recurring commute option */}
          <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '16px', marginTop: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 600, color: 'var(--text-main)', fontSize: '0.9rem' }}>
              <input
                type="checkbox"
                checked={isRecurring}
                onChange={(e) => setIsRecurring(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
              />
              Establish as a Recurring Ride (Mon-Fri regular schedule)
            </label>

            {isRecurring && (
              <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleToggleDay(day)}
                    style={{
                      flex: 1,
                      padding: '6px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-glass)',
                      background: recurringDays.includes(day) ? 'var(--primary)' : 'rgba(255, 255, 255, 0.02)',
                      color: recurringDays.includes(day) ? 'white' : 'var(--text-sub)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {day}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Launch Commute Route Button */}
          <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '20px', marginTop: '20px' }}>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
              Launch Commute Route
            </button>
          </div>

        </div>

        {/* Real-time Pre-route Optimization Details (Shown if locations entered) */}
        {isFormFilled && (
          <div className="glass-card" style={{
            background: 'linear-gradient(135deg, rgba(13, 89, 214, 0.1) 0%, rgba(13, 89, 214, 0.02) 100%)',
            border: '1px solid rgba(13, 89, 214, 0.2)'
          }}>
            <h3 style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', fontFamily: 'var(--font-poppins)' }}>
              <Sparkles size={18} color="var(--accent)" /> AI Pre-Route Optimization Engine
            </h3>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-sub)', marginBottom: '16px', lineHeight: '1.4' }}>
              Our algorithms compared <strong>Direct Transit</strong> vs <strong>Ring Road Detours</strong>.
            </p>

            {/* Waypoints board */}
            <div style={{ background: 'rgba(13, 89, 214, 0.05)', padding: '10px 14px', borderRadius: '8px', marginBottom: '16px' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-sub)', textTransform: 'uppercase', fontWeight: 600 }}>Suggested Boarding Waypoints:</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                {waypoints.map((way, idx) => (
                  <span key={idx} className="badge badge-primary" style={{ fontSize: '0.65rem', textTransform: 'none' }}>
                    📍 {way}
                  </span>
                ))}
              </div>
            </div>

            {/* Estimated Commute savings */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-glass)', borderRadius: '10px', padding: '10px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-sub)' }}>Est. Time Saved</span>
                <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '1.1rem', marginTop: '2px' }}>{simulatedTimeSaved}m</div>
              </div>
              <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-glass)', borderRadius: '10px', padding: '10px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-sub)' }}>Carbon Saved</span>
                <div style={{ color: '#00D084', fontWeight: 700, fontSize: '1.1rem', marginTop: '2px' }}>{simulatedCarbonSaved}kg</div>
              </div>
              <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-glass)', borderRadius: '10px', padding: '10px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-sub)' }}>Fuel Savings</span>
                <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '1.1rem', marginTop: '2px' }}>₹{simulatedFuelCostSaved}</div>
              </div>
            </div>
          </div>
        )}

      </form>

    </div>
  );
};
