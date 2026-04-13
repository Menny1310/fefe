// src/pages/MonHoc/TaoMonHoc.jsx
import { useState } from 'react'

const EMPTY = { ten: '', ma: '', lyThuyet: '', thucHanh: '', batDau: '', ketThuc: '' }

export default function TaoMonHoc({ onSave, onCancel }) {
  const [form, setForm]     = useState(EMPTY)
  const [errors, setErrors] = useState({})

  const change = ({ target: { name, value } }) => {
    setForm(p => ({ ...p, [name]: value }))
    setErrors(p => ({ ...p, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.ten.trim())  e.ten      = 'Vui lòng nhập tên môn học'
    if (!form.ma.trim())   e.ma       = 'Vui lòng nhập mã môn học'
    if (!form.lyThuyet)    e.lyThuyet = 'Vui lòng nhập số tín chỉ lý thuyết'
    if (!form.thucHanh)    e.thucHanh = 'Vui lòng nhập số tín chỉ thực hành'
    if (!form.batDau)      e.batDau   = 'Vui lòng chọn thời gian bắt đầu'
    if (!form.ketThuc)     e.ketThuc  = 'Vui lòng chọn thời gian kết thúc'
    return e
  }

  const handleSave = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    onSave({
      ten: form.ten, ma: form.ma,
      lyThuyet: Number(form.lyThuyet),
      thucHanh: Number(form.thucHanh),
      tinChi: Number(form.lyThuyet) + Number(form.thucHanh),
      batDau: form.batDau, ketThuc: form.ketThuc,
      tinhTrangBienSoan: 'Chưa biên soạn',
      tinhTrangPhanCong: 'Chưa phân công',
      hoanThanh: '',
    })
    setForm(EMPTY)
  }

  const fields = [
    { label: 'Tên môn học',           name: 'ten',      type: 'text',   col: 1 },
    { label: 'Mã môn học',            name: 'ma',       type: 'text',   col: 2 },
    { label: 'Số tín chỉ lý thuyết',  name: 'lyThuyet', type: 'number', col: 1 },
    { label: 'Số tín chỉ thực hành',  name: 'thucHanh', type: 'number', col: 2 },
    { label: 'Thời gian bắt đầu',     name: 'batDau',   type: 'date',   col: 1 },
    { label: 'Thời gian kết thúc',    name: 'ketThuc',  type: 'date',   col: 2 },
  ]

  return (
    <>
      <style>{`
        .form-card {
          background: linear-gradient(160deg, #e8f3fd 0%, #cfe5f9 100%);
          border-radius: 14px; padding: 30px 32px;
          box-shadow: 0 2px 16px rgba(0,90,224,0.07);
          font-family: 'Be Vietnam Pro', sans-serif;
        }
        .form-card h2 { font-size: 20px; font-weight: 800; color: #1a2340; margin-bottom: 26px; }
        .form-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 18px 32px; margin-bottom: 28px;
        }
        .form-field label {
          display: block; font-size: 13.5px; font-weight: 600;
          color: #1a2340; margin-bottom: 6px;
        }
        .form-field input, .form-field select {
          width: 100%; padding: 9px 14px; border-radius: 8px;
          border: 1.5px solid #b8d8f0; font-size: 14px;
          font-family: 'Be Vietnam Pro', sans-serif;
          background: #fff; color: #1a2340; outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .form-field input:focus, .form-field select:focus {
          border-color: #005AE0; box-shadow: 0 0 0 3px rgba(0,90,224,0.12);
        }
        .form-field input.err { border-color: #dc2626; }
        .form-field .err-msg { color: #dc2626; font-size: 12px; margin-top: 4px; }
        .form-field input:disabled { background: #f0f4f8; color: #94a3b8; }

        .form-actions { display: flex; justify-content: flex-end; gap: 12px; }
        .btn-cancel {
          padding: 9px 26px; border-radius: 8px; border: 1.5px solid #b8d8f0;
          background: #fff; color: #1a2340; font-weight: 600; font-size: 14px;
          font-family: 'Be Vietnam Pro', sans-serif; cursor: pointer;
          transition: border-color .2s, background .2s;
        }
        .btn-cancel:hover { border-color: #005AE0; background: #f0f7ff; }
        .btn-save {
          padding: 9px 26px; border-radius: 8px; border: none;
          background: linear-gradient(135deg, #005AE0, #00317A);
          color: #fff; font-weight: 700; font-size: 14px;
          font-family: 'Be Vietnam Pro', sans-serif; cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,90,224,0.3);
          transition: opacity .2s, transform .1s;
        }
        .btn-save:hover { opacity: .9; transform: translateY(-1px); }
        .btn-save:active { transform: translateY(0); }
      `}</style>

      <div className="form-card">
        <h2>Tạo môn học</h2>
        <div className="form-grid">
          {fields.map(f => (
            <div className="form-field" key={f.name}>
              <label>{f.label}</label>
              <input
                className={errors[f.name] ? 'err' : ''}
                type={f.type}
                name={f.name}
                value={form[f.name]}
                onChange={change}
              />
              {errors[f.name] && <div className="err-msg">{errors[f.name]}</div>}
            </div>
          ))}
        </div>
        <div className="form-actions">
          <button className="btn-cancel" onClick={onCancel}>Huỷ</button>
          <button className="btn-save" onClick={handleSave}>Lưu</button>
        </div>
      </div>
    </>
  )
}
