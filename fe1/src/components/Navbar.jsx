// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

export default function Navbar({ role = 'quan-ly', userName = 'Rahmah', activeTab = 'Môn học' }) {
  const roleLabel = role === 'quan-ly' ? 'Quản lý' : 'Biên soạn';

  const navItems = role === 'quan-ly'
    ? ['Trang chủ', 'Môn học', 'Thành viên']
    : ['Trang chủ', 'Môn học'];

  return (
    <>
      <style>{`
        .navbar-top {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 32px; background: #fff;
          border-bottom: 1px solid #e2e8f0;
          font-family: 'Be Vietnam Pro', sans-serif;
        }
        .navbar-logo {
          font-size: 22px; font-weight: 800; letter-spacing: -0.5px;
          background: linear-gradient(135deg, #005AE0, #00317A);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .navbar-logo span { color: #005AE0; }
        .navbar-search {
          display: flex; align-items: center; gap: 8px;
          border: 1.5px solid #cfe5f9; border-radius: 24px;
          padding: 7px 16px; width: 260px; background: #f8faff;
        }
        .navbar-search:focus-within { border-color: #005AE0; background: #fff; }
        .navbar-search input {
          border: none; outline: none; background: transparent;
          font-size: 14px; width: 100%;
        }
        .navbar-right { display: flex; align-items: center; gap: 16px; }
        .navbar-icon-btn { background: none; border: none; cursor: pointer; font-size: 20px; color: #64748b; }
        .navbar-icon-btn:hover { color: #005AE0; }
        .navbar-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #005AE0, #00317A);
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-weight: 700; font-size: 15px;
        }
        .navbar-user-name { font-weight: 700; font-size: 13.5px; color: #1a2340; }
        .navbar-user-role { font-size: 11.5px; color: #64748b; }

        .navbar-tabs {
          display: flex;
          background: linear-gradient(135deg, #005AE0 0%, #00317A 100%);
          padding: 0 32px;
        }
        .navbar-tab {
          padding: 11px 22px;
          font-size: 14px; font-weight: 500;
          color: rgba(255,255,255,0.65);
          cursor: pointer;
          border-bottom: 3px solid transparent;
        }
        .navbar-tab:hover { color: rgba(255,255,255,0.9); }
        .navbar-tab.active {
          color: #fff; font-weight: 700;
          border-bottom-color: #fff;
        }
      `}</style>

      <div className="navbar-top">
        <div className="navbar-logo">Lo<span>go</span></div>

        <div className="navbar-search">
          <span className="navbar-search-icon">🔍</span>
          <input placeholder="Tìm kiếm" />
        </div>

        <div className="navbar-right">
          <button className="navbar-icon-btn" title="Tin nhắn">💬</button>
          <button className="navbar-icon-btn" title="Thông báo">🔔</button>
          <div className="navbar-avatar">{userName.charAt(0)}</div>
          <div className="navbar-user">
            <div className="navbar-user-name">{userName}</div>
            <div className="navbar-user-role">{roleLabel}</div>
          </div>
          <span className="navbar-chevron">▾</span>
        </div>
      </div>

      <nav className="navbar-tabs">
        {navItems.map((item) => {
          let path = '/';
          if (item === 'Môn học') path = '/mon-hoc';
          if (item === 'Thành viên') path = '/thanh-vien';

          return (
            <Link
              key={item}
              to={path}
              className={`navbar-tab${item === activeTab ? ' active' : ''}`}
            >
              {item}
            </Link>
          );
        })}
      </nav>
    </>
  );
}