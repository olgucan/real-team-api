import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Team } from 'src/teams/entities/team.entity';
import { Task } from 'src/tasks/entities/task.entity';
@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Team, (team) => team.projects)
  team: Team;

  @OneToMany(() => Task, (task) => task.project)
  tasks: Task[];
}
