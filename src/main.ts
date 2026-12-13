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
    console.warn('File .env tidak ditemukan');
  }

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  // halaman frontend ada di folder public
  app.useStaticAssets(join(process.cwd(), 'public'));
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Server jalan di http://localhost:${port}`);
}
bootstrap();
