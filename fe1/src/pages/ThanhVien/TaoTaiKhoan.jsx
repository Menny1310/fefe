// src/pages/ThanhVien/TaoTaiKhoan.jsx
import { useState } from 'react'

export default function TaoTaiKhoan({ onSave, onCancel }) {
  const [form, setForm] = useState({
    tenDangNhap: '', hoTen: '', email: '', hocHam: '', hocVi: '', chuyenMon: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (!form.tenDangNhap || !form.hoTen || !form.email) {
      alert("Vui lòng điền đầy đủ thông tin bắt buộc!")
      return
    }
    onSave({
      tenDangNhap: form.tenDangNhap,
      hoTen: form.hoTen,
      heThong: 'Hệ tín ngưỡng dùng',
      trangThai: 'Hoạt động',
      email: form.email,
      phanCong: 'Chưa có',
    })
  }

  return (
    <div className="bs-overlay">
      <div className="bs-modal" style={{ maxWidth: '480px' }}>
        <div className="bs-modal-header">
          <span>Tạo tài khoản Biên soạn</span>
          <button className="bs-modal-close" onClick={onCancel}>×</button>
        </div>

        <div className="modal-field">
          <label>Tên đăng nhập</label>
          <input name="tenDangNhap" value={form.tenDangNhap} onChange={handleChange} />
        </div>
        <div className="modal-field">
          <label>Họ tên người dùng</label>
          <input name="hoTen" value={form.hoTen} onChange={handleChange} />
        </div>
        <div className="modal-field">
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </div>
        <div className="modal-field">
          <label>Học hàm</label>
          <input name="hocHam" value={form.hocHam} onChange={handleChange} />
        </div>
        <div className="modal-field">
          <label>Học vị</label>
          <input name="hocVi" value={form.hocVi} onChange={handleChange} />
        </div>
        <div className="modal-field">
          <label>Trình độ chuyên môn</label>
          <input name="chuyenMon" value={form.chuyenMon} onChange={handleChange} />
        </div>

        <div className="bs-modal-actions">
          <button className="btn-cancel" onClick={onCancel}>Hủy</button>
          <button className="btn-save" onClick={handleSubmit}>Tạo</button>
        </div>
      </div>
    </div>
  )
}