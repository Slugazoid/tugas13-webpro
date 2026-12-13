import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

// Guard sederhana: request harus membawa header
// Authorization: Bearer <APP_TOKEN>
// APP_TOKEN disimpan di file .env backend
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const header = request.headers['authorization'];
    const token = process.env.APP_TOKEN;

    // kalau APP_TOKEN belum diisi, semua request ditolak
    if (!token || header !== `Bearer ${token}`) {
      throw new UnauthorizedException('Token akses salah atau belum diisi');
    }
    return true;
  }
}
