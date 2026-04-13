// src/pages/ThanhVien/ChinhSuaTaiKhoan.jsx
import { useState, useEffect } from 'react'

export default function ChinhSuaTaiKhoan({ member, onSave, onCancel }) {
  const [form, setForm] = useState({
    tenDangNhap: '', hoTen: '', email: '', hocHam: '', hocVi: '', chuyenMon: ''
  })

  useEffect(() => {
    if (member) {
      setForm({
        tenDangNhap: member.tenDangNhap || '',
        hoTen: member.hoTen || '',
        email: member.email || '',
        hocHam: member.hocHam || '',
        hocVi: member.hocVi || '',
        chuyenMon: member.chuyenMon || ''
      })
    } else {
      setForm({ tenDangNhap: '', hoTen: '', email: '', hocHam: '', hocVi: '', chuyenMon: '' })
    }
  }, [member])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSave = () => {
    if (!form.tenDangNhap || !form.hoTen || !form.email) {
      alert("Thiếu thông tin bắt buộc!")
      return
    }
    onSave({ ...form, id: member ? member.id : Date.now() })
  }

  return (
    <div className="bs-overlay">
      <div className="bs-modal" style={{ maxWidth: '500px' }}>
        <div className="bs-modal-header">
          <span>Chỉnh sửa tài khoản</span>
          <button className="bs-modal-close" onClick={onCancel}>×</button>
        </div>

        <div className="modal-field"><label>Tên đăng nhập</label><input name="tenDangNhap" value={form.tenDangNhap} onChange={handleChange} /></div>
        <div className="modal-field"><label>Họ tên người dùng</label><input name="hoTen" value={form.hoTen} onChange={handleChange} /></div>
        <div className="modal-field"><label>Email</label><input name="email" value={form.email} onChange={handleChange} /></div>
        <div className="modal-field"><label>Học hàm</label><input name="hocHam" value={form.hocHam} onChange={handleChange} /></div>
        <div className="modal-field"><label>Học vị</label><input name="hocVi" value={form.hocVi} onChange={handleChange} /></div>
        <div className="modal-field"><label>Trình độ chuyên môn</label><input name="chuyenMon" value={form.chuyenMon} onChange={handleChange} /></div>

        <div className="bs-modal-actions">
          <button className="btn-cancel" onClick={onCancel}>Hủy</button>
          <button className="btn-save" onClick={handleSave}>Lưu</button>
        </div>
      </div>
    </div>
  )
}