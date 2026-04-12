import { Job } from 'src/jobs/entities/jobs.entitiy';
import { User } from 'src/users/entities/user.entity';
import {
    Entity, PrimaryGeneratedColumn, ManyToOne,
    Column, CreateDateColumn, Unique
} from 'typeorm';

@Entity('saved_jobs')
@Unique(['candidateId', 'jobId']) 
export class SavedJob {
    @PrimaryGeneratedColumn('uuid')
    id: string;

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
}