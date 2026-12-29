# Student API (NestJS + Prisma + PostgreSQL)

Project ini menjawab study case:
1. Endpoint API untuk **view data Student**
2. Penjelasan keterhubungan **module, controller, service (injectable)**
3. Koneksi ke **database** (Lokal: Docker Postgres / Supabase)
4. Hit lewat **Postman**, screenshot, dan penjelasan alurnya

---

## Tugas 13: Fitur AI (teks bebas menjadi draf data mahasiswa)

### Alur

```
Browser (public/index.html)
   | POST /ai/extract-student  { teks } + token
   v
---------------- trust boundary ----------------
Backend NestJS: AuthGuard -> validasi DTO
   | teks + GROQ_API_KEY (dari .env)
   v
---------------- trust boundary ----------------
Groq API
   | balasan model
   v
Backend: normalize()  -> draf
   v
Browser: form terisi -> user cek -> klik "Konfirmasi & Simpan" -> POST /students
```

### Cara menjalankan

1. `npm install`
2. Salin `.env.example` menjadi `.env`, isi `DATABASE_URL`, `DIRECT_URL`, `GROQ_API_KEY`, `APP_TOKEN`
3. `npx prisma generate`
4. `npx prisma migrate deploy`
5. `npm run start:dev`
6. Buka `http://localhost:3000`, isi token sesuai `APP_TOKEN`

### Endpoint

`POST /ai/extract-student`, header `Authorization: Bearer <APP_TOKEN>`

```json
{ "teks": "Rina Putri, NIM 103022400010, informatika angkatan 2024, rina@mail.com" }
```

---

## Tugas 14: Deployment

| Bagian | Layanan | Pengaturan |
|---|---|---|
| Database | Neon (PostgreSQL) | `DATABASE_URL` (pooled), `DIRECT_URL` (direct) |
| Backend | Render | Build: `npm ci --include=dev && npx prisma generate && npm run build`, Start: `npm run start:render` |
| Frontend | Vercel | Root Directory: `public`, env `API_URL` = alamat backend |

Env backend: `DATABASE_URL`, `DIRECT_URL`, `GROQ_API_KEY`, `GROQ_MODEL`, `APP_TOKEN`, `FRONTEND_URL`.

Endpoint `POST`, `PATCH`, `DELETE /students` wajib header `Authorization: Bearer <APP_TOKEN>`.
