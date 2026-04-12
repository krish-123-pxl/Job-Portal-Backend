import { IsOptional, IsString } from "class-validator";

export class CreateCompanyDto {
    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    websiteUrl?: string;

    @IsOptional()
    @IsString()
    about?: string;
}