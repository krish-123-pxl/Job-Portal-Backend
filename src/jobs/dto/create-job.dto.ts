import { IsArray, IsEnum, IsInt, IsOptional, IsString, Min } from "class-validator";

export class CreateJobDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsOptional()
    @IsString()
    location?: string;

    @IsEnum(['remote', 'hybrid', 'onsite'])
    jobType: string;

    @IsOptional()
    @IsInt()
    @Min(0)
    salaryMin?: number;

    @IsOptional()
    @IsInt()
    @Min(0)
    salaryMax?: number;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    skills?: string[];

    @IsString()
    companyId: string;
}