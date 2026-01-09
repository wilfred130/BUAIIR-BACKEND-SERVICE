import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auths.controller';
import { AuthService } from './auths.service';

describe('AuthsController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [AuthService],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
