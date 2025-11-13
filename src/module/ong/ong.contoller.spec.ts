import { Test, TestingModule } from '@nestjs/testing';
import { OngController } from './ong.controller';
import { OngService } from './service/ong.service';
import { CreateOngDto } from './dto/create-ong.dto';
import { Ong } from './model/ong.model';

describe('OngController', () => {
  let controller: OngController;
  let service: OngService;

  const mockOng: Partial<Ong> = {
    name: 'ONG Teste',
    email: 'ong@teste.com',
    phone: '123456789',
    cnpj: '12345678000199',
    address: 'Rua Teste, 123',
    description: 'Descrição da ONG',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockOngService = {
    execute: jest.fn().mockResolvedValue(mockOng),
    findAll: jest.fn().mockResolvedValue([mockOng]),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OngController],
      providers: [
        {
          provide: OngService,
          useValue: mockOngService,
        },
      ],
    }).compile();

    controller = module.get<OngController>(OngController);
    service = module.get<OngService>(OngService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createOng', () => {
    it('should create a new ONG and return it', async () => {
      const dto: CreateOngDto = {
        name: 'ONG Teste',
        email: 'ong@teste.com',
        phone: '123456789',
        cnpj: '12345678000199',
        address: 'Rua Teste, 123',
        description: 'Descrição da ONG',
        createdAt: mockOng.createdAt as Date,
        updatedAt: mockOng.updatedAt as Date,
      };

      const result = await controller.createOng(dto);
      expect(service.execute).toHaveBeenCalledWith(dto);
      expect(result).toEqual(mockOng);
    });
  });

  describe('getAllOngs', () => {
    it('should return all ONGs with query params', async () => {
      const query = { limit: 10, offset: 0, name: 'ONG Teste' };
      const result = await controller.getAllOngs(query);
      expect(service.findAll).toHaveBeenCalledWith(query);
      expect(result).toEqual({
        success: true,
        limit: query.limit,
        offset: query.offset,
        total: 1,
        name: query.name,
        rows: [mockOng],
      });
    });

    it('should return all ONGs with empty query', async () => {
      const result = await controller.getAllOngs();
      expect(service.findAll).toHaveBeenCalledWith({});
      expect(result).toEqual({
        success: true,
        limit: undefined,
        offset: undefined,
        total: 1,
        name: undefined,
        rows: [mockOng],
      });
    });
  });
});
