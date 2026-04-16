import { ConflictException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Job, JobType } from "./entities/jobs.entitiy";
import { Repository } from "typeorm";
import { CreateJobDto } from "./dto/create-job.dto";
import { CompaniesService } from "src/companies/companies.service";

@Injectable()
export class JobsService {
    constructor(
        @InjectRepository(Job)
        private jobRepo: Repository<Job>,
        private readonly companiesService: CompaniesService,
    ) { }

    async createJob(job: CreateJobDto, userId: string) {
        const isJobExisting = await this.jobRepo.findOne({
            where: { title: job.title, company: { id: job.companyId } },
        });
        if (isJobExisting) {
            throw new ConflictException('A job with this title already exists for this company');
        }

        const company = await this.companiesService.findById(job.companyId);
        if (company.owner.id !== userId) throw new ForbiddenException('You do not own this company');

        const createdJob = this.jobRepo.create({
            title: job.title,
            description: job.description,
            location: job.location,
            jobType: job.jobType as JobType | JobType.ONSITE,
            salaryMin: job.salaryMin,
            salaryMax: job.salaryMax,
            skills: job.skills,
            company,
        });

        return await this.jobRepo.save(createdJob);
    }

    async findById(id: string) {
        const job = await this.jobRepo.findOne({
            where: { id },
            relations: ['company']
        });
        if (!job) throw new NotFoundException('Job not found');
        return job;
    }

    async updateJob(id: string, jobDto: Partial<CreateJobDto>, userId: string): Promise<Job> {
        const job = await this.findById(id);
        if (!job) throw new NotFoundException('Job not found');
        if (job.company.id !== userId) throw new ForbiddenException('Not your job posting');
        Object.assign(job, jobDto);
        return this.jobRepo.save(job);
    }

    async deleteJob(id: string, userId: string) {
        const jobToDelete = await this.findById(id);
        if (jobToDelete.company.id !== userId) throw new ForbiddenException('Not your job posting');
        await this.jobRepo.remove(jobToDelete);
        return { message: 'Job deleted successfully' };
    }

    async findByCompany(companyId: string): Promise<Job[]> {
        return this.jobRepo.find({
            where: { company: { id: companyId } },
            order: { createdAt: 'DESC' },
        });
    }
}