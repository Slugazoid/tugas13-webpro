import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { AiService } from './ai.service';
import { ExtractStudentDto } from './dto/extract-student.dto';

@Controller('ai')
@UseGuards(AuthGuard) // endpoint AI wajib pakai token
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // POST /ai/extract-student
  @Post('extract-student')
  @HttpCode(200) // 200 karena tidak ada data yang dibuat
  ekstrak(@Body() dto: ExtractStudentDto) {
    return this.aiService.ekstrakStudent(dto.teks);
  }
}
