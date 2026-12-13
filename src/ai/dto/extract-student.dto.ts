import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';

// Validasi input sebelum teks dikirim ke model AI
export class ExtractStudentDto {
  // buang spasi di awal/akhir, supaya teks isi spasi saja ikut ditolak
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'teks harus berupa teks' })
  @IsNotEmpty({ message: 'teks wajib diisi' })
  @MaxLength(500, { message: 'teks maksimal 500 karakter' })
  teks: string;
}
