import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Company } from "src/companies/entities/company.entity";

export enum JobType {
    REMOTE = 'remote',
    ONSITE = 'onsite',
    HYBRID = 'hybrid',
}

export enum JobStatus {
    ACTIVE = 'active',
    CLOSED = 'closed',
}

@Entity('jobs')
export class Job {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: "text" })
    title: string;

    @Column({ type: 'text' })
    description: string;

    @Column({ nullable: true })
    location: string;

    @Column({ type: 'enum', enum: JobType, default: JobType.ONSITE })
    jobType: JobType;

    @Column({ type: 'enum', enum: JobStatus, default: JobStatus.ACTIVE })
    jobStatus: JobStatus;

    @Column({ nullable: true })
    salaryMin: number;

    @Column({ nullable: true })
    salaryMax: number;

    @Column('text', { array: true, default: [] })
    skills: string[];

    @ManyToOne(() => Company, { eager: true })
    comapany: string;

    @Column()
    companyId: string;

    @CreateDateColumn()
    createdAt: Date;

}