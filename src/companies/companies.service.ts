import { ConflictException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Company } from "./entities/company.entity";
import { Repository } from "typeorm";
import { CreateCompanyDto } from "./dto/create-company.dto";
import { User } from "src/users/entities/user.entity";

@Injectable()
export class CompaniesService {
    constructor(
        @InjectRepository(Company)
        private readonly companyRepo: Repository<Company>
    ) { }

    async create(company: CreateCompanyDto, owner: User) {
        const isCompanyExists = await this.companyRepo.findOne({
            where: { name: company.name, ownerId: owner.id }
        });

        if (isCompanyExists) throw new ConflictException("You already have a company with this name")

        const createdCompany = await this.companyRepo.create({ ...company, owner });
        console.log("company created ", createdCompany)
        return this.companyRepo.save(createdCompany);
    }

    async findById(companyId: string) {
        const company = await this.companyRepo.findOne({ where: { id: companyId } });
        if (!company) throw new NotFoundException("Company not found");
        return company;
    }

    async updateCompany(id: string, company: Partial<CreateCompanyDto>, ownerId: string) {
        const existingCompany = await this.companyRepo.findOne({ where: { id } });
        if (!existingCompany) throw new NotFoundException("Company Not Found");
        if (existingCompany.ownerId !== ownerId) throw new ForbiddenException("this company not associated to your id");

        Object.assign(existingCompany, company);
        return this.companyRepo.save(existingCompany);
    }

    async findByOwner(ownerId: string): Promise<Company[]> {
        const company = this.companyRepo.find({ where: { owner: { id: ownerId } } });
        if (!company) throw new NotFoundException("Company not found");
        return company;
    }
}