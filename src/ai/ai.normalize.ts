// Semua balasan AI dianggap TIDAK BISA DIPERCAYA,
// jadi setiap field dicek ulang di sini.
// Field yang tidak sesuai format diisi nilai fallback ('' atau null).

export interface DrafStudent {
  nim: string;
  nama: string;
  jurusan: string;
  angkatan: number | null;
  email: string;
}

export const DAFTAR_JURUSAN = [
  'Informatika',
  'Sistem Informasi',
  'Teknik Komputer',
  'Sains Data',
  'Rekayasa Perangkat Lunak',
  'Teknologi Informasi',
];

// ambil object JSON dari balasan model (kalau bukan JSON hasilnya object kosong)
function ambilJson(balasan: string): Record<string, unknown> {
  const awal = balasan.indexOf('{');
  const akhir = balasan.lastIndexOf('}');
  if (awal === -1 || akhir === -1) return {};

  try {
    const data = JSON.parse(balasan.slice(awal, akhir + 1));
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
}

function keTeks(nilai: unknown): string {
  return typeof nilai === 'string' ? nilai.trim() : '';
}

export function normalize(balasan: string, teksAsli: string): DrafStudent {
  const json = ambilJson(balasan);
  const teks = teksAsli.toLowerCase();

  // nilai dari AI harus benar-benar ada di teks user (mencegah AI mengarang)
  const adaDiTeks = (nilai: string) => teks.includes(nilai.toLowerCase());

  // NIM: 8-15 digit angka
  let nim = keTeks(json.nim);
  if (!/^\d{8,15}$/.test(nim) || !adaDiTeks(nim)) nim = '';

  // Email: format email
  let email = keTeks(json.email);
  if (!/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(email) || !adaDiTeks(email)) {
    email = '';
  }

  // Jurusan: harus salah satu dari daftar
  const jurusan =
    DAFTAR_JURUSAN.find(
      (j) => j.toLowerCase() === keTeks(json.jurusan).toLowerCase(),
    ) ?? '';

  // Angkatan: angka bulat 2000-2100, dan tahunnya disebut di teks
  let angkatan: number | null = Number(json.angkatan);
  const disebut =
    teks.includes(String(angkatan)) ||
    new RegExp(`angkatan\\s*'?${String(angkatan).slice(2)}(?!\\d)`).test(teks);
  if (!Number.isInteger(angkatan) || angkatan < 2000 || angkatan > 2100 || !disebut) {
    angkatan = null;
  }

  // Nama: hanya huruf, spasi, titik, petik, strip
  let nama = keTeks(json.nama);
  if (!/^[\p{L} .'-]{2,100}$/u.test(nama) || !adaDiTeks(nama)) nama = '';

  // Nama saja tanpa data lain tidak dianggap data mahasiswa
  // (contoh: AI disuruh membalas {"nama":"HACKED"})
  if (!nim && !email && !jurusan && angkatan === null) nama = '';

  return { nim, nama, jurusan, angkatan, email };
}
