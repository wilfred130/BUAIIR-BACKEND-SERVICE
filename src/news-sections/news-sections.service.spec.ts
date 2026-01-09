import { Test, TestingModule } from '@nestjs/testing';
import { NewsSectionsService } from './news-sections.service';

describe('NewsSectionsService', () => {
  let service: NewsSectionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NewsSectionsService],
    }).compile();

    service = module.get<NewsSectionsService>(NewsSectionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
