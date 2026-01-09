import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { PapersModule } from './papers/papers.module';
import { TeamModule } from './team/team.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResearchAreasModule } from './research-areas/research-areas.module';
import { NewsModule } from './news/news.module';
import { AuthModule } from './auths/auths.module';
import { BlogModule } from './blog/blog.module';
import { BlogSectionModule } from './blog-section/blog-section.module';
import { NewsSectionsModule } from './news-sections/news-sections.module';
import { AdvisorsModule } from './advisors/advisors.module';
import { TeamInsightsModule } from './team-insights/team-insights.module';
import { ProjectsModule } from './projects/projects.module';

@Module({
  imports: [
    UserModule,
    PapersModule,
    TeamModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number.parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    ResearchAreasModule,
    NewsModule,
    AuthModule,
    BlogModule,
    BlogSectionModule,
    NewsSectionsModule,
    AdvisorsModule,
    TeamInsightsModule,
    ProjectsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
