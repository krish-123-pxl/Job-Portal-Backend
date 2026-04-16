import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Req, Request, UseGuards } from "@nestjs/common";
import { CompaniesService } from "./companies.service";
import { CreateCompanyDto } from "./dto/create-company.dto";
import { Roles } from "src/Auth/decorators/roles.decorator";
import { JwtAuthGuard } from "src/Auth/guards/jwt-auth.guard";
import { RolesGuard } from "src/Auth/guards/roles.guard";
import { getCurrentUser } from "src/common/decorators/get-current-user.decorator";


@Controller('/companies')
export class CompaniesController {
    constructor(private readonly companiesService: CompaniesService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles("employer")
    create(@Body() company: CreateCompanyDto, @getCurrentUser() user: any) {
        console.log("companies controller reached")
        return this.companiesService.create(company, user);
    }

    @Get("my-company")
    @UseGuards(JwtAuthGuard, RolesGuard)
    getMyCompany(@Request() req: any) {
        return this.companiesService.findByOwner(req.user.id);
    }

    @Get(':id')
    getCompany(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.companiesService.findById(id);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    update(@Param("id", new ParseUUIDPipe()) id: string, @Body() company: Partial<CreateCompanyDto>,@Request() req: any) {
        return this.companiesService.updateCompany(id, company, req.user.id);
    }
}