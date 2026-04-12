import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { LoginDto, RegisterDto } from "./dto/auth.dto";
import * as bcrypt from "bcrypt";
import { SupabaseService } from "src/supabase/supabase.client";
import { JwtService } from "@nestjs/jwt";
import type { Request, Response } from "express";

@Injectable()
export class AuthService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly supabaseService: SupabaseService
    ) { }

    async register(body: RegisterDto) {
        const { email, name, password, role } = body;
        const supabase = this.supabaseService.getClient();
        const { data: isAlreadyExists, error: isAlreadyExistsError } = await supabase
            .from("users")
            .select("*")
            .eq('email', email)
            .maybeSingle();
        if (isAlreadyExistsError) {
            throw new Error(isAlreadyExistsError.message);
        }

        if (isAlreadyExists) {
            throw new BadRequestException("User already Exists with this email.")
        }
        const hashedPassword = await bcrypt.hash(password, Number(process.env.BCRYPT_HASH_ROUNDS));
        const { data, error } = await supabase
            .from('users')
            .insert([
                {
                    name,
                    email,
                    password: hashedPassword,
                    role
                }
            ]);
        if (error) {
            throw new Error(error.message);
        }
        return { status: 200, message: 'user registered succesfully!', data };
    }

    async login(body: LoginDto, res: Response) {
        const { email, password } = body;
        const supabase = this.supabaseService.getClient();

        const { data, error } = await supabase
            .from("users")
            .select('*')
            .eq('email', email)
            .single();

        if (error || !data) {
            throw new NotFoundException("User not found");
        }

        const isPasswordMatch = await bcrypt.compare(password, data.password);

        if (!isPasswordMatch) {
            throw new Error("Invalid password");
        }

        const token = this.jwtService.sign(
            { userId: data.id!, email: data.email, role: data.role },
            { expiresIn: '15m' }
        );
        const refreshToken = this.jwtService.sign(
            { userId: data.id!, email: data.email, role: data.role },
            { expiresIn: "7d" }
        );

        await supabase
            .from("users")
            .update({
                refreshToken: refreshToken,
                refreshTokenExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
            })
            .eq('id', data.id);

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
        });

        return {
            status: 200,
            message: "Login successful",
            token,
            refreshToken
        };
    }

    async refreshToken(req: Request) {
        const refreshToken = req.cookies?.refreshToken;

        if (!refreshToken) throw new Error("No refresh token");

        let payload;

        try {
            payload = this.jwtService.verify(refreshToken);
        } catch {
            throw new UnauthorizedException("Invalid refresh token");
        }
        const supabase = this.supabaseService.getClient();
        const { data: user } = await supabase
            .from("users")
            .select("*")
            .eq("id", payload.userId)
            .single();

        if (!user || user.refreshToken !== refreshToken) {
            throw new UnauthorizedException("Invalid token");
        }
        const newAccessToken = this.jwtService.sign(
            { userId: user.id, email: user.email },
            { expiresIn: "15m" }
        );

        return {accessToken:newAccessToken};
    }

    async logout(req: Request, res: Response) {
        const refreshToken = req.cookies?.refreshToken;
        if(refreshToken) {
            const payload = this.jwtService.decode(refreshToken);
            await this.supabaseService.getClient()
                .from("users")
                .update({
                    refreshToken: null,
                    refreshTokenExpiresAt: null
                })
                .eq('id', payload.userId);
            res.clearCookie('refreshToken');
        }

        return {message: 'User Logged out successfully'}
    }
}