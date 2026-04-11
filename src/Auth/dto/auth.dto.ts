import { IsEmail, IsEnum, IsString, MinLength } from "class-validator";

export class RegisterDto {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @MinLength(6)
    password: string;

    @IsEnum(['candidate', 'employer'])
    role: string;
}

export class LoginDto {
    @IsEmail()
    email: string;

    @MinLength(6)
    password: string;
}