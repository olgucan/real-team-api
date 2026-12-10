import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { TasksService } from './tasks.service';
import { Request } from 'express';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
interface AuthenticatedRequest extends Request {
  user: {
    sub: number;
    email: string;
  };
}
@Controller('tasks')
export class TasksController {
  // tasks.controller.ts
  constructor(private readonly tasksService: TasksService) {}
  @ApiBearerAuth()
  @Post()
  @UseGuards(AuthGuard)
  createTask(@Body() dto: CreateTaskDto, @Req() req: AuthenticatedRequest) {
    const userId = req.user.sub;
    return this.tasksService.create(dto, userId);
  }
  @ApiBearerAuth()
  @Get()
  @UseGuards(AuthGuard)
  getAllTasks() {
    return this.tasksService.findAll();
  }
}
