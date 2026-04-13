// LoginPage.jsx
import { useState } from "react";

function ArcLogo() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <circle cx="26" cy="26" r="22" stroke="url(#g1)" strokeWidth="4.5" fill="none"
        strokeDasharray="80 60" strokeLinecap="round" />
      <path d="M9 26 Q16 8 36 16" stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" fill="none" />
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="52" y2="52">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function BoltSVG({ size = 38, opacity = 1 }) {
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 38 52" fill="none" style={{ opacity }}>
      <defs>
        <linearGradient id="boltG" x1="0" y1="0" x2="38" y2="52">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M26 3L8 30h14L16 49l22-30H24L30 3z"
        fill="url(#boltG)" style={{ filter: "drop-shadow(0 2px 8px #1d4ed870)" }} />
    </svg>
  );
}

function WaveSVG({ width = 100, color = "#60a5fa", opacity = 0.5 }) {
  return (
    <svg width={width} height={width * 0.28} viewBox="0 0 100 28" fill="none" style={{ opacity }}>
      <path d="M2 14 Q16 4 30 14 Q44 24 58 14 Q72 4 86 14 Q93 19 98 15"
        stroke={color} strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function CurlSVG({ width = 120, color = "#60a5fa", opacity = 0.2 }) {
  return (
    <svg width={width} height={width * 0.65} viewBox="0 0 120 78" fill="none" style={{ opacity }}>
      <path d="M14 65 Q40 12 82 38 Q106 54 96 18"
        stroke={color} strokeWidth="8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const Shapes = () => (
  <>
    <div className="shape f3" style={{ top: "10%", left: "50%", transform: "translateX(-50%)" }}>
      <ArcLogo />
    </div>
    <div className="shape f1" style={{ top: "37%", left: "28%" }}>
      <BoltSVG size={34} opacity={0.88} />
    </div>
    <div className="shape f2" style={{ top: "51%", left: "25.5%" }}>
      <BoltSVG size={26} opacity={0.72} />
    </div>
    <div className="shape f4" style={{ top: "32%", right: "10%" }}>
      <WaveSVG width={90} color="#93c5fd" opacity={0.42} />
    </div>
    <div className="shape f2" style={{ bottom: "23%", left: "50%", transform: "translateX(-50%)" }}>
      <WaveSVG width={78} color="#93c5fd" opacity={0.48} />
    </div>
    <div className="shape f3" style={{ bottom: "13%", right: "4%" }}>
      <WaveSVG width={140} color="#60a5fa" opacity={0.28} />
    </div>
    <div className="shape f5" style={{ bottom: "7%", right: "16%" }}>
      <WaveSVG width={80} color="#93c5fd" opacity={0.2} />
    </div>
    <div className="shape f4" style={{ bottom: "5%", left: "2%" }}>
      <CurlSVG width={210} color="#60a5fa" opacity={0.14} />
    </div>
    <div className="shape f5" style={{ top: "22%", left: "7%" }}>
      <CurlSVG width={140} color="#93c5fd" opacity={0.1} />
    </div>
  </>
);

export default function LoginPage({ onLogin }) {
  const [page, setPage] = useState("login"); // "login" | "reset"
  
  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  
  // Reset state
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetError, setResetError] = useState("");
  const [resetSuccess, setResetSuccess] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setLoginError("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    setLoginError("");
    setLoading(true);

    // Giả lập delay network
    setTimeout(() => {
      const result = onLogin(email, password);
      
      if (!result.success) {
        setLoginError(result.message);
      }
      setLoading(false);
    }, 800);
  };

  const handleReset = () => {
    if (!newPass || !confirmPass) {
      setResetError("Vui lòng nhập đầy đủ thông tin!");
      return;
    }
    if (newPass !== confirmPass) {
      setResetError("Mật khẩu xác nhận không khớp!");
      return;
    }
    if (newPass.length < 6) {
      setResetError("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    setResetError("");
    setResetLoading(true);

    // Giả lập gửi request đặt lại mật khẩu
    setTimeout(() => {
      setResetSuccess("Đặt lại mật khẩu thành công! Vui lòng đăng nhập.");
      setResetLoading(false);
      
      // Tự động chuyển về trang login sau 2s
      setTimeout(() => {
        setPage("login");
        setNewPass("");
        setConfirmPass("");
        setResetSuccess("");
      }, 2000);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (page === "login") {
        handleLogin();
      } else {
        handleReset();
      }
    }
  };

  const pageLabel = page === "login" ? "Đăng nhập" : "Đặt lại mật khẩu";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');
        
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        
        .root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #8693b5;
          font-family: 'Sora', sans-serif;
          padding: 24px;
        }
        
        .scene {
          position: relative;
          width: 100%;
          max-width: 980px;
          aspect-ratio: 16/9;
          border-radius: 20px;
          overflow: hidden;
          background: linear-gradient(140deg, #1a4fc4 0%, #1a3ea0 35%, #1e40af 65%, #2254cc 100%);
          box-shadow: 0 40px 100px #0a1a4a50, 0 8px 32px #1e3a8a30;
        }
        
        .scene::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 60% at 50% 55%, #1d4ed828 0%, transparent 65%),
            radial-gradient(ellipse 45% 55% at 18% 55%, #1e40af44 0%, transparent 55%),
            radial-gradient(ellipse 40% 40% at 82% 42%, #3b82f618 0%, transparent 55%);
          z-index: 0;
        }
        
        .inner-panel {
          position: absolute;
          top: 11%; left: 9%; right: 9%; bottom: 9%;
          border-radius: 14px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          z-index: 0;
        }
        
        .page-label {
          position: absolute;
          top: 18px; left: 24px;
          font-size: 13px;
          font-weight: 400;
          color: rgba(220,235,255,0.75);
          letter-spacing: 0.02em;
          z-index: 3;
          transition: opacity 0.3s;
        }
        
        .shape { position: absolute; z-index: 1; pointer-events: none; }
        
        .f1 { animation: fy 5.5s ease-in-out infinite; }
        .f2 { animation: fy 6.5s ease-in-out infinite; animation-delay: -2s; }
        .f3 { animation: fy 7s ease-in-out infinite; animation-delay: -3.5s; }
        .f4 { animation: fy 8s ease-in-out infinite; animation-delay: -1s; }
        .f5 { animation: fy 4.8s ease-in-out infinite; animation-delay: -4s; }
        
        @keyframes fy {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        
        /* === Card === */
        .card {
          position: absolute;
          z-index: 2;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 20%;
          min-width: 200px;
          max-width: 230px;
          background: rgba(210, 228, 255, 0.17);
          border: 1px solid rgba(190, 220, 255, 0.22);
          backdrop-filter: blur(24px) saturate(1.4);
          border-radius: 14px;
          padding: 22px 18px 20px;
          box-shadow: 0 10px 48px #0c1f5530, 0 2px 10px #1e3a8a18;
        }
        
        .card-inner {
          animation: cardIn 0.55s cubic-bezier(.22,1.1,.36,1) both;
        }
        
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(14px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        .card-title {
          font-size: 16px;
          font-weight: 600;
          color: #e4effe;
          margin-bottom: 14px;
        }
        
        .field-group { margin-bottom: 10px; }
        
        .field-label {
          font-size: 10px;
          font-weight: 500;
          color: #a8c8f5;
          margin-bottom: 4px;
          letter-spacing: 0.04em;
        }
        
        .input-wrap { position: relative; }
        
        .login-input {
          width: 100%;
          background: rgba(240, 248, 255, 0.93);
          border: 1.5px solid transparent;
          border-radius: 6px;
          padding: 8px 28px 8px 10px;
          font-family: 'Sora', sans-serif;
          font-size: 10px;
          color: #1e3a8a;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        
        .login-input::placeholder { color: #96b0d4; }
        
        .login-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 2.5px #3b82f622;
        }
        
        .login-input.error {
          border-color: #ef4444;
        }
        
        .eye-btn {
          position: absolute;
          right: 7px; top: 50%;
          transform: translateY(-50%);
          background: none; border: none;
          cursor: pointer; color: #6b92c8;
          font-size: 11px; line-height: 1; padding: 0;
          transition: color 0.2s;
        }
        
        .eye-btn:hover { color: #2563eb; }
        
        .forgot-link {
          display: block;
          text-align: right;
          font-size: 9px;
          color: #88b4e8;
          margin-top: -2px;
          margin-bottom: 12px;
          cursor: pointer;
          text-decoration: none;
          transition: color 0.2s;
          background: none; border: none;
          font-family: 'Sora', sans-serif;
          width: 100%;
          padding: 0;
        }
        
        .forgot-link:hover { color: #dbeafe; }
        
        .back-link {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 9px;
          color: #88b4e8;
          margin-bottom: 12px;
          cursor: pointer;
          background: none; border: none;
          font-family: 'Sora', sans-serif;
          padding: 0;
          transition: color 0.2s;
        }
        
        .back-link:hover { color: #dbeafe; }
        
        .reset-desc {
          font-size: 9px;
          color: #93c5fd;
          margin-bottom: 13px;
          line-height: 1.5;
          opacity: 0.85;
        }
        
        .error-message {
          font-size: 9px;
          color: #fca5a5;
          margin-bottom: 8px;
          text-align: center;
        }
        
        .success-message {
          font-size: 9px;
          color: #6ee7b7;
          margin-bottom: 8px;
          text-align: center;
        }
        
        .main-btn {
          width: 100%;
          padding: 9px;
          background: linear-gradient(135deg, #1e3a8a, #2054d0);
          color: #dbeafe;
          border: none;
          border-radius: 7px;
          font-family: 'Sora', sans-serif;
          font-size: 11.5px;
          font-weight: 600;
          cursor: pointer;
          letter-spacing: 0.05em;
          box-shadow: 0 4px 18px #1e3a8a55;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
        }
        
        .main-btn:hover {
          opacity: 0.9;
          transform: translateY(-1.5px);
          box-shadow: 0 7px 24px #1e3a8a70;
        }
        
        .main-btn:active { transform: translateY(0); }
        
        .main-btn.loading { opacity: 0.65; cursor: not-allowed; }
        
        .main-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }
        
        .spinner {
          display: inline-block;
          width: 10px; height: 10px;
          border: 2px solid #60a5fa44;
          border-top-color: #e0eaff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          vertical-align: middle;
          margin-right: 5px;
        }
        
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div className="root">
        <div className="scene">
          <div className="inner-panel" />
          <span className="page-label">{pageLabel}</span>
          <Shapes />
          
          <div className="card">
            {page === "login" ? (
              <div className="card-inner" key="login">
                <div className="card-title">Login</div>
                
                <div className="field-group">
                  <div className="field-label">Email</div>
                  <div className="input-wrap">
                    <input
                      className={`login-input ${loginError ? 'error' : ''}`}
                      type="email"
                      placeholder="username@gmail.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      onKeyPress={handleKeyPress}
                    />
                  </div>
                </div>
                
                <div className="field-group">
                  <div className="field-label">Password</div>
                  <div className="input-wrap">
                    <input
                      className={`login-input ${loginError ? 'error' : ''}`}
                      type={showPass ? "text" : "password"}
                      placeholder="Password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      onKeyPress={handleKeyPress}
                    />
                    <button className="eye-btn" onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                      {showPass ? "🙈" : "👁"}
                    </button>
                  </div>
                </div>
                
                {loginError && (
                  <div className="error-message">{loginError}</div>
                )}
                
                <button className="forgot-link" onClick={() => setPage("reset")}>
                  Forgot Password?
                </button>
                
                <button
                  className={`main-btn${loading ? " loading" : ""}`}
                  onClick={handleLogin}
                  disabled={loading}
                >
                  {loading && <span className="spinner" />}
                  Sign in
                </button>
              </div>
            ) : (
              <div className="card-inner" key="reset">
                <div className="card-title">Đặt lại mật khẩu</div>
                
                <div className="field-group">
                  <div className="field-label">Mật khẩu mới</div>
                  <div className="input-wrap">
                    <input
                      className={`login-input ${resetError ? 'error' : ''}`}
                      type={showNew ? "text" : "password"}
                      placeholder="Nhập mật khẩu mới"
                      value={newPass}
                      onChange={e => setNewPass(e.target.value)}
                      onKeyPress={handleKeyPress}
                    />
                    <button className="eye-btn" onClick={() => setShowNew(!showNew)} tabIndex={-1}>
                      {showNew ? "🙈" : "👁"}
                    </button>
                  </div>
                </div>
                
                <div className="field-group">
                  <div className="field-label">Xác nhận mật khẩu mới</div>
                  <div className="input-wrap">
                    <input
                      className={`login-input ${resetError ? 'error' : ''}`}
                      type={showConfirm ? "text" : "password"}
                      placeholder="Nhập lại mật khẩu"
                      value={confirmPass}
                      onChange={e => setConfirmPass(e.target.value)}
                      onKeyPress={handleKeyPress}
                    />
                    <button className="eye-btn" onClick={() => setShowConfirm(!showConfirm)} tabIndex={-1}>
                      {showConfirm ? "🙈" : "👁"}
                    </button>
                  </div>
                </div>
                
                {resetError && (
                  <div className="error-message">{resetError}</div>
                )}
                
                {resetSuccess && (
                  <div className="success-message">{resetSuccess}</div>
                )}
                
                <button className="back-link" onClick={() => {
                  setPage("login");
                  setResetError("");
                  setResetSuccess("");
                }}>
                  ← Quay lại đăng nhập
                </button>
                
                <button
                  className={`main-btn${resetLoading ? " loading" : ""}`}
                  onClick={handleReset}
                  disabled={resetLoading}
                >
                  {resetLoading && <span className="spinner" />}
                  Xác nhận
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}