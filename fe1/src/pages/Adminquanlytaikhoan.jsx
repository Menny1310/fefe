import { useState, useEffect } from "react";
import emailjs from '@emailjs/browser';

const initUsers = [
  { id: "01", username: "ql.anhnl", email: "anhnl@uni.edu.vn", name: "Nguyễn Lan Anh", status: "Hoạt động", program: "Khoa học máy tính", khoa: "CNTT", trinh_do: "Đại học", ma_ctdt: "", password: "123456" },
  { id: "02", username: "ql.tritm", email: "tritm@uni.edu.vn", name: "Trần Minh Trí", status: "Không có", program: "Tài chính", khoa: "Kinh tế", trinh_do: "Đại học", ma_ctdt: "", password: "123456" },
  { id: "03", username: "ql.hanglt", email: "hanglt@uni.edu.vn", name: "Lê Thu Hằng", status: "Đã thu hồi", program: "Y khoa", khoa: "Y dược", trinh_do: "Đại học", ma_ctdt: "", password: "123456" },
  { id: "04", username: "ql.huypq", email: "huypq@uni.edu.vn", name: "Phạm Quang Huy", status: "Hoạt động", program: "Trí tuệ nhân tạo", khoa: "CNTT", trinh_do: "Đại học", ma_ctdt: "", password: "123456" },
];

const statusColor = {
  "Hoạt động": { bg: "#D1FAE5", color: "#065F46" },
  "Không có": { bg: "#E5E7EB", color: "#374151" },
  "Đã thu hồi": { bg: "#FEF3C7", color: "#92400E" },
};

const emptyForm = { username: "", email: "", name: "", khoa: "", trinh_do: "Đại học", ma_ctdt: "", ten_ctdt: "", password: "" };

const inputStyle = {
  width: "100%", padding: "10px 14px", border: "1.5px solid #D1D5DB",
  borderRadius: 8, fontSize: 14, outline: "none", color: "#374151", background: "#fff", height: 44,
};

// Hàm tạo mật khẩu mặc định
const generateRandomPassword = () => {
  return "123456";
};

// Modal xác nhận xóa
function ConfirmDeleteModal({ username, onClose, onConfirm }) {
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.4)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: "#fff", borderRadius: 12, width: 420, maxWidth: "92vw", boxShadow: "0 8px 40px rgba(0,0,0,0.22)", overflow: "hidden" }}>
        <div style={{
          background: "linear-gradient(90deg, #005AE0 0%, #00317A 100%)",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#fff" }}>Xóa tài khoản</span>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#fff", opacity: 0.8, lineHeight: 1 }}>×</button>
        </div>
        
        <div style={{ padding: "28px 24px 24px" }}>
          <p style={{ fontSize: 14, color: "#374151", marginBottom: 28 }}>
            Bạn muốn xóa tài khoản <strong>{username}</strong>?
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
            <button onClick={onClose} style={{
              padding: "8px 28px",
              border: "1.5px solid #D1D5DB",
              borderRadius: 8,
              background: "#fff",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              color: "#374151"
            }}>Hủy</button>
            <button onClick={onConfirm} style={{
              padding: "8px 28px",
              border: "none",
              borderRadius: 8,
              background: "linear-gradient(90deg, #005AE0 0%, #00317A 100%)",
              color: "#fff",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer"
            }}>Đồng ý</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Toast thông báo
function ResultToast({ type, title, message, errorMessage, onClose, onSendEmail, emailData }) {
  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 400, width: 340, borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.18)" }}>
      <div style={{
        background: "linear-gradient(90deg, #005AE0 0%, #00317A 100%)",
        padding: "14px 18px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>{title}</span>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer", opacity: 0.8, lineHeight: 1 }}>×</button>
      </div>
      <div style={{ background: "#fff", padding: "18px 18px 16px" }}>
        {type === "success" ? (
          <>
            <p style={{ fontSize: 14, color: "#374151", marginBottom: 16 }}>{message}</p>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={() => onSendEmail(emailData)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "none",
                  border: "1.5px solid #D1D5DB",
                  borderRadius: 8,
                  padding: "8px 20px",
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  color: "#374151"
                }}
              >
                ✉️ Gửi email
              </button>
            </div>
          </>
        ) : (
          <p style={{ fontSize: 14, color: "#EF4444", padding: "4px 0" }}>Lỗi: {errorMessage}</p>
        )}
      </div>
    </div>
  );
}

