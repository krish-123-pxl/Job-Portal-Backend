import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './Auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Job } from './jobs/entities/jobs.entitiy';
import { Company } from './companies/entities/company.entity';
import { Application } from './applications/entities/application.entity';
import { SavedJob } from './saved-jobs/entities/saved-jobs.entity';

@Module({
  imports: [
    AuthModule,
    ConfigModule.forRoot({ isGlobal: true, }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.SUPABASE_DATABASE_URL,
      entities: [User, Job, Company, Application, SavedJob],
      synchronize: true,
      ssl: { rejectUnauthorized: false }
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
