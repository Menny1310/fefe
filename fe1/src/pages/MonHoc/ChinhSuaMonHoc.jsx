// src/pages/MonHoc/ChinhSuaMonHoc.jsx
import { useState, useEffect } from 'react'

export default function ChinhSuaMonHoc({ danhSach = [], onSave, onCancel }) {
  const [selectedMa, setSelectedMa] = useState('')
  const [form, setForm] = useState({ ma:'', ten:'', lyThuyet:'', thucHanh:'', batDau:'', ketThuc:'' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!selectedMa) { setForm({ ma:'', ten:'', lyThuyet:'', thucHanh:'', batDau:'', ketThuc:'' }); return }
    const found = danhSach.find(m => m.ma === selectedMa)
    if (found) setForm({
      ma: found.ma, ten: found.ten,
      lyThuyet: found.lyThuyet ?? '',
      thucHanh: found.thucHanh ?? '',
      batDau: found.batDau ?? '',
      ketThuc: found.ketThuc ?? '',
    })
  }, [selectedMa, danhSach])

  const change = ({ target: { name, value } }) => {
    setForm(p => ({ ...p, [name]: value }))
    setErrors(p => ({ ...p, [name]: '' }))
  }

  const handleSave = () => {
    const e = {}
    if (!selectedMa)       e.select = 'Vui lòng chọn môn học'
    if (!form.ten.trim())  e.ten    = 'Vui lòng nhập tên môn học'
    if (Object.keys(e).length) { setErrors(e); return }
    onSave({ ...form,
      lyThuyet: Number(form.lyThuyet),
      thucHanh: Number(form.thucHanh),
      tinChi: (Number(form.lyThuyet)||0) + (Number(form.thucHanh)||0),
    })
  }

  const editFields = [
    { label: 'Mã môn học',           name: 'ma',       type: 'text',   disabled: true },
    { label: 'Tên môn học',          name: 'ten',      type: 'text',   disabled: false },
    { label: 'Số tín chỉ lý thuyết', name: 'lyThuyet', type: 'number', disabled: false },
    { label: 'Số tín chỉ thực hành', name: 'thucHanh', type: 'number', disabled: false },
    { label: 'Thời gian bắt đầu',    name: 'batDau',   type: 'date',   disabled: false },
    { label: 'Thời gian kết thúc',   name: 'ketThuc',  type: 'date',   disabled: false },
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
        .form-card h2 { font-size: 20px; font-weight: 800; color: #1a2340; margin-bottom: 22px; }
        .select-row { margin-bottom: 22px; }
        .select-row label {
          display: block; font-size: 13.5px; font-weight: 600;
          color: #1a2340; margin-bottom: 6px;
        }
        .select-row select {
          width: 55%; padding: 9px 14px; border-radius: 8px;
          border: 1.5px solid #b8d8f0; font-size: 14px;
          font-family: 'Be Vietnam Pro', sans-serif;
          background: #fff; color: #1a2340; outline: none;
          transition: border-color .2s, box-shadow .2s;
          cursor: pointer;
        }
        .select-row select:focus { border-color: #005AE0; box-shadow: 0 0 0 3px rgba(0,90,224,0.12); }
        .select-row select.err { border-color: #dc2626; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 32px; margin-bottom: 28px; }
        .form-field label { display: block; font-size: 13.5px; font-weight: 600; color: #1a2340; margin-bottom: 6px; }
        .form-field input {
          width: 100%; padding: 9px 14px; border-radius: 8px;
          border: 1.5px solid #b8d8f0; font-size: 14px;
          font-family: 'Be Vietnam Pro', sans-serif;
          background: #fff; color: #1a2340; outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .form-field input:focus:not(:disabled) { border-color: #005AE0; box-shadow: 0 0 0 3px rgba(0,90,224,0.12); }
        .form-field input.err { border-color: #dc2626; }
        .form-field input:disabled { background: #e8f0f8; color: #94a3b8; cursor: not-allowed; }
        .err-msg { color: #dc2626; font-size: 12px; margin-top: 4px; }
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
      `}</style>

      <div className="form-card">
        <h2>Chỉnh sửa môn học</h2>

        <div className="select-row">
          <label>Chọn môn học</label>
          <select
            className={errors.select ? 'err' : ''}
            value={selectedMa}
            onChange={e => { setSelectedMa(e.target.value); setErrors({}) }}
          >
            <option value="">-- Chọn môn học --</option>
            {danhSach.map(m => (
              <option key={m.ma} value={m.ma}>{m.ten} ({m.ma})</option>
            ))}
          </select>
          {errors.select && <div className="err-msg">{errors.select}</div>}
        </div>

        <div className="form-grid">
          {editFields.map(f => (
            <div className="form-field" key={f.name}>
              <label>{f.label}</label>
              <input
                className={errors[f.name] ? 'err' : ''}
                type={f.type}
                name={f.name}
                value={form[f.name]}
                onChange={change}
                disabled={f.disabled || !selectedMa}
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
