import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { Project } from 'src/projects/entities/project.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
  ) {}
  async create(createTaskDto: CreateTaskDto, createdById: number) {
    let assignedUser: User | null = null;
    const project = await this.projectRepository.findOne({
      where: {
        id: createTaskDto.projectId,
      },
    });
    if (!project) {
      throw new NotFoundException('no project');
    }
    const createdByUser = await this.userRepository.findOne({
      where: { id: createdById },
    });
    if (!createdByUser) {
      throw new NotFoundException('no user created this task');
    }
    if (createTaskDto.assignedToId) {
      assignedUser = await this.userRepository.findOne({
        where: { id: createTaskDto.assignedToId },
      });
      if (!assignedUser) {
        throw new NotFoundException('Assigned user not found');
      }
    }

    const task = this.taskRepository.create({
      assignedTo: assignedUser,
      createdBy: createdByUser,
      description: createTaskDto.description,
      dueDate: createTaskDto.dueDate ? new Date(createTaskDto.dueDate) : null,
      priority: createTaskDto.priority,
      title: createTaskDto.title,
      project: project,
    });
    return this.taskRepository.save(task);
  }
}
