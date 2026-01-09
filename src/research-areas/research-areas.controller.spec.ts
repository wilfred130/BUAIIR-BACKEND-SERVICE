import { Test, TestingModule } from '@nestjs/testing';
import { ResearchAreasController } from './research-areas.controller';
import { ResearchAreasService } from './research-areas.service';

describe('ResearchAreasController', () => {
  let controller: ResearchAreasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ResearchAreasController],
      providers: [ResearchAreasService],
    }).compile();

    controller = module.get<ResearchAreasController>(ResearchAreasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
