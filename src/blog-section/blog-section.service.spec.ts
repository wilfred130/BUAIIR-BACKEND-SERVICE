import { Test, TestingModule } from '@nestjs/testing';
import { BlogSectionService } from './blog-section.service';

describe('BlogSectionService', () => {
  let service: BlogSectionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BlogSectionService],
    }).compile();

    service = module.get<BlogSectionService>(BlogSectionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
