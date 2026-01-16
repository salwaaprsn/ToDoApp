# 📱 Aplikasi Todo List Berbasis Firebase

## 📌 Deskripsi Aplikasi

Aplikasi Todo List ini merupakan aplikasi sederhana yang dikembangkan
dengan memanfaatkan Firebase sebagai backend. Aplikasi ini menggunakan
Firebase Authentication untuk proses login dan register, Firestore Database
sebagai media penyimpanan data todo, serta Firebase Storage untuk upload
gambar pada setiap todo.

---

## ✨ Fitur Aplikasi

- 🔐 Login dan Register menggunakan Firebase Authentication
- ➕ Menambahkan data todo
- ✏️ Mengedit data todo
- 🗑️ Menghapus data todo
- ✅ Menandai todo sebagai selesai (Done)
- ⏳ Menandai todo sebagai belum selesai (Undone)
- 🖼️ Upload gambar pada setiap todo
- ☁️ Penyimpanan data menggunakan Firestore Database

---

## 📁 Struktur Folder Project

```text
MyTodoApp
├── .expo
├── .vscode
├── app
├── assets
├── components
├── config
│   └── firebase.ts
├── constants
├── hooks
├── node_modules
├── scripts
├── src
│   └── screens
│       ├── HomeScreen.tsx
│       ├── LoginScreen.tsx
│       └── RegisterScreen.tsx
├── .gitignore
├── app.json
├── App.tsx
├── babel.config.js
├── eslint.config.js
├── expo-env.d.ts
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```
---

## 🛠️ Teknologi yang Digunakan

- ⚛️ React / React Native / (Sesuaikan)
- 🔥 Firebase Authentication
- 🗄️ Firebase Firestore
- ☁️ Firebase Storage
- 🌐 JavaScript / TypeScript

## ▶️ Cara Menjalankan Aplikasi

1. Clone repository

```bash
git clone https://github.com/salwaaprsn/ToDoApp.git
cd ToDoApp
```
2. Install dependency

```bash
npm install
```

3. Konfigurasi Firebase

Buat project di Firebase Console lalu aktifkan:
- 🔐 Authentication (Email/Password)
- 🗃️ Firestore Database
- ☁️ Firebase Storage
- Salin konfigurasi Firebase ke file firebase.js

4. Jalankan project

```bash
npx expo start
```

---

## 🗃️ Perancangan Database

Aplikasi ini menggunakan Firestore Database dengan satu koleksi utama
bernama todos yang memiliki struktur sebagai berikut:

- 🆔 id : string (Auto-generated)
- 📝 title : string
- 📄 description : string
- ✅ status : "done" | "undone"
- 🖼️ imageUrl : string
- userId : string
- ⏰ createdAt : timestamp

---

## 🔗 Link Terkait

- **Video Demonstrasi:** [Tonton Demo](https://drive.google.com/file/d/1dmI-FCwWPgXXlG8seZbAihVQ4UHuIDLz/view?usp=drivesdk)

---

## 👩‍💻 Author

Nama : Salwa Aprilia Santi

NIM: 20230040141

Kelas: TI23F
