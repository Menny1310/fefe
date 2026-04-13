// src/pages/ThanhVien/ThanhVien.jsx
import { useState } from 'react'
import Navbar from '../../components/Navbar'
import Toast from '../../components/Toast'
import TaoTaiKhoan from './TaoTaiKhoan'
import ChinhSuaTaiKhoan from './ChinhSuaTaiKhoan'
import PhanCongSoanDeCuong from './PhanCongSoanDeCuong'

const MOCK_MEMBERS = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  stt: String(i + 1).padStart(2, '0'),
  tenDangNhap: ['aaa', 'bbb', 'ccc', 'ddd', 'eee', 'fff', 'ggg', 'hhh', 'iii', 'jjj'][i],
  hoTen: `Nguyễn Văn ${String.fromCharCode(65 + i)}`,
  heThong: 'Hệ tín ngưỡng dùng',
  trangThai: i % 3 === 0 ? 'Hoạt động' : i % 3 === 1 ? 'Không hoạt động' : 'Chưa kích hoạt',
  email: `email${i + 1}@example.edu.vn`,
  phanCong: i % 4 === 0 ? 'Có' : 'Chưa có',
}))

export default function ThanhVien() {
  const [activeSidebar, setActiveSidebar] = useState('danh-sach')
  const [members, setMembers] = useState(MOCK_MEMBERS)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)

  const [showTao, setShowTao] = useState(false)
  const [showChinhSua, setShowChinhSua] = useState(false)
  const [showPhanCong, setShowPhanCong] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)

  const showToast = (type, message) => setToast({ type, message })

  const filteredMembers = members.filter(m =>
    m.tenDangNhap.toLowerCase().includes(search.toLowerCase()) ||
    m.hoTen.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleTaoSuccess = (newMember) => {
    setMembers(prev => [...prev, { 
      ...newMember, 
      id: Date.now(), 
      stt: String(prev.length + 1).padStart(2, '0'),
      trangThai: 'Hoạt động',
      phanCong: 'Chưa có'
    }])
    showToast('success', 'Tài khoản đã được tạo thành công!')
    setShowTao(false)
  }

  const handleChinhSuaSuccess = (updated) => {
    setMembers(prev => prev.map(m => m.id === updated.id ? updated : m))
    showToast('success', 'Tài khoản đã được cập nhật!')
    setShowChinhSua(false)
    setSelectedMember(null)
  }

  const handlePhanCongSuccess = () => {
    showToast('success', 'Phân công soạn đề cương thành công!')
    setShowPhanCong(false)
  }

  return (
    <>
      <style>{`
        .tv-page { min-height: 100vh; background: #f0f4f8; font-family: 'Be Vietnam Pro', sans-serif; }
        .tv-breadcrumb { padding: 12px 32px; font-size: 13px; color: #64748b; }
        
        .tv-layout { display: flex; gap: 20px; padding: 0 32px 32px; }
        
        /* Sidebar */
        .tv-sidebar {
          width: 190px; flex-shrink: 0;
          background: linear-gradient(180deg, #daeef9 0%, #cfe5f9 100%);
          border-radius: 12px; padding: 16px 12px;
          box-shadow: 0 2px 10px rgba(0,90,224,0.07);
        }
        .tv-sidebar-title {
          font-size: 14px; font-weight: 800; color: #1a2340;
          margin-bottom: 14px; padding-bottom: 10px;
          border-bottom: 1.5px solid rgba(0,90,224,0.15);
        }
        .tv-sidebar-item {
          padding: 10px 14px; border-radius: 8px; cursor: pointer;
          font-size: 13.8px; color: #005AE0; margin-bottom: 4px;
          transition: all .18s;
        }
        .tv-sidebar-item:hover { background: rgba(0,90,224,0.1); }
        .tv-sidebar-item.active {
          background: linear-gradient(135deg, #005AE0, #00317A);
          color: #fff; font-weight: 600;
        }

        /* Content */
        .tv-card {
          flex: 1;
          background: linear-gradient(160deg, #e8f3fd 0%, #cfe5f9 100%);
          border-radius: 14px; padding: 24px;
          box-shadow: 0 2px 16px rgba(0,90,224,0.07);
        }

        /* Modal Style - Rất quan trọng */
        .bs-overlay {
          position: fixed !important; inset: 0 !important;
          background: rgba(0,49,122,0.65) !important;
          display: flex !important; align-items: center !important; justify-content: center !important;
          z-index: 9999 !important; backdrop-filter: blur(4px) !important;
        }
        .bs-modal {
          background: #fff !important; border-radius: 14px !important; padding: 28px 32px !important;
          min-width: 460px !important; max-width: 520px !important;
          box-shadow: 0 12px 60px rgba(0,49,122,0.4) !important;
          animation: modalIn 0.3s ease forwards !important;
        }
        @keyframes modalIn {
          from { transform: scale(0.8) translateY(40px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }
        .bs-modal-header {
          display: flex; justify-content: space-between; align-items: center;
          font-size: 18px; font-weight: 700; margin-bottom: 20px;
          padding-bottom: 14px; border-bottom: 1.5px solid #e2e8f0;
        }
        .bs-modal-close { background: none; border: none; font-size: 28px; cursor: pointer; color: #94a3b8; }
        .bs-modal-close:hover { color: #1a2340; }
        .modal-field { margin-bottom: 18px; }
        .modal-field label { display: block; font-weight: 600; margin-bottom: 6px; color: #1a2340; }
        .modal-field input {
          width: 100%; padding: 10px 14px; border: 1.5px solid #b8d8f0;
          border-radius: 8px; font-size: 14px; outline: none;
        }
        .modal-field input:focus { border-color: #005AE0; box-shadow: 0 0 0 3px rgba(0,90,224,0.1); }
        .bs-modal-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px; }
        .btn-cancel {
          padding: 10px 28px; border: 1.5px solid #b8d8f0; background: #fff;
          border-radius: 8px; cursor: pointer; font-weight: 600;
        }
        .btn-cancel:hover { background: #f8fafc; }
        .btn-save {
          padding: 10px 28px; background: linear-gradient(135deg, #005AE0, #00317A);
          color: white; border: none; border-radius: 8px; font-weight: 700; cursor: pointer;
        }
      `}</style>

      <div className="tv-page">
        {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}

        <Navbar role="quan-ly" activeTab="Thành viên" />

        <div className="tv-breadcrumb">
          Trang chủ › Danh sách thành viên
        </div>

        <div className="tv-layout">
          {/* Sidebar */}
          <div className="tv-sidebar">
            <div className="tv-sidebar-title">Nội dung</div>
            {[
              { key: 'danh-sach', label: 'Danh sách thành viên' },
              { key: 'tao',       label: 'Tạo tài khoản' },
              { key: 'chinh-sua', label: 'Chỉnh sửa tài khoản' },
              { key: 'phan-cong', label: 'Phân công soạn đề cương' },
            ].map(item => (
              <div
                key={item.key}
                className={`tv-sidebar-item ${activeSidebar === item.key ? 'active' : ''}`}
                onClick={() => {
                  setActiveSidebar(item.key)
                  if (item.key === 'tao') setShowTao(true)
                  if (item.key === 'chinh-sua') { setSelectedMember(null); setShowChinhSua(true); }
                  if (item.key === 'phan-cong') setShowPhanCong(true)
                }}
              >
                {item.label}
              </div>
            ))}
          </div>

          {/* Main Content */}
          <div className="tv-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0, fontSize: '20px' }}>Danh sách thành viên</h2>
              <button className="btn-save" onClick={() => setShowTao(true)}>+ Tạo tài khoản</button>
            </div>

            <input
              className="bs-search"
              placeholder="🔍 Tìm kiếm thành viên"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: '100%', marginBottom: '16px' }}
            />

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#b8d8f0' }}>
                    <th style={{ padding: '12px 10px', textAlign: 'left' }}>STT</th>
                    <th style={{ padding: '12px 10px', textAlign: 'left' }}>Tên đăng nhập</th>
                    <th style={{ padding: '12px 10px', textAlign: 'left' }}>Họ tên</th>
                    <th style={{ padding: '12px 10px', textAlign: 'left' }}>Email</th>
                    <th style={{ padding: '12px 10px', textAlign: 'left' }}>Trạng thái</th>
                    <th style={{ padding: '12px 10px', textAlign: 'center' }}>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map(m => (
                    <tr key={m.id} style={{ borderBottom: '1px solid #cfe5f9' }}>
                      <td style={{ padding: '12px 10px' }}>{m.stt}</td>
                      <td style={{ padding: '12px 10px' }}>{m.tenDangNhap}</td>
                      <td style={{ padding: '12px 10px' }}>{m.hoTen}</td>
                      <td style={{ padding: '12px 10px' }}>{m.email}</td>
                      <td style={{ padding: '12px 10px' }}>{m.trangThai}</td>
                      <td style={{ padding: '12px 10px', textAlign: 'center' }}>
                        <button onClick={() => { setSelectedMember(m); setShowChinhSua(true) }} style={{ marginRight: '10px', fontSize: '18px' }}>✏️</button>
                        <button onClick={() => { setSelectedMember(m); setShowPhanCong(true) }} style={{ fontSize: '18px' }}>📋</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ==================== MODALS ==================== */}
        {showTao && <TaoTaiKhoan onSave={handleTaoSuccess} onCancel={() => setShowTao(false)} />}
        
        {showChinhSua && (
          <ChinhSuaTaiKhoan 
            member={selectedMember} 
            onSave={handleChinhSuaSuccess} 
            onCancel={() => { setShowChinhSua(false); setSelectedMember(null); }} 
          />
        )}

        {showPhanCong && (
          <PhanCongSoanDeCuong 
            onSave={handlePhanCongSuccess} 
            onCancel={() => setShowPhanCong(false)} 
          />
        )}
      </div>
    </>
  )
}