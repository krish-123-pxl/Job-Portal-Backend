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
import { CompaniesModule } from './companies/companies.module';
import { JobsModule } from './jobs/jobs.module';

@Module({
  imports: [
    AuthModule,
    CompaniesModule,
    ConfigModule.forRoot({ isGlobal: true, }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.SUPABASE_DATABASE_URL,
      entities: [User, Job, Company, Application, SavedJob],
      synchronize: true,
      ssl: { rejectUnauthorized: false }
    }),
    JobsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
