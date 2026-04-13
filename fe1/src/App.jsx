// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

import MonHoc from './pages/MonHoc/MonHoc';
import ThanhVien from './pages/ThanhVien/ThanhVien';
import LoginPage from './pages/Loginpage';
import ChangePasswordFirstLogin from './pages/ChangePasswordFirstLogin';
import Adminquanlytaikhoan from './pages/Adminquanlytaikhoan';

const mockUsers = [
  {
    id: '01',
    username: 'ql.anhnl',
    email: 'anhnl@uni.edu.vn',
    name: 'Nguyễn Lan Anh',
    password: '123456',
    role: 'admin',
    isFirstLogin: false,
  },
  {
    id: '02',
    username: 'ql.tritm',
    email: 'tritm@uni.edu.vn',
    name: 'Trần Minh Trí',
    password: '123456',
    role: 'admin',
    isFirstLogin: true,
  },
  {
    id: '03',
    username: 'user01',
    email: 'user@uni.edu.vn',
    name: 'Người dùng',
    password: '123456',
    role: 'user',
    isFirstLogin: false,
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Kiểm tra session khi reload trang
  useEffect(() => {
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);

      if (user.role === 'admin') {
        setCurrentPage(user.isFirstLogin ? 'changePassword' : 'admin');
      } else if (user.role === 'user') {
        setCurrentPage('dashboard'); // User vào thẳng trang quản lý
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (email, password) => {
    const user = mockUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      return { success: false, message: 'Email hoặc mật khẩu không đúng!' };
    }

    const userSession = {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role,
      isFirstLogin: user.isFirstLogin,
    };

    sessionStorage.setItem('currentUser', JSON.stringify(userSession));
    setCurrentUser(userSession);

    if (user.role === 'admin') {
      if (user.isFirstLogin) {
        setCurrentPage('changePassword');
      } else {
        setCurrentPage('admin');
      }
    } else {
      // User bình thường vào thẳng dashboard (các trang quản lý)
      setCurrentPage('dashboard');
    }

    return { success: true };
  };

  const handleChangePasswordDone = () => {
    if (currentUser) {
      const updatedUser = { ...currentUser, isFirstLogin: false };
      sessionStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
      setCurrentPage('admin');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCurrentPage('login');
  };

  const handleChangePasswordCancel = () => {
    handleLogout();
  };

  // Loading screen
  if (isLoading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#CFE5F9',
        fontFamily: "'Be Vietnam Pro', sans-serif",
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 40,
            height: 40,
            border: '3px solid #005AE0',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px',
          }} />
          <style>{`
            @keyframes spin { to { transform: rotate(360deg); } }
          `}</style>
          <p style={{ color: '#374151' }}>Đang tải...</p>
        </div>
      </div>
    );
  }

  // === Phần Authentication (chưa vào Router) ===
  if (currentPage === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (currentPage === 'changePassword') {
    return (
      <ChangePasswordFirstLogin
        user={currentUser}
        onDone={handleChangePasswordDone}
        onCancel={handleChangePasswordCancel}
      />
    );
  }

  // === Phần chính: Router cho cả Admin và User ===
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect mặc định */}
        <Route path="/" element={<Navigate to="/mon-hoc" replace />} />

        {/* Trang quản lý - CẢ ADMIN VÀ USER đều vào được */}
        <Route path="/mon-hoc" element={<MonHoc />} />
        <Route path="/thanh-vien" element={<ThanhVien />} />

        {/* Trang quản lý tài khoản chỉ Admin mới vào được */}
        <Route 
          path="/quan-ly-taikhoan" 
          element={
            currentUser?.role === 'admin' 
              ? <Adminquanlytaikhoan user={currentUser} onLogout={handleLogout} />
              : <Navigate to="/mon-hoc" replace />
          } 
        />

        {/* Trang 404 */}
        <Route path="*" element={<Navigate to="/mon-hoc" replace />} />
      </Routes>
    </BrowserRouter>
  );
}