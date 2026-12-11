import { Test, TestingModule } from '@nestjs/testing';
import { MotoristaService } from './motorista.service';
import { getModelToken } from '@nestjs/mongoose';
import { Motorista } from './schemas/motorista.schema';

describe('MotoristaService', () => {
  let service: MotoristaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MotoristaService,
        { provide: getModelToken(Motorista.name), useValue: {} },
      ],
    }).compile();

    service = module.get<MotoristaService>(MotoristaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
