// src/applications/entities/application.entity.ts
import { Job } from 'src/jobs/entities/jobs.entitiy';
import { User } from 'src/users/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, Column,
         ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum ApplicationStatus {
  APPLIED = 'applied',
  SCREENING = 'screening', 
  INTERVIEW = 'interview',
  OFFER = 'offer',
  REJECTED = 'rejected',
}

@Entity('applications')
export class Application {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ApplicationStatus, default: ApplicationStatus.APPLIED })
  status: ApplicationStatus;

  @ManyToOne(() => User)
  candidate: User;

  @Column()
  candidateId: string;

  @ManyToOne(() => Job)
  job: Job;

  @Column()
  jobId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}