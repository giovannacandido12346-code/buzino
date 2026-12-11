import { Test, TestingModule } from '@nestjs/testing';
import { PassageiroController } from './passageiro.controller';

describe('PassageiroController', () => {
  let controller: PassageiroController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PassageiroController],
    }).compile();

    controller = module.get<PassageiroController>(PassageiroController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
