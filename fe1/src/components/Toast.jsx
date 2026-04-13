// src/components/Toast.jsx
import { useEffect } from 'react'

export default function Toast({ type = 'success', message, onClose, duration = 3000 }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [onClose, duration])

  const isSuccess = type === 'success'

  return (
    <>
      <style>{`
        @keyframes toastIn {
          from { transform: translateX(110%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        .toast-wrap {
          position: fixed; top: 20px; right: 20px; z-index: 9999;
          min-width: 290px; max-width: 360px;
          border-radius: 10px; overflow: hidden;
          box-shadow: 0 6px 24px rgba(0,49,122,0.18);
          animation: toastIn 0.28s cubic-bezier(.22,.68,0,1.2) forwards;
          font-family: 'Be Vietnam Pro', sans-serif;
        }
        .toast-header {
          display: flex; justify-content: space-between; align-items: center;
          padding: 10px 16px;
          background: linear-gradient(135deg, #005AE0, #00317A);
          color: #fff; font-weight: 700; font-size: 14px;
        }
        .toast-header.error {
          background: linear-gradient(135deg, #dc2626, #991b1b);
        }
        .toast-close {
          background: none; border: none; color: #fff;
          cursor: pointer; font-size: 18px; line-height: 1;
          opacity: .8; padding: 0;
        }
        .toast-close:hover { opacity: 1; }
        .toast-body {
          padding: 12px 16px; background: #fff;
          font-size: 13.5px; color: #1a2340;
          border-left: 4px solid #005AE0;
        }
        .toast-body.error { border-left-color: #dc2626; }
      `}</style>
      <div className="toast-wrap">
        <div className={`toast-header${isSuccess ? '' : ' error'}`}>
          <span>{isSuccess ? '✓  Thành công' : '✕  Thất bại'}</span>
          <button className="toast-close" onClick={onClose}>×</button>
        </div>
        <div className={`toast-body${isSuccess ? '' : ' error'}`}>{message}</div>
      </div>
    </>
  )
}
