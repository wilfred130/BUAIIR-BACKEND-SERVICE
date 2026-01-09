import { Module } from '@nestjs/common';
import { TeamInsightsService } from './team-insights.service';
import { TeamInsightsController } from './team-insights.controller';
import { TeamInsight } from './entities/team-insight.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([TeamInsight])],
  controllers: [TeamInsightsController],
  providers: [TeamInsightsService],
})
export class TeamInsightsModule {}
