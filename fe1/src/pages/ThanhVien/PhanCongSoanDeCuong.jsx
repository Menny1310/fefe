// src/pages/ThanhVien/PhanCongSoanDeCuong.jsx
import { useState } from 'react'

const MOCK_MONHOC = [
  { ma: 'MH001', ten: 'Cấu trúc dữ liệu và giải thuật' },
  { ma: 'MH002', ten: 'Mô hình hóa' },
  { ma: 'MH003', ten: 'Lập trình hướng đối tượng' },
  { ma: 'MH004', ten: 'Cơ sở dữ liệu' },
]

export default function PhanCongSoanDeCuong({ onSave, onCancel }) {
  const [selectedMon, setSelectedMon] = useState([])
  const [searchMon, setSearchMon] = useState('')

  const toggleMon = (ma) => {
    if (selectedMon.includes(ma)) {
      setSelectedMon(selectedMon.filter(m => m !== ma))
    } else {
      setSelectedMon([...selectedMon, ma])
    }
  }

  const filteredMon = MOCK_MONHOC.filter(m =>
    m.ten.toLowerCase().includes(searchMon.toLowerCase())
  )

  const handleSubmit = () => {
    if (selectedMon.length === 0) {
      alert("Vui lòng chọn ít nhất một môn học!")
      return
    }
    onSave()
  }

  return (
    <div className="bs-overlay">
      <div className="bs-modal" style={{ maxWidth: '680px', width: '90%' }}>
        <div className="bs-modal-header">
          <span>Phân công soạn đề cương</span>
          <button className="bs-modal-close" onClick={onCancel}>×</button>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <input
            placeholder="Tìm môn học..."
            value={searchMon}
            onChange={e => setSearchMon(e.target.value)}
            style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #b8d8f0' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <div style={{ flex: 1 }}>
            <h4 style={{ marginBottom: '10px', color: '#1a2340' }}>Danh sách môn học chưa phân công</h4>
            <div style={{ maxHeight: '320px', overflowY: 'auto', border: '1px solid #cfe5f9', borderRadius: '8px' }}>
              {filteredMon.map(m => (
                <div
                  key={m.ma}
                  onClick={() => toggleMon(m.ma)}
                  style={{
                    padding: '10px 14px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #e2e8f0',
                    background: selectedMon.includes(m.ma) ? '#d6ecf8' : 'transparent'
                  }}
                >
                  <input type="checkbox" checked={selectedMon.includes(m.ma)} readOnly style={{ marginRight: '10px' }} />
                  {m.ma} - {m.ten}
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <h4 style={{ marginBottom: '10px', color: '#1a2340' }}>Các môn học đã chọn</h4>
            <div style={{ padding: '12px', background: '#fff', borderRadius: '8px', minHeight: '200px' }}>
              {selectedMon.length > 0 ? (
                selectedMon.map(ma => {
                  const mon = MOCK_MONHOC.find(m => m.ma === ma)
                  return <div key={ma} style={{ padding: '6px 0' }}>• {mon?.ten}</div>
                })
              ) : (
                <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>Chưa chọn môn học nào</p>
              )}
            </div>
          </div>
        </div>

        <div className="bs-modal-actions" style={{ marginTop: '24px' }}>
          <button className="btn-cancel" onClick={onCancel}>Hủy</button>
          <button className="btn-save" onClick={handleSubmit}>Phân công</button>
        </div>
      </div>
    </div>
  )
}