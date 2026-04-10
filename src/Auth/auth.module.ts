import { Module } from "@nestjs/common";
import { AuthContrller } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtModule } from "@nestjs/jwt";
import { SupabaseService } from "src/supabase/supabase.client";
import { ConfigModule, ConfigService } from "@nestjs/config";


@Module({
    controllers: [AuthContrller],
    providers: [AuthService, SupabaseService],
    imports: [
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                secret: configService.get<string>("JWT_SECRET_KEY"),
                signOptions: { expiresIn: '1d' }
            })
        })
    ]
})
export class AuthModule { }