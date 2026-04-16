import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Request, UseGuards } from "@nestjs/common";
import { JobsService } from "./jobs.service";
import { JwtAuthGuard } from "src/Auth/guards/jwt-auth.guard";
import { Roles } from "src/Auth/decorators/roles.decorator";
import { CreateJobDto } from "./dto/create-job.dto";
import { RolesGuard } from "src/Auth/guards/roles.guard";

@Controller('jobs')
export class JobsController {
    constructor(private readonly jobsService: JobsService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('employer')
    async create(@Body() dto: CreateJobDto, @Request() req: any) {
        return this.jobsService.createJob(dto, req.user?.id)
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('employer')
    async findOne(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.jobsService.findById(id);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('employer')
    async updateJob(@Param('id', new ParseUUIDPipe()) id: string, jobDto : Partial<CreateJobDto>, @Request() req: any) {
        return this.jobsService.updateJob(id, jobDto, req.user?.id);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('employer')
    async removeJob(@Param('id', new ParseUUIDPipe()) id: string, @Request() req: any) {
        return this.jobsService.deleteJob(id, req.user?.id);
    }
}