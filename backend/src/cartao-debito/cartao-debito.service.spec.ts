import { Test, TestingModule } from '@nestjs/testing';
import { CartaoDebitoService } from './cartao-debito.service';

describe('CartaoDebitoService', () => {
  let service: CartaoDebitoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CartaoDebitoService],
    }).compile();

    service = module.get<CartaoDebitoService>(CartaoDebitoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
