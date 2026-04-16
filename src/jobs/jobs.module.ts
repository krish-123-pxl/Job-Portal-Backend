import { Module } from "@nestjs/common";
import { JobsService } from "./jobs.service";
import { JobsController } from "./jobs.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Job } from "./entities/jobs.entitiy";
import { CompaniesModule } from "src/companies/companies.module";

@Module({
    imports: [
        TypeOrmModule.forFeature([Job]),
        CompaniesModule,
    ],
    providers: [JobsService],
    controllers: [JobsController],
    exports:[JobsService],
})
export class JobsModule { }