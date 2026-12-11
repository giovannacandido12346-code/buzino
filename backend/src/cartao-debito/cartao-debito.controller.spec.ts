import { Test, TestingModule } from '@nestjs/testing';
import { CartaoDebitoController } from './cartao-debito.controller';

describe('CartaoDebitoController', () => {
  let controller: CartaoDebitoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CartaoDebitoController],
    }).compile();

    controller = module.get<CartaoDebitoController>(CartaoDebitoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
