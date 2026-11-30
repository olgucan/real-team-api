import {
  Body,
  Controller,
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

  @Post()
  @UseGuards(AuthGuard)
  createTask(@Body() dto: CreateTaskDto, @Req() req: AuthenticatedRequest) {
    const userId = req.user.sub;
    return this.tasksService.create(dto, userId);
  }
}