function Modal({ title, form, setForm, onClose, onSubmit, submitLabel }) {
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.4)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: "#fff", borderRadius: 12, width: 640, maxWidth: "92vw", padding: "28px 32px", boxShadow: "0 8px 40px rgba(0,0,0,0.22)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <span style={{ fontWeight: 700, fontSize: 17, color: "#111827" }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#6B7280" }}>×</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 20px", marginBottom: 14 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Tên đăng nhập</label>
            <input style={inputStyle} value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Khoa</label>
            <input style={inputStyle} value={form.khoa} onChange={e => setForm({ ...form, khoa: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Email</label>
            <input style={inputStyle} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Họ tên người dùng</label>
            <input style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.5fr", gap: "0 14px", marginBottom: 26 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Trình độ đào tạo</label>
            <div style={{ position: "relative" }}>
              <select style={{ ...inputStyle, appearance: "none", paddingRight: 28 }} value={form.trinh_do} onChange={e => setForm({ ...form, trinh_do: e.target.value })}>
                <option>Đại học</option><option>Cao học</option><option>Tiến sĩ</option>
              </select>
              <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", fontSize: 11, color: "#9CA3AF" }}>▼</span>
            </div>
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Mã Chương trình đào tạo</label>
            <input style={inputStyle} value={form.ma_ctdt} onChange={e => setForm({ ...form, ma_ctdt: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Tên Chương trình đào tạo</label>
            <input style={inputStyle} value={form.ten_ctdt} onChange={e => setForm({ ...form, ten_ctdt: e.target.value })} />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button onClick={onClose} style={{ padding: "8px 24px", border: "1.5px solid #D1D5DB", borderRadius: 8, background: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", color: "#374151" }}>Hủy</button>
          <button onClick={onSubmit} style={{ padding: "8px 24px", border: "none", borderRadius: 8, background: "linear-gradient(90deg,#005AE0,#00317A)", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{submitLabel}</button>
        </div>
      </div>
    </div>
  );
}

export default function Adminquanlytaikhoan({ user, onLogout }) {
  const [users, setUsers] = useState(initUsers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Trạng thái");
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeTab, setActiveTab] = useState("Tài khoản");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [addForm, setAddForm] = useState(emptyForm);
  const [editForm, setEditForm] = useState(emptyForm);
  const [toast, setToast] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [emailSending, setEmailSending] = useState(false);

  // Khởi tạo EmailJS với Public Key
  useEffect(() => {
    emailjs.init('M2STS4wuKh6ya7GS6');
  }, []);

  // Hàm gửi email thật
  const sendEmailToUser = async (userData) => {
    setEmailSending(true);
    
    const templateParams = {
      to_email: userData.email,
      to_name: userData.name,
      username: userData.username,
      password: userData.password,
      khoa: userData.khoa || "Chưa cập nhật",
      program: userData.program || "Chưa cập nhật",
      login_link: `${window.location.origin}/login`,
      year: new Date().getFullYear()
    };
    
    try {
      const response = await emailjs.send(
        'service_obh37uy',
        'template_nts5ofd',
        templateParams
      );
      
      console.log('Email sent:', response);
      
      // Thông báo gửi email thành công
      alert(`✅ Gửi email thành công!\n\nThông tin tài khoản đã được gửi qua email.`);
      
      setEmailSending(false);
      return true;
      
    } catch (error) {
      console.error('Lỗi:', error);
      alert(`❌ Gửi email thất bại!\n\nLỗi: ${error.text || error.message}`);
      setEmailSending(false);
      return false;
    }
  };

  const handleSendEmailOnCreate = async (emailData) => {
    if (emailData) {
      await sendEmailToUser(emailData);
    }
    setToast(null);
  };

  const handleSendSingleEmail = async (user) => {
    await sendEmailToUser({
      email: user.email,
      name: user.name,
      username: user.username,
      password: user.password || "123456",
      khoa: user.khoa,
      program: user.program
    });
  };

  const handleCreate = () => {
    if (!addForm.username || !addForm.email || !addForm.name) {
      setToast({ type: "error", title: "Thất bại", errorMessage: "Vui lòng điền đầy đủ thông tin!" });
      setTimeout(() => setToast(null), 4000);
      return;
    }

    const randomPassword = generateRandomPassword();
    const newUser = {
      id: String(users.length + 1).padStart(2, "0"),
      username: addForm.username,
      email: addForm.email,
      name: addForm.name,
      status: "Hoạt động",
      program: addForm.ten_ctdt || addForm.khoa || "---",
      khoa: addForm.khoa,
      trinh_do: addForm.trinh_do,
      ma_ctdt: addForm.ma_ctdt,
      password: randomPassword,
    };
    
    setUsers([...users, newUser]);
    setShowAddModal(false);
    setAddForm(emptyForm);
    
    // Thông báo không hiển thị mật khẩu
    setToast({
      type: "success",
      title: "Thành công",
      message: `Tài khoản ${addForm.username} đã được tạo!`,
      emailData: {
        username: newUser.username,
        password: randomPassword,
        email: newUser.email,
        name: newUser.name,
        khoa: newUser.khoa,
        program: newUser.program,
      }
    });
    setTimeout(() => setToast(null), 6000);
  };

  const handleEdit = (u) => {
    setEditUser(u);
    setEditForm({ 
      username: u.username, email: u.email, name: u.name, 
      khoa: u.khoa || "", trinh_do: u.trinh_do || "Đại học", 
      ma_ctdt: u.ma_ctdt || "", ten_ctdt: u.program || "",
      password: u.password || ""
    });
  };

  const handleSave = () => {
    if (!editForm.username || !editForm.email || !editForm.name) {
      setToast({ type: "error", title: "Thất bại", errorMessage: "Vui lòng điền đầy đủ thông tin!" });
      setTimeout(() => setToast(null), 4000);
      return;
    }

    setUsers(users.map(u => u.id === editUser.id ? { 
      ...u, username: editForm.username, email: editForm.email, 
      name: editForm.name, khoa: editForm.khoa, trinh_do: editForm.trinh_do, 
      ma_ctdt: editForm.ma_ctdt, program: editForm.ten_ctdt || editForm.khoa || u.program 
    } : u));
    setEditUser(null);
    setToast({ type: "success", title: "Thành công", message: `Tài khoản ${editForm.username} đã được cập nhật!` });
    setTimeout(() => setToast(null), 4000);
  };

  const handleDeleteClick = (user) => setDeleteConfirm(user);
  const handleDeleteConfirm = () => {
    if (deleteConfirm) {
      setUsers(users.filter(u => u.id !== deleteConfirm.id));
      setDeleteConfirm(null);
      setToast({ type: "success", title: "Thành công", message: `Tài khoản ${deleteConfirm.username} đã được xóa!` });
      setTimeout(() => setToast(null), 4000);
    }
  };

  const handleLogout = () => {
    setShowDropdown(false);
    if (onLogout) onLogout();
  };

  const displayName = user?.name || user?.username || "Admin";
  const userInitial = displayName.charAt(0).toUpperCase();
  const filtered = users.filter((u) => {
    const matchSearch = u.username.toLowerCase().includes(search.toLowerCase()) || u.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "Trạng thái" || u.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { margin: 0; padding: 0; background: #CFE5F9; overflow: hidden; }
        html { overflow: hidden; }
      `}</style>
      
      <div style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#CFE5F9",
        fontFamily: "'Be Vietnam Pro', 'Segoe UI', sans-serif",
        overflow: "hidden",
      }}>
        {/* Header */}
        <div style={{ flexShrink: 0, background: "#fff", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ fontWeight: 800, fontSize: 22, color: "#005AE0" }}>Logo</div>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9CA3AF", fontSize: 14 }}>🔍</span>
              <input placeholder="Tìm kiếm" style={{ paddingLeft: 36, paddingRight: 12, height: 36, border: "1.5px solid #E5E7EB", borderRadius: 20, fontSize: 14, outline: "none", width: 220, background: "#F9FAFB" }} />
            </div>
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.8">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                <line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>
              </svg>
              <span style={{ position: "absolute", top: -3, right: -3, width: 9, height: 9, background: "#005AE0", borderRadius: "50%", border: "2px solid #fff" }} />
            </div>
            
            <div style={{ position: "relative", cursor: "pointer" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.8">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span style={{ position: "absolute", top: -3, right: -3, width: 9, height: 9, background: "#005AE0", borderRadius: "50%", border: "2px solid #fff" }} />
            </div>
            
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setShowDropdown(!showDropdown)}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#005AE0,#00317A)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>{userInitial}</div>
                <div><div style={{ fontWeight: 600, fontSize: 14 }}>{displayName}</div><div style={{ fontSize: 12, color: "#6B7280" }}>Admin</div></div>
                <span style={{ fontSize: 11, color: "#6B7280" }}>▲</span>
              </div>
              {showDropdown && (
                <div style={{ position: "absolute", right: 0, top: 48, background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, boxShadow: "0 4px 16px rgba(0,0,0,0.1)", zIndex: 200, minWidth: 140 }}>
                  <div style={{ padding: "10px 16px", cursor: "pointer", fontSize: 14, color: "#374151" }} onClick={handleLogout}>→ Đăng xuất</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navbar */}
        <div style={{ flexShrink: 0, background: "linear-gradient(90deg, #005AE0 0%, #00317A 100%)", padding: "0 24px", display: "flex", gap: 4 }}>
          {["Trang chủ", "Tài khoản"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: "14px 24px", border: "none",
              background: activeTab === tab ? "linear-gradient(180deg,#005AE0 0%,#00317A 100%)" : "transparent",
              color: "#fff", fontWeight: activeTab === tab ? 700 : 400, fontSize: 15, cursor: "pointer",
            }}>{tab}</button>
          ))}
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflow: "auto", padding: "24px" }}>
          <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ cursor: "pointer", color: "#005AE0" }}>Trang chủ</span>
            <span>›</span>
            <span>Danh sách tài khoản quản lý</span>
          </div>

          <div style={{
            background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 2px 12px rgba(0,90,224,0.07)",
            maxWidth: 1200, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column",
            maxHeight: "calc(100vh - 64px - 52px - 48px - 48px)",
          }}>
            <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontWeight: 700, fontSize: 18 }}>Tài khoản quản lý</span>
                <span style={{ background: "#EFF6FF", color: "#005AE0", borderRadius: 20, padding: "2px 12px", fontSize: 12, fontWeight: 600 }}>100 tài khoản</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ position: "relative" }}>
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ appearance: "none", padding: "8px 32px 8px 14px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, background: "#fff", cursor: "pointer" }}>
                    <option value="Trạng thái">Trạng thái</option>
                    <option>Hoạt động</option><option>Không có</option><option>Đã thu hồi</option>
                  </select>
                  <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", fontSize: 11 }}>▼</span>
                </div>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#9CA3AF", fontSize: 14 }}>🔍</span>
                  <input placeholder="Tìm kiếm" value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 32, paddingRight: 12, height: 36, border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", width: 160 }} />
                </div>
                <button onClick={() => setShowAddModal(true)} style={{ background: "linear-gradient(90deg,#005AE0,#00317A)", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>+ Thêm tài khoản</button>
              </div>
            </div>

            <div style={{ flex: 1, overflowY: "auto", overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
                <thead style={{ position: "sticky", top: 0, background: "#fff", zIndex: 1 }}>
                  <tr style={{ borderBottom: "2px solid #F3F4F6" }}>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 13, fontWeight: 600, color: "#6B7280", whiteSpace: "nowrap" }}>#</th>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 13, fontWeight: 600, color: "#6B7280", whiteSpace: "nowrap" }}>Tên đăng nhập</th>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 13, fontWeight: 600, color: "#6B7280", whiteSpace: "nowrap" }}>Email</th>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 13, fontWeight: 600, color: "#6B7280", whiteSpace: "nowrap" }}>Tên người dùng</th>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 13, fontWeight: 600, color: "#6B7280", whiteSpace: "nowrap" }}>Trạng thái</th>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 13, fontWeight: 600, color: "#6B7280", whiteSpace: "nowrap" }}>Khoa</th>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 13, fontWeight: 600, color: "#6B7280", whiteSpace: "nowrap" }}>Chương trình đào tạo</th>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 13, fontWeight: 600, color: "#6B7280", whiteSpace: "nowrap" }}>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u) => (
                    <tr key={u.id} style={{ borderBottom: "1px solid #F3F4F6", height: 62 }}
                      onMouseEnter={e => e.currentTarget.style.background = "#F0F7FF"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <td style={{ padding: "0 12px", fontSize: 13, color: "#9CA3AF", whiteSpace: "nowrap" }}>{u.id}</td>
                      <td style={{ padding: "0 12px", fontSize: 14, fontWeight: 600, color: "#111827", whiteSpace: "nowrap" }}>{u.username}</td>
                      <td style={{ padding: "0 12px", fontSize: 13, color: "#6B7280", whiteSpace: "nowrap" }}>{u.email}</td>
                      <td style={{ padding: "0 12px", fontSize: 13, color: "#374151", whiteSpace: "nowrap" }}>{u.name}</td>
                      <td style={{ padding: "0 12px", whiteSpace: "nowrap" }}>
                        <span style={{ 
                          background: statusColor[u.status]?.bg, 
                          color: statusColor[u.status]?.color, 
                          borderRadius: 20, 
                          padding: "3px 12px", 
                          fontSize: 12, 
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                          display: "inline-block"
                        }}>{u.status}</span>
                      </td>
                      <td style={{ padding: "0 12px", fontSize: 13, color: "#374151", whiteSpace: "nowrap" }}>{u.khoa || "---"}</td>
                      <td style={{ padding: "0 12px", fontSize: 13, color: "#374151", whiteSpace: "nowrap" }}>{u.program}</td>
                      <td style={{ padding: "0 12px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                          <button title="Sửa" onClick={() => handleEdit(u)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                          </button>
                          <button title="Xóa" onClick={() => handleDeleteClick(u)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                              <path d="M10 11v6M14 11v6"/>
                              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                            </svg>
                          </button>
                          <button 
                            title="Gửi email" 
                            onClick={() => handleSendSingleEmail(u)}
                            disabled={emailSending}
                            style={{ background: "none", border: "none", cursor: "pointer", padding: 0, opacity: emailSending ? 0.5 : 1 }}>
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2">
                              <rect x="2" y="4" width="20" height="16" rx="2"/>
                              <polyline points="2,4 12,13 22,4"/>
                            </svg>
                          </button>
                          <button title="Khóa" style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
              <span style={{ fontSize: 12, color: "#9CA3AF" }}>Hiển thị {filtered.length} trên 100 kết quả</span>
              <div style={{ display: "flex", gap: 4 }}>
                <button style={{ border: "1px solid #E5E7EB", background: "#fff", borderRadius: 6, width: 30, height: 30, cursor: "pointer" }}>‹</button>
                {[1,2,3,4].map((p) => (
                  <button key={p} style={{ border: p===1?"none":"1px solid #E5E7EB", background: p===1?"linear-gradient(90deg,#005AE0,#00317A)":"#fff", color: p===1?"#fff":"#374151", borderRadius: 6, width: 30, height: 30, cursor: "pointer", fontWeight: p===1?700:400 }}>{p}</button>
                ))}
                <button style={{ border: "1px solid #E5E7EB", background: "#fff", borderRadius: 6, width: 30, height: 30, cursor: "pointer" }}>›</button>
              </div>
            </div>
          </div>
        </div>

        {showAddModal && (
          <Modal title="Thêm tài khoản Quản lý" form={addForm} setForm={setAddForm}
            onClose={() => { setShowAddModal(false); setAddForm(emptyForm); }}
            onSubmit={handleCreate} submitLabel="Tạo" />
        )}

        {editUser && (
          <Modal title="Chỉnh sửa tài khoản Quản lý" form={editForm} setForm={setEditForm}
            onClose={() => setEditUser(null)}
            onSubmit={handleSave} submitLabel="Lưu" />
        )}

        {deleteConfirm && (
          <ConfirmDeleteModal
            username={deleteConfirm.username}
            onClose={() => setDeleteConfirm(null)}
            onConfirm={handleDeleteConfirm}
          />
        )}

        {toast && (
          <ResultToast
            type={toast.type}
            title={toast.title}
            message={toast.message}
            errorMessage={toast.errorMessage}
            onClose={() => setToast(null)}
            onSendEmail={handleSendEmailOnCreate}
            emailData={toast.emailData}
          />
        )}
      </div>
    </>
  );
}