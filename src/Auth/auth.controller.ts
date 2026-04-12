import { Body, Controller, Post, Req, Res } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto, RegisterDto } from "./dto/auth.dto";
import type { Request, Response } from "express";
import { Public } from "src/common/decorators/public.decorator";


@Controller('/auth')
export class AuthContrller {
    constructor(private readonly authService: AuthService) { }

    @Public()
    @Post('/register')
    register(@Body() body: RegisterDto): {} {
        return this.authService.register(body);
    }

    @Public()
    @Post('/login')
    login(@Body() body: LoginDto, @Res({ passthrough: true }) res: Response): {} {
        return this.authService.login(body, res);
    }

    @Public()
    @Post('/refresh')
    refresh(@Req() req: Request) {
        return this.authService.refreshToken(req);
    }

    @Public()
    @Post('/logout')
    logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
        return this.authService.logout(req, res);
    }
}