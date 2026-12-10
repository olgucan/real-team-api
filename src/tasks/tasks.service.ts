import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Task } from './entities/task.entity';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { Project } from 'src/projects/entities/project.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { TeamMember } from 'src/team-members/entities/team-member.entity';
@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
    @InjectRepository(TeamMember)
    private readonly teamMemberRepository: Repository<TeamMember>,
  ) {}
  async create(createTaskDto: CreateTaskDto, createdById: number) {
    let assignedUser: User | null = null;
    const project = await this.projectRepository.findOne({
      where: {
        id: createTaskDto.projectId,
      },
      relations: { team: true },
    });
    if (!project) {
      throw new NotFoundException('no project');
    }
    const isProjectBelongtoMember = await this.teamMemberRepository.findOne({
      where: {
        team: {
          id: project.team.id,
        },
        user: { id: createdById },
      },
    });
    if (!isProjectBelongtoMember) {
      throw new ForbiddenException('You are not a member of this team');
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
      const isAssigneeIntheTeam = await this.teamMemberRepository.findOne({
        where: {
          team: {
            id: project.team.id,
          },
          user: {
            id: assignedUser?.id,
          },
        },
      });
      if (!isAssigneeIntheTeam) {
        throw new ForbiddenException(
          'This user cannot have access in this project',
        );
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
  async findAll() {
    return this.taskRepository.find();
  }
}
