import { Module } from '@nestjs/common';
import { ResearchAreasService } from './research-areas.service';
import { ResearchAreasController } from './research-areas.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResearchArea } from './entities/research-area.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ResearchArea])],
  controllers: [ResearchAreasController],
  providers: [ResearchAreasService],
})
export class ResearchAreasModule {}
