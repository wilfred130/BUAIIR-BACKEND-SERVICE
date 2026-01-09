import { Test, TestingModule } from '@nestjs/testing';
import { BlogSectionController } from './blog-section.controller';
import { BlogSectionService } from './blog-section.service';

describe('BlogSectionController', () => {
  let controller: BlogSectionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BlogSectionController],
      providers: [BlogSectionService],
    }).compile();

    controller = module.get<BlogSectionController>(BlogSectionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
