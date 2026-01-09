import { Test, TestingModule } from '@nestjs/testing';
import { NewsSectionsController } from './news-sections.controller';
import { NewsSectionsService } from './news-sections.service';

describe('NewsSectionsController', () => {
  let controller: NewsSectionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NewsSectionsController],
      providers: [NewsSectionsService],
    }).compile();

    controller = module.get<NewsSectionsController>(NewsSectionsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
