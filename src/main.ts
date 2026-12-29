import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  // baca file .env
  try {
    process.loadEnvFile();
  } catch {
    // di hosting memang tidak ada file .env, variabel diisi lewat dashboard
    console.warn('File .env tidak ditemukan, pakai environment variable sistem');
  }

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  // CORS: hanya alamat frontend di FRONTEND_URL yang boleh memanggil API ini
  // (boleh lebih dari satu, pisahkan dengan koma)
  const daftarFrontend = (process.env.FRONTEND_URL || '')
    .split(',')
    .map((url) => url.trim().replace(/\/$/, ''))
    .filter(Boolean);
  app.enableCors({
    origin: daftarFrontend,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  // halaman frontend ada di folder public
  app.useStaticAssets(join(process.cwd(), 'public'));
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Server jalan di http://localhost:${port}`);
}
bootstrap();
