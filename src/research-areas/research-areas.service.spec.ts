import { Test, TestingModule } from '@nestjs/testing';
import { ResearchAreasService } from './research-areas.service';

describe('ResearchAreasService', () => {
  let service: ResearchAreasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ResearchAreasService],
    }).compile();

    service = module.get<ResearchAreasService>(ResearchAreasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
