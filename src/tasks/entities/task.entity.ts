import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Project } from 'src/projects/entities/project.entity';
import { STATUS, PRIORITY } from '../enums';
import { User } from 'src/users/entities/user.entity';
@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ type: 'enum', enum: STATUS, default: STATUS.TODO })
  status: STATUS;
  @Column({ type: 'enum', enum: PRIORITY, default: PRIORITY.LOW })
  priority: PRIORITY;

  @CreateDateColumn()
  dueDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Project, (project) => project.tasks)
  project: Project;

  @OneToOne(() => User, (user) => user.taskCreatedBy, { onDelete: 'CASCADE' })
  @JoinColumn()
  createdBy: User;

  @OneToOne(() => User, (user) => user.taskAssignedTo, { onDelete: 'CASCADE' })
  @JoinColumn()
  assignedTo: User;
}
