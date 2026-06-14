# API Integrasi Data

REST API untuk manajemen data akademik (Jurusan, Kelas, Mata Kuliah, Ruangan).  
Dibangun dengan **Node.js Vercel Serverless Functions** + **MongoDB Atlas**.

---

## 🚀 Setup & Deploy

### 1. Clone & Install

```bash
git clone https://github.com/username/db-api-integrasi.git
cd db-api-integrasi
npm install
```

### 2. Buat MongoDB Atlas (Gratis)

1. Daftar di [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Buat **Free Cluster** (M0)
3. Buat Database User (username + password)
4. Whitelist IP: `0.0.0.0/0` (allow all — untuk Vercel)
5. Klik **Connect** → **Drivers** → salin connection string:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/
   ```

### 3. Setup Environment Variable

Buat file `.env.local` di root project:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/db_api_integrasi
```

### 4. Seed Data (import dari SQL ke MongoDB)

```bash
node lib/seed.js
```

### 5. Deploy ke Vercel

```bash
npm install -g vercel
vercel
```

Saat ditanya, pilih:
- Link to existing project? **No**
- Project name: `db-api-integrasi`
- Directory: `./` (default)

Tambahkan environment variable di Vercel Dashboard:
- `MONGODB_URI` → connection string MongoDB Atlas

---

## 📡 Endpoint

Base URL: `https://your-project.vercel.app`

| Method | Endpoint | Fungsi |
|--------|----------|--------|
| GET | `/api/jurusan` | Ambil semua jurusan |
| GET | `/api/jurusan?id={id}` | Ambil jurusan by ID |
| POST | `/api/jurusan` | Tambah jurusan |
| PUT | `/api/jurusan?id={id}` | Update jurusan |
| DELETE | `/api/jurusan?id={id}` | Hapus jurusan |
| GET | `/api/kelas` | Ambil semua kelas |
| GET | `/api/kelas?id={id}` | Ambil kelas by ID |
| POST | `/api/kelas` | Tambah kelas |
| PUT | `/api/kelas?id={id}` | Update kelas |
| DELETE | `/api/kelas?id={id}` | Hapus kelas |
| GET | `/api/mata-kuliah` | Ambil semua mata kuliah |
| GET | `/api/mata-kuliah?id={id}` | Ambil mata kuliah by ID |
| POST | `/api/mata-kuliah` | Tambah mata kuliah |
| PUT | `/api/mata-kuliah?id={id}` | Update mata kuliah |
| DELETE | `/api/mata-kuliah?id={id}` | Hapus mata kuliah |
| GET | `/api/ruangan` | Ambil semua ruangan |
| GET | `/api/ruangan?id={id}` | Ambil ruangan by ID |
| POST | `/api/ruangan` | Tambah ruangan |
| PUT | `/api/ruangan?id={id}` | Update ruangan |
| DELETE | `/api/ruangan?id={id}` | Hapus ruangan |

---

## 🧪 Testing di Postman

1. Buat **Collection** baru: `API Integrasi Data`
2. Tambahkan **Variable** Collection:
   - `base_url` = `https://your-project.vercel.app`
3. Gunakan `{{base_url}}/api/jurusan` di setiap request
4. Untuk POST/PUT, set **Body** → **raw** → **JSON**

---

## 📁 Struktur Project

```
db-api-integrasi/
├── api/
│   ├── jurusan/index.js
│   ├── kelas/index.js
│   ├── mata-kuliah/index.js
│   └── ruangan/index.js
├── lib/
│   ├── mongodb.js       # Koneksi MongoDB
│   └── seed.js          # Import data awal
├── public/
│   └── index.html       # Halaman dokumentasi API
├── vercel.json
├── package.json
└── README.md
```
