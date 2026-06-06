import React, { useEffect, useState } from 'react';
import { ArrowRight, Shield } from 'lucide-react';
import { Premium3DCinematicAnimation } from './Premium3DCinematicAnimation';

interface LoginScreenProps {
  onLoginSuccess: (user: { name: string; id: string; email: string }) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [empId, setEmpId] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loginPhase, setLoginPhase] = useState<'form' | 'checking'>('form');
  const [checkStep, setCheckStep] = useState(0);

  useEffect(() => {
    if (loginPhase !== 'checking') return;

    const timers = [
      window.setTimeout(() => setCheckStep(1), 1000),
      window.setTimeout(() => setCheckStep(2), 2000),
      window.setTimeout(() => setCheckStep(3), 3000),
      window.setTimeout(() => setCheckStep(4), 3800),
      window.setTimeout(() => {
        const localPart = email.split('@')[0];
        onLoginSuccess({
          name: isSignUp && localPart
            ? localPart.charAt(0).toUpperCase() + localPart.slice(1).replace('.', ' ')
            : 'Sri Krishna',
          id: empId,
          email: isSignUp ? email : 'sri.krishna@alstomgroup.com',
        });
      }, 4300),
    ];

    return () => timers.forEach(window.clearTimeout);
  }, [email, empId, isSignUp, loginPhase, onLoginSuccess]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg('');
    if (!empId.trim()) return setErrorMsg('Employee ID is required.');
    if (!password.trim()) return setErrorMsg('Password is required.');
    if (isSignUp && (!email.includes('@alstomgroup.com') || !phone.trim())) {
      return setErrorMsg('Please enter a valid company email and phone number.');
    }
    if (isSignUp && password !== confirmPassword) return setErrorMsg('Passwords do not match.');
    setIsLoading(true);
    setLoginPhase('checking');
    setCheckStep(0);
  };

  return (
    <div className="previous-login">
      <div className="previous-login-intro">
        <div className="previous-login-brand">
          <strong>ALSTOM</strong>
          <span>RideShare</span>
        </div>
        <h1>
          Commute <em>Better</em>.
          <br />
          Together.
        </h1>
        <p>
          Connect with colleagues, reduce carbon emissions, and enjoy a smarter corporate transit experience.
        </p>
      </div>

      <section className="previous-login-visual">
        <Premium3DCinematicAnimation />
      </section>

      <section className="previous-login-panel">
        <div className="previous-login-card">
          {loginPhase === 'checking' ? (
            <div className="previous-checking">
              {checkStep === 4 ? (
                <div className="previous-success">
                  <div className="previous-success-face">✓</div>
                  <h2>COMMUTE LOCKED!</h2>
                  <p>Traveling happily together...</p>
                </div>
              ) : (
                <>
                  <div className="previous-road-scene">
                    <div className="previous-road-lines" />
                    <svg className="previous-blue-car" viewBox="10 20 190 100" aria-label="Car traveling to ALSTOM">
                      <ellipse cx="94" cy="95" rx="74" ry="8" fill="#0f2744" opacity="0.12" />
                      <path
                        d="M24 72 C28 55 43 48 64 48 L122 48 C142 48 156 56 164 72 L179 76 C188 79 192 85 192 94 L192 104 L20 104 L20 90 C20 82 21 76 24 72 Z"
                        fill="#0D59D6"
                      />
                      <path
                        d="M62 54 L78 38 L124 38 C138 38 148 46 154 60 L126 60 L121 54 Z"
                        fill="#e3f5ff"
                        stroke="#9dc2da"
                        strokeWidth="1.5"
                      />
                      <line x1="104" y1="40" x2="104" y2="61" stroke="#9dc2da" strokeWidth="1.5" />

                      {/* Driver */}
                      <g className="employee employee-driver">
                        <circle cx="78" cy="54" r="7" fill="#efb58d" />
                        <path d="M71 52 C73 46 83 46 85 52" fill="#26364b" />
                        <rect x="71" y="60" width="14" height="10" rx="4" fill="#123e8a" />
                        <path d="M90 62 C94 58 100 59 103 64" fill="none" stroke="#203247" strokeWidth="2.2" strokeLinecap="round" />
                        <circle cx="103" cy="64" r="4.6" fill="none" stroke="#203247" strokeWidth="2" />
                      </g>

                      {/* Passengers */}
                      <g className="employee employee-passenger">
                        <circle cx="104" cy="54" r="7" fill="#f3c19b" />
                        <path d="M97 52 C99 46 109 46 111 52" fill="#32465f" />
                        <rect x="97" y="60" width="14" height="10" rx="4" fill="#1f7a5f" />
                      </g>
                      <g className="employee employee-passenger">
                        <circle cx="131" cy="54" r="7" fill="#eeb08b" />
                        <path d="M124 52 C126 46 136 46 138 52" fill="#1f2937" />
                        <rect x="124" y="60" width="14" height="10" rx="4" fill="#0d59d6" />
                      </g>
                      <g className="employee employee-passenger">
                        <circle cx="52" cy="56" r="7" fill="#e9ad88" />
                        <path d="M45 54 C47 48 57 48 59 54" fill="#4b3554" />
                        <rect x="45" y="62" width="14" height="10" rx="4" fill="#ffaa00" />
                      </g>

                      <rect x="52" y="79" width="108" height="2" rx="1" fill="#ffffff" opacity="0.36" />

                      {/* Wheel Left */}
                      <g transform="translate(58 104)">
                        <circle r="13" fill="#1f2937" />
                        <circle r="8.2" fill="#e2eaf2" />
                        <circle r="3.2" fill="#8aa4bb" />
                        <g className="previous-wheel">
                          <circle r="6.4" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.72" />
                          <path d="M0 -6.2 V-2.2 M5.4 3.1 L1.9 1.1 M-5.4 3.1 L-1.9 1.1" stroke="#7d96ac" strokeWidth="1.7" strokeLinecap="round" />
                        </g>
                      </g>

                      {/* Wheel Right */}
                      <g transform="translate(156 104)">
                        <circle r="13" fill="#1f2937" />
                        <circle r="8.2" fill="#e2eaf2" />
                        <circle r="3.2" fill="#8aa4bb" />
                        <g className="previous-wheel">
                          <circle r="6.4" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.72" />
                          <path d="M0 -6.2 V-2.2 M5.4 3.1 L1.9 1.1 M-5.4 3.1 L-1.9 1.1" stroke="#7d96ac" strokeWidth="1.7" strokeLinecap="round" />
                        </g>
                      </g>
                    </svg>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <header className="previous-form-heading">
                <span><Shield size={12} /> SECURED GATEWAY</span>
                <h2>{isSignUp ? 'Join Alstom Carpool' : 'Welcome back'}</h2>
                <p>{isSignUp ? 'Enter details to establish employee profile' : 'Input corporate credentials to access transit boards'}</p>
              </header>

              <form className="previous-login-form" onSubmit={handleSubmit}>
                {isSignUp && (
                  <>
                    <label>Company Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@alstomgroup.com" required /></label>
                    <label>Phone Number<input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter 10-digit mobile" required /></label>
                  </>
                )}
                <label>Employee ID<input type="text" value={empId} onChange={(e) => setEmpId(e.target.value)} placeholder="e.g. AL-8902" required /></label>
                <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required /></label>
                {isSignUp && <label>Confirm Password<input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" required /></label>}
                {errorMsg && <div className="previous-login-error">{errorMsg}</div>}
                <button type="submit" disabled={isLoading}>
                  {isSignUp ? 'Create Employee Account' : 'Secure Log In'} <ArrowRight size={16} />
                </button>
              </form>

              <footer className="previous-login-footer">
                {isSignUp ? 'Already registered? ' : 'New user? '}
                <button onClick={() => { setIsSignUp(!isSignUp); setErrorMsg(''); }}>
                  {isSignUp ? 'Log In Securely' : 'Create Account'}
                </button>
              </footer>
            </>
          )}
        </div>
      </section>

      <style>{`
        .previous-login{display:flex;min-height:100vh;width:100vw;background:#f5f8ff;overflow:hidden;position:relative}
        .previous-login-visual{width:55%;height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden}
        .previous-login-intro{position:absolute;top:60px;left:60px;z-index:10;max-width:440px;pointer-events:none}
        .previous-login-brand{display:flex;align-items:center;gap:9px;margin-bottom:20px}.previous-login-brand strong{font:850 1.8rem var(--font-poppins);letter-spacing:1px;color:#002d62}.previous-login-brand span{background:#e30613;color:#fff;padding:3px 8px;border-radius:4px;font-size:.75rem;font-weight:700}
        .previous-login-intro h1{font-size:2.5rem;line-height:1.2;color:#002d62;font-weight:800}.previous-login-intro em{color:#e30613;font-style:normal}.previous-login-intro p{color:#4a607a;font-size:.95rem;line-height:1.6;margin-top:14px}
        .previous-login-panel{flex:1;height:100vh;display:flex;align-items:center;justify-content:center;padding:30px;z-index:20}
        .previous-login-card{max-width:460px;width:100%;padding:40px 30px;background:#fff;border:1px solid rgba(13,89,214,.15);border-radius:16px;box-shadow:0 20px 50px rgba(13,89,214,.12)}
        .previous-form-heading{text-align:center;margin-bottom:28px}.previous-form-heading span{display:inline-flex;align-items:center;gap:4px;background:rgba(13,89,214,.1);color:#0d59d6;border:1px solid rgba(13,89,214,.2);border-radius:20px;padding:4px 10px;font-size:.7rem;font-weight:700}.previous-form-heading h2{font-size:1.6rem;color:#002d62;margin-top:10px}.previous-form-heading p{font-size:.85rem;color:#4a607a;margin-top:6px}
        .previous-login-form{display:flex;flex-direction:column;gap:16px}.previous-login-form label{display:flex;flex-direction:column;gap:8px;color:#4a607a;font-size:.85rem;font-weight:500}.previous-login-form input{width:100%;padding:12px 16px;border:1px solid rgba(13,89,214,.15);border-radius:12px;color:#002d62;outline:none}.previous-login-form input:focus{border-color:#0d59d6;box-shadow:0 0 0 3px rgba(13,89,214,.15)}.previous-login-form button{height:46px;margin-top:8px;border:0;border-radius:12px;background:#0d59d6;color:#fff;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}.previous-login-error{padding:10px;border-radius:8px;background:rgba(255,68,68,.1);border:1px solid rgba(255,68,68,.3);color:#ff4444;font-size:.8rem;text-align:center}
        .previous-login-footer{text-align:center;margin-top:24px;padding-top:20px;border-top:1px solid rgba(13,89,214,.12);color:#4a607a;font-size:.85rem}.previous-login-footer button{border:0;background:none;color:#0d59d6;font-weight:600;cursor:pointer}
        .previous-checking{min-height:380px;display:flex;flex-direction:column;justify-content:center;animation:previousFade .5s ease}.previous-road-scene{height:185px;border:1px solid rgba(13,89,214,.15);border-radius:12px;overflow:hidden;position:relative;background:linear-gradient(#f7fbff,#edf7f3)}.previous-road-scene:after{content:"";position:absolute;left:0;right:0;bottom:0;height:45px;background:#dbe7f2}.previous-destination{position:absolute;right:24px;top:38px;background:#fff;color:#002d62;padding:7px 15px;border-radius:18px;font-size:.78rem;font-weight:850;box-shadow:0 8px 20px rgba(13,89,214,.14)}.previous-road-lines{position:absolute;z-index:2;bottom:20px;width:200%;height:4px;background:repeating-linear-gradient(90deg,#fff 0 42px,transparent 42px 75px);animation:previousRoad .55s linear infinite}.previous-blue-car{position:absolute;z-index:3;bottom:20px;left:18px;width:190px;animation:previousCar 3.4s ease-in-out infinite}.previous-wheel{transform-box:fill-box;transform-origin:center;animation:previousSpin .55s linear infinite}.previous-quote{text-align:center;color:#4a607a;font:italic .95rem Georgia,serif;line-height:1.4;margin-top:20px}
        .previous-success{min-height:360px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;animation:previousZoom .5s ease}.previous-success-face{width:80px;height:80px;border-radius:50%;display:grid;place-items:center;background:#00d084;color:#fff;font-size:2.5rem;box-shadow:0 4px 25px rgba(0,208,132,.3);margin-bottom:24px}.previous-success h2{color:#00d084;font-size:1.5rem}.previous-success p{color:#4a607a;margin-top:6px;font-size:.9rem;font-weight:600}
        @keyframes previousRoad{to{transform:translateX(-75px)}}@keyframes previousCar{0%{transform:translateX(-25px)}70%,100%{transform:translateX(135px)}}@keyframes previousSpin{to{transform:rotate(360deg)}}@keyframes previousFade{from{opacity:0;transform:translateY(8px)}}@keyframes previousZoom{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
        @media(max-width:1024px){.previous-login-visual{position:absolute;inset:0;width:100%;opacity:.35}.previous-login-intro{display:none}.previous-login-panel{width:100%;background:rgba(245,248,255,.45)}}
      `}</style>
    </div>
  );
};
