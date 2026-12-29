import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { FilterStudentDto } from './dto/filter-student.dto';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get('stats')
  stats() {
    return this.studentService.stats();
  }

  @Get()
  findAll(@Query() filter: FilterStudentDto) {
    return this.studentService.findAll(filter);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard) // mengubah data wajib pakai token
  create(@Body() dto: CreateStudentDto) {
    return this.studentService.create(dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard) // mengubah data wajib pakai token
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateStudentDto) {
    return this.studentService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard) // mengubah data wajib pakai token
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.studentService.remove(id);
  }
}