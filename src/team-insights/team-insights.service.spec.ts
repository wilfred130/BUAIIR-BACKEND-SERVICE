import { Test, TestingModule } from '@nestjs/testing';
import { TeamInsightsService } from './team-insights.service';

describe('TeamInsightsService', () => {
  let service: TeamInsightsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TeamInsightsService],
    }).compile();

    service = module.get<TeamInsightsService>(TeamInsightsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
