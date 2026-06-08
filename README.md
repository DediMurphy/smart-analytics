# 📊 Smart Data Analytics & Auto-Report Generator

> Aplikasi yang mengubah pertanyaan bahasa Indonesia menjadi query SQL secara otomatis menggunakan AI lokal, lalu menampilkan hasilnya dalam bentuk tabel dan grafik interaktif.

![Tech Stack](https://img.shields.io/badge/.NET-9.0-purple) ![Next.js](https://img.shields.io/badge/Next.js-15-black) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-blue) ![Ollama](https://img.shields.io/badge/Ollama-phi3.5-orange)

## 🎯 Latar Belakang

Di lingkungan enterprise, manajer dan stakeholder sering kesulitan mendapatkan data karena harus selalu bergantung pada tim IT untuk membuat query SQL. Aplikasi ini memungkinkan siapapun mendapatkan data hanya dengan mengetik pertanyaan dalam bahasa sehari-hari.

## ✨ Fitur Utama

- **Text-to-SQL** — AI otomatis translate pertanyaan ke query SQL
- **Visualisasi Grafik** — Bar chart otomatis dari hasil query
- **Query History** — Riwayat pertanyaan sebelumnya
- **Quick Suggestions** — Contoh pertanyaan siap pakai
- **AI Safety** — Hanya SELECT query yang diizinkan, mencegah SQL injection via AI

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, Recharts |
| Backend | ASP.NET Core Web API (.NET 9) |
| Database | PostgreSQL 17 |
| AI Engine | Ollama (phi3.5) — Local LLM, 100% offline |

## 🏗️ ArsitekturUser Input (Bahasa Indonesia)
↓
Next.js Frontend (port 3000)
↓
ASP.NET Core Web API (port 5073)
↓
Ollama phi3.5 → Generate SQL Query
↓
PostgreSQL → Execute Query
↓
Response: SQL + Data + Chart
## 📁 Struktur Project

smart-analytics/
├── AnalyticsApi/          ← ASP.NET Core Backend
│   ├── Controllers/
│   │   └── QueryController.cs
│   ├── Services/
│   │   ├── OllamaService.cs
│   │   └── SqlService.cs
│   ├── Models/
│   │   ├── QueryRequest.cs
│   │   └── QueryResult.cs
│   └── Program.cs
└── frontend/              ← Next.js Frontend
└── app/
└── page.tsx

## 🚀 Cara Menjalankan

### Prerequisites
- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org)
- [PostgreSQL 17](https://www.postgresql.org/download)
- [Ollama](https://ollama.com/download)

### 1. Setup Database
```sql
psql -U postgres
CREATE DATABASE analyticsdb;
\c analyticsdb

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    category VARCHAR(50),
    price DECIMAL(10,2),
    stock INT
);

CREATE TABLE sales (
    id SERIAL PRIMARY KEY,
    product_id INT REFERENCES products(id),
    quantity INT,
    total_amount DECIMAL(10,2),
    sale_date DATE,
    branch VARCHAR(50)
);
```

### 2. Jalankan AI Model
```bash
ollama run phi3.5
```

### 3. Jalankan Backend
```bash
cd AnalyticsApi
dotnet run
# API berjalan di http://localhost:5073
```

### 4. Jalankan Frontend
```bash
cd frontend
npm install
npm run dev
# App berjalan di http://localhost:3000
```

## 💡 Contoh Penggunaan

| Pertanyaan | SQL yang Di-generate |
|------------|---------------------|
| tampilkan semua produk | `SELECT * FROM products` |
| total penjualan per cabang | `SELECT branch, SUM(total_amount) FROM sales GROUP BY branch` |
| produk dengan harga tertinggi | `SELECT * FROM products ORDER BY price DESC LIMIT 1` |

## 🔒 Keamanan

- Hanya **SELECT** query yang diizinkan dieksekusi
- Query di-validasi di backend sebelum menyentuh database
- AI model berjalan **100% lokal** — data tidak dikirim ke server eksternal

## 👨‍💻 Developer

**Dedi Murphy** — Full Stack .NET Developer  
[GitHub](https://github.com/DediMurphy) · [LinkedIn](https://linkedin.com/in/dedi-murphy)
