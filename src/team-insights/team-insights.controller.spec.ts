import { Test, TestingModule } from '@nestjs/testing';
import { TeamInsightsController } from './team-insights.controller';
import { TeamInsightsService } from './team-insights.service';

describe('TeamInsightsController', () => {
  let controller: TeamInsightsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TeamInsightsController],
      providers: [TeamInsightsService],
    }).compile();

    controller = module.get<TeamInsightsController>(TeamInsightsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
