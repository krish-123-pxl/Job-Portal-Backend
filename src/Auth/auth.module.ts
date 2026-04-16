import { Module } from "@nestjs/common";
import { AuthContrller } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtModule } from "@nestjs/jwt";
import { SupabaseService } from "src/supabase/supabase.client";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "src/users/entities/user.entity";
import { JwtStrategy } from "./strategies/jwt.strategy";
import { PassportModule } from "@nestjs/passport";


@Module({
    controllers: [AuthContrller],
    providers: [AuthService, SupabaseService, JwtStrategy],
    imports: [
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                secret: configService.get<string>("JWT_SECRET_KEY"),
                signOptions: { expiresIn: '1d' }
            })
        }),
        TypeOrmModule.forFeature([User]),
    ]
})
export class AuthModule { }