# 📚 Quản lý Môn học – v2 (Pixel Perfect)

## 🚀 Cách chạy

```bash
npm install
npm run dev
# Mở http://localhost:5173
```

## 🎨 Màu sắc sử dụng
- Background card / sidebar: `#CFE5F9`
- Gradient chính:  `#005AE0` → `#00317A`
- Font: **Be Vietnam Pro**

## 📁 Cấu trúc
```
src/
├── components/
│   ├── Navbar.jsx          ← Navbar dùng chung
│   └── Toast.jsx           ← Thông báo success/error
├── pages/MonHoc/
│   ├── MonHoc.jsx          ← Quản lý (tạo/sửa/xoá)
│   ├── TaoMonHoc.jsx       ← Form tạo
│   ├── ChinhSuaMonHoc.jsx  ← Form chỉnh sửa
│   └── MonHocBienSoan.jsx  ← Biên soạn
├── App.jsx
├── main.jsx
└── theme.css               ← CSS variables
```

## 🔧 Đổi role demo
Mở `src/App.jsx`, sửa:
```js
const DEMO_ROLE = 'quan-ly'   // hoặc 'bien-soan'
```
