import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { OngService } from './ong.service';
import { MapsService } from '../../shared/maps/service/maps.service';
import { Ong } from '../model/ong.model';
import { Model } from 'mongoose';
import { CreateOngDto } from '../dto/create-ong.dto';

describe('OngService', () => {
  let service: OngService;
  let ongModel: Model<Ong>;
  let mapsService: MapsService;

  const mockOngModel = {
    findOne: jest.fn(),
    find: jest.fn(),
    skip: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    exec: jest.fn(),
    save: jest.fn(),
  };

  const mockMapsService = {
    getCoordinates: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OngService,
        { provide: getModelToken(Ong.name), useValue: mockOngModel },
        { provide: MapsService, useValue: mockMapsService },
      ],
    }).compile();

    service = module.get<OngService>(OngService);
    ongModel = module.get<Model<Ong>>(getModelToken(Ong.name));
    mapsService = module.get<MapsService>(MapsService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('execute', () => {
    const now = new Date();
    const input: CreateOngDto = {
      name: 'ONG Test',
      email: 'test@ong.com',
      phone: '123456789',
      cnpj: '12345678000199',
      address: 'Rua Teste, 123',
      description: 'Descrição',
      createdAt: now,
      updatedAt: now,
    };

    it('should create and return a new ONG with coordinates', async () => {
      mockOngModel.findOne.mockResolvedValue(null);
      mockOngModel.save.mockResolvedValue({
        ...input,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      mockMapsService.getCoordinates.mockResolvedValue({
        lat: -23.5,
        lng: -46.6,
      });
      jest.spyOn(service, 'create').mockResolvedValue({
        ...input,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as Ong);
      jest.spyOn(service, 'findByCnpj').mockResolvedValue(null);

      const result = await service.execute(input);
      expect(result.name).toBe(input.name);
      expect(result.coordinates).toEqual({ lat: -23.5, lng: -46.6 });
    });

    it('should throw error if coordinates are not found', async () => {
      jest.spyOn(service, 'findByCnpj').mockResolvedValue(null);
      jest.spyOn(service, 'create').mockResolvedValue({
        ...input,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as Ong);
      mockMapsService.getCoordinates.mockResolvedValue(null);

      await expect(service.execute(input)).rejects.toThrow(
        'Could not get coordinates for the provided address.',
      );
    });

    it('should throw error if ONG with CNPJ already exists', async () => {
      jest.spyOn(service, 'findByCnpj').mockResolvedValue({ ...input } as Ong);
      jest.spyOn(service, 'create').mockResolvedValue({ ...input } as Ong);
      mockMapsService.getCoordinates.mockResolvedValue({
        lat: -23.5,
        lng: -46.6,
      });

      await expect(service.execute(input)).rejects.toThrow(
        'ONG with this CNPJ already exists.',
      );
    });
  });

  describe('create', () => {
    it('should create and save a new ONG', async () => {
      const now = new Date();
      const input: CreateOngDto = {
        name: 'ONG Test',
        email: 'test@ong.com',
        phone: '123456789',
        cnpj: '12345678000199',
        address: 'Rua Teste, 123',
        description: 'Descrição',
        createdAt: now,
        updatedAt: now,
      };
      const saveMock = jest.fn().mockResolvedValue({ ...input });
      (service as any).ongModel = function () {
        return { save: saveMock };
      };
      const result = await service.create(input);
      expect(saveMock).toHaveBeenCalled();
      expect(result).toEqual({ ...input });
    });
  });

  describe('findAll', () => {
    it('should return a list of ONGs', async () => {
      const ongs = [{ name: 'ONG1' }, { name: 'ONG2' }];
      mockOngModel.find.mockReturnValue(mockOngModel);
      mockOngModel.skip.mockReturnValue(mockOngModel);
      mockOngModel.limit.mockReturnValue(mockOngModel);
      mockOngModel.exec.mockResolvedValue(ongs);
      const result = await service.findAll({});
      expect(result).toEqual(ongs);
    });

    it('should filter ONGs by name', async () => {
      const ongs = [{ name: 'ONG1' }];
      mockOngModel.find.mockReturnValue(mockOngModel);
      mockOngModel.skip.mockReturnValue(mockOngModel);
      mockOngModel.limit.mockReturnValue(mockOngModel);
      mockOngModel.exec.mockResolvedValue(ongs);
      const result = await service.findAll({ name: 'ONG1' });
      expect(result).toEqual(ongs);
    });
  });

  describe('findByCnpj', () => {
    it('should return ONG by CNPJ', async () => {
      const ong = { name: 'ONG1', cnpj: '123' };
      mockOngModel.findOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue(ong),
      });
      const result = await service.findByCnpj('123');
      expect(result).toEqual(ong);
    });
  });
});
