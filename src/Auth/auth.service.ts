import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { LoginDto, RegisterDto } from "./dto/auth.dto";
import * as bcrypt from "bcrypt";
import { SupabaseService } from "src/supabase/supabase.client";
import { JwtService } from "@nestjs/jwt";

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
            .single();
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

    async login(body: LoginDto) {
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

        const token = this.jwtService.sign({
            userId: data.id!,
            email: data.email,
            role: data.role
        });

        return {
            status: 200,
            message: "Login successful",
            token
        };
    }
}