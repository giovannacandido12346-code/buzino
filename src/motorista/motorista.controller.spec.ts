import { Test, TestingModule } from '@nestjs/testing';
import { MotoristaController } from './motorista.controller';
import { MotoristaService } from './motorista.service';

describe('MotoristaController', () => {
  let controller: MotoristaController;
  const motoristaService = {
    create: jest.fn(),
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MotoristaController],
      providers: [{ provide: MotoristaService, useValue: motoristaService }],
    }).compile();

    controller = module.get<MotoristaController>(MotoristaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('lists all motorists', async () => {
    const motoristas = [{ nome: 'Ana' }];
    motoristaService.findAll.mockResolvedValue(motoristas);

    await expect(controller.listar()).resolves.toBe(motoristas);
  });
});
