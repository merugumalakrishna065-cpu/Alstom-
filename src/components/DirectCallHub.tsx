import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, ShieldCheck, User, Star, ArrowRight, Send, Volume2, MicOff, PhoneOff, Award, Sparkles, Navigation } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Captain {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  completedCommutes: number;
  currentDistance: number; // in km (within 5km radius)
  vehicle: string;
  reliability: string;
  location: string;
  typicalRoute: string;
}

interface DirectCallHubProps {
  onAddNotification: (msg: string) => void;
  onBookCustomRide: (customRide: any) => void;
}

export const DirectCallHub: React.FC<DirectCallHubProps> = ({
  onAddNotification,
  onBookCustomRide
}) => {
  // Mock nearby captains
  const nearbyCaptains: Captain[] = [
    {
      id: 'cap-1',
      name: 'Rohan Sharma',
      avatar: 'R',
      rating: 4.9,
      completedCommutes: 142,
      currentDistance: 2.1,
      vehicle: 'Blue Alstom SUV (TS 07 AL 8920)',
      reliability: '98% On-Time',
      location: 'Gachibowli Junction',
      typicalRoute: 'Hafeezpet → Kokapet via ORR'
    },
    {
      id: 'cap-2',
      name: 'Meera Deshmukh',
      avatar: 'M',
      rating: 4.8,
      completedCommutes: 89,
      currentDistance: 3.4,
      vehicle: 'Green Alstom Sedan (TS 08 AL 4120)',
      reliability: '95% On-Time',
      location: 'Miyapur Metro',
      typicalRoute: 'Kondapur → Kokapet via ORR'
    },
    {
      id: 'cap-3',
      name: 'Srinivas Murthy',
      avatar: 'S',
      rating: 4.7,
      completedCommutes: 210,
      currentDistance: 4.8,
      vehicle: 'White Alstom Hatchback (TS 09 AL 6071)',
      reliability: '99% On-Time',
      location: 'Kothaguda Circle',
      typicalRoute: 'Hi-tech City → Kokapet HQ'
    }
  ];

  const [selectedCaptain, setSelectedCaptain] = useState<Captain | null>(null);
  
  // Call State
  const [callState, setCallState] = useState<'idle' | 'ringing' | 'connected' | 'ended'>('idle');
  const [callTimer, setCallTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);

  // Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'captain'; text: string; time: string; offer?: boolean; price?: number }>>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Custom offer checkout
  const [offerStatus, setOfferStatus] = useState<'none' | 'pending' | 'accepted'>('none');

  // Trigger timer when call is connected
  useEffect(() => {
    let interval: number;
    if (callState === 'connected') {
      interval = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setCallTimer(0);
    }
    return () => clearInterval(interval);
  }, [callState]);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Secure connection call trigger
  const handleStartCall = (captain: Captain) => {
    setSelectedCaptain(captain);
    setCallState('ringing');
    onAddNotification(`📞 Dialing Captain ${captain.name} via Twilio secure bridge...`);

    // Ring for 3 seconds then connect
    setTimeout(() => {
      setCallState('connected');
      onAddNotification(`🔊 Secure call connected with Captain ${captain.name}`);
    }, 2500);
  };

  const handleEndCall = () => {
    setCallState('ended');
    onAddNotification('🔇 Secured connection ended. Call history cleared.');
    setTimeout(() => setCallState('idle'), 1500);
  };

  // Chat/Negotiation Flow
  const handleOpenChat = (captain: Captain) => {
    setSelectedCaptain(captain);
    setOfferStatus('none');
    
    // Set default initial greeting messages
    setChatMessages([
      {
        sender: 'captain',
        text: `Hello! I noticed you are looking for a ride to Kokapet Alstom HQ near ${captain.location}. I'm currently 2.1km away and driving towards Kokapet in 10 mins. Where is your exact pickup?`,
        time: 'Just now'
      }
    ]);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !selectedCaptain) return;

    const userMsg = inputMessage;
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg, time: timeString }]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate captain processing detour, checking traffic ORR and sending custom offer
    setTimeout(() => {
      setIsTyping(false);
      let replyText = '';
      let includeOffer = false;
      let offerPrice = 80;

      if (userMsg.toLowerCase().includes('pickup') || userMsg.toLowerCase().includes('where') || userMsg.toLowerCase().includes('here')) {
        replyText = `Understood. I can route via that junction. The detour will add about 4 minutes to my commute, which is well within my timetable. Let me send you a Custom Ride Offer for ₹80, is that fine?`;
      } else if (userMsg.toLowerCase().includes('price') || userMsg.toLowerCase().includes('fare') || userMsg.toLowerCase().includes('charge') || userMsg.toLowerCase().includes('ok') || userMsg.toLowerCase().includes('yes') || userMsg.toLowerCase().includes('sure')) {
        replyText = `Great! I've generated an official commute offer. Since this is corporate co-sharing, the fare is company-subsidized by 30%. You will pay only ₹70 net. Here's your booking slip:`;
        includeOffer = true;
        offerPrice = 70;
        setOfferStatus('pending');
      } else {
        replyText = `Yes, I can pick you up from there! Just tap below to confirm the ride, and I will adjust my GPS route to pass by your gate.`;
        includeOffer = true;
        offerPrice = 75;
        setOfferStatus('pending');
      }

      setChatMessages((prev) => [
        ...prev,
        { 
          sender: 'captain', 
          text: replyText, 
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          offer: includeOffer,
          price: offerPrice
        }
      ]);
    }, 2000);
  };

  // Accept Custom Offer
  const handleAcceptOffer = (price: number) => {
    if (!selectedCaptain) return;
    setOfferStatus('accepted');
    confetti({
      particleCount: 80,
      spread: 60,
      colors: ['#0066FF', '#00D084', '#ffffff']
    });

    onAddNotification(`🎉 Custom Ride Offer accepted! Booking completed for ₹${price}.`);
    
    // Build the mock active ride object and add it to App's active ride state
    const customRide = {
      id: `cst-${Math.floor(100 + Math.random() * 900)}`,
      driverName: selectedCaptain.name,
      driverAvatar: selectedCaptain.avatar,
      rating: selectedCaptain.rating,
      completedCommutes: selectedCaptain.completedCommutes,
      vehicleModel: selectedCaptain.vehicle.split(' Alstom ')[1].split(' (')[0],
      vehicleColor: selectedCaptain.vehicle.split(' Alstom ')[0],
      licensePlate: selectedCaptain.vehicle.split('(')[1].replace(')', ''),
      pickup: selectedCaptain.location,
      drop: 'Kokapet Alstom HQ',
      time: '15 mins',
      availableSeats: 1,
      pricePerSeat: price,
      carbonSaved: 4.8,
      routeType: 'optimized' as const,
      waypoints: [selectedCaptain.location],
      schedule: 'Custom Negotiated'
    };

    setTimeout(() => {
      onBookCustomRide(customRide);
    }, 1200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Page Header */}
      <div className="glass-card">
        <h2 style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-poppins)' }}>
          <Sparkles size={22} color="var(--warning)" /> Nearby Captain Directory
        </h2>
        <p style={{ color: 'var(--text-sub)', fontSize: '0.9rem' }}>
          No direct commutes fit your timeframe? These verified Alstom colleagues are driving within a 5km radius of your search. Use Twilio proxy-calling or chat negotiation.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'flex-start' }}>
        
        {/* LEFT COLUMN: Scan results list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {nearbyCaptains.map((captain) => (
            <div 
              key={captain.id} 
              className={`glass-card interactive ${selectedCaptain?.id === captain.id ? 'active' : ''}`}
              style={{
                borderColor: selectedCaptain?.id === captain.id ? 'var(--primary)' : 'var(--border-glass)',
                padding: '20px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ 
                    width: '46px', 
                    height: '46px', 
                    borderRadius: '50%', 
                    backgroundColor: 'rgba(255, 170, 0, 0.1)', 
                    color: 'var(--warning)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    border: '1px solid rgba(255, 170, 0, 0.25)'
                  }}>
                    {captain.avatar}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <h4 style={{ color: 'var(--text-main)', fontSize: '1rem' }}>Captain {captain.name}</h4>
                      <span className="badge badge-accent" style={{ fontSize: '0.6rem', padding: '2px 6px' }}>
                        {captain.currentDistance}km away
                      </span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>
                      Vehicle: {captain.vehicle}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--warning)', fontSize: '0.85rem', justifyContent: 'flex-end' }}>
                    <Star size={14} fill="currentColor" /> {captain.rating}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>{captain.completedCommutes} commutes</span>
                </div>
              </div>

              {/* Proximity / Typical Route */}
              <div style={{ 
                background: 'rgba(255, 255, 255, 0.01)', 
                border: '1px solid var(--border-glass)', 
                borderRadius: '8px', 
                padding: '10px', 
                margin: '14px 0',
                fontSize: '0.8rem' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--text-sub)' }}>Current Hub:</span>
                  <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{captain.location}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-sub)' }}>Typical Route:</span>
                  <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{captain.typicalRoute}</span>
                </div>
              </div>

              {/* Action secure calling and chat */}
              <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid var(--border-glass)', paddingTop: '12px' }}>
                <button 
                  className="btn btn-outline" 
                  style={{ flex: 1, padding: '8px' }}
                  onClick={() => handleStartCall(captain)}
                >
                  <Phone size={14} /> Call Captain
                </button>
                <button 
                  className="btn btn-primary" 
                  style={{ flex: 1, padding: '8px' }}
                  onClick={() => handleOpenChat(captain)}
                >
                  <MessageSquare size={14} /> Chat Detour
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* RIGHT COLUMN: Active Secure Call panel OR Chat Negotiation Board */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* SECURE CALL BOX */}
          {callState !== 'idle' && selectedCaptain && (
            <div className="glass-card" style={{
              background: 'linear-gradient(135deg, rgba(13, 89, 214, 0.1) 0%, rgba(13, 89, 214, 0.02) 100%)',
              border: '1px solid rgba(13, 89, 214, 0.25)',
              textAlign: 'center',
              padding: '30px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', color: '#00D084', fontSize: '0.75rem', fontWeight: 700, marginBottom: '14px' }}>
                <ShieldCheck size={14} /> TWILIO PROXY CALL SECURED (MASKED)
              </div>

              <div style={{ 
                width: '70px', 
                height: '70px', 
                borderRadius: '50%', 
                backgroundColor: 'rgba(13, 89, 214, 0.08)', 
                color: 'var(--primary-light)',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                margin: '0 auto 16px',
                border: '2px solid var(--primary-glow)'
              }}>
                <User size={36} />
              </div>

              <h3 style={{ color: 'var(--text-main)', marginBottom: '4px' }}>Captain {selectedCaptain.name}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-sub)' }}>{selectedCaptain.vehicle}</p>

              <div style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-main)', margin: '20px 0' }}>
                {callState === 'ringing' ? 'Ringing...' : formatTime(callTimer)}
              </div>

              {/* Call settings buttons */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '24px' }}>
                <button 
                  className={`btn-icon-only ${isMuted ? 'active' : ''}`}
                  onClick={() => setIsMuted(!isMuted)}
                  style={{ backgroundColor: isMuted ? 'rgba(255,68,68,0.2)' : '' }}
                >
                  <MicOff size={18} color={isMuted ? '#FF4444' : 'var(--text-main)'} />
                </button>
                <button 
                  className={`btn-icon-only ${isSpeaker ? 'active' : ''}`}
                  onClick={() => setIsSpeaker(!isSpeaker)}
                  style={{ backgroundColor: isSpeaker ? 'rgba(0,208,132,0.2)' : '' }}
                >
                  <Volume2 size={18} color={isSpeaker ? '#00D084' : 'var(--text-main)'} />
                </button>
              </div>

              <button className="btn btn-danger" style={{ width: '100%' }} onClick={handleEndCall}>
                <PhoneOff size={16} /> Disconnect Secure Line
              </button>

            </div>
          )}

          {/* CHAT/NEGOTIATION PANEL */}
          {callState === 'idle' && selectedCaptain && chatMessages.length > 0 && (
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '440px', padding: '16px' }}>
              
              {/* Chat Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px', marginBottom: '12px' }}>
                <div>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>Negotiating Detour</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>Captain {selectedCaptain.name} ({selectedCaptain.reliability})</span>
                </div>
                <span className="badge badge-accent">IN-APP CHAT</span>
              </div>

              {/* Messages viewport */}
              <div className="chat-messages" style={{ flex: 1, padding: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`chat-bubble ${msg.sender === 'user' ? 'sent' : 'received'}`} style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'rgba(13, 89, 214, 0.08)',
                    color: msg.sender === 'user' ? '#FFFFFF' : '#000000',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    maxWidth: '85%',
                    fontSize: '0.85rem',
                    lineHeight: '1.4'
                  }}>
                    {msg.text}
 
                    {/* Custom Ride Offer Slip Inside Chat bubble */}
                    {msg.offer && offerStatus === 'pending' && (
                      <div style={{ 
                        marginTop: '12px', 
                        background: '#FFFFFF', 
                        border: '1px solid rgba(13, 89, 214, 0.2)', 
                        borderRadius: '8px', 
                        padding: '10px' 
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '4px', marginBottom: '6px' }}>
                          <span style={{ color: 'var(--text-sub)', fontWeight: 600 }}>CUSTOM RIDE OFFER</span>
                          <span style={{ color: '#00D084', fontWeight: 700 }}>VERIFIED</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#000000' }}>
                          <div>Route: Miyapur Metro detour</div>
                          <div>Fare per seat: ₹{msg.price}</div>
                        </div>
                        <button 
                          className="btn btn-accent" 
                          style={{ width: '100%', marginTop: '8px', padding: '6px', fontSize: '0.75rem' }}
                          onClick={() => handleAcceptOffer(msg.price || 70)}
                        >
                          Book Custom Ride
                        </button>
                      </div>
                    )}
 
                    {msg.offer && offerStatus === 'accepted' && (
                      <div style={{ 
                        marginTop: '12px', 
                        background: 'rgba(0, 208, 132, 0.1)', 
                        border: '1px solid rgba(0, 208, 132, 0.3)', 
                        borderRadius: '8px', 
                        padding: '8px',
                        textAlign: 'center',
                        color: '#00D084',
                        fontWeight: 600,
                        fontSize: '0.75rem'
                      }}>
                        ✓ Offer Accepted & Booked!
                      </div>
                    )}
 
                    <div style={{ textAlign: 'right', fontSize: '0.65rem', color: 'var(--text-sub)', marginTop: '4px' }}>
                      {msg.time}
                    </div>
                  </div>
                ))}
              </div>
 
              {isTyping && (
                <div style={{ alignSelf: 'flex-start', color: 'var(--text-sub)', fontSize: '0.75rem', fontStyle: 'italic', paddingLeft: '8px', marginBottom: '8px' }}>
                  Captain {selectedCaptain.name} is drafting detour calculations...
                </div>
              )}

              {/* Chat inputs */}
              <form onSubmit={handleSendMessage} className="chat-input-bar" style={{ padding: 0, paddingTop: '10px', marginTop: '10px' }}>
                <input
                  type="text"
                  placeholder="Ask driver to pickup from home gates..."
                  className="form-input"
                  style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                />
                <button type="submit" className="btn btn-primary" style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, padding: '0 16px' }}>
                  <Send size={16} />
                </button>
              </form>

            </div>
          )}

          {/* IDLE VIEW */}
          {callState === 'idle' && (!selectedCaptain || chatMessages.length === 0) && (
            <div className="glass-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
              <Navigation size={42} color="var(--primary)" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>No Active Secure Channels</h3>
              <p style={{ color: 'var(--text-sub)', fontSize: '0.8rem', lineHeight: '1.4' }}>
                Select a captain in the proximity directory to request an in-app secure calling session or initiate a chat negotiation for customized routes.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
