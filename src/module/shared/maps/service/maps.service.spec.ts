import { Test, TestingModule } from '@nestjs/testing';
import { MapsService } from './maps.service';
import { HttpService } from '@nestjs/axios';
import { of } from 'rxjs';

describe('MapsService', () => {
  let service: MapsService;
  let httpService: HttpService;

  beforeEach(async () => {
    const httpServiceMock = {
      get: jest.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MapsService,
        { provide: HttpService, useValue: httpServiceMock },
      ],
    }).compile();

    service = module.get<MapsService>(MapsService);
    httpService = module.get<HttpService>(HttpService);
  });

  it('should return coordinates for a valid address', async () => {
    process.env.API_GEOAPIFY_KEY = 'test-key';
    process.env.API_GEOAPIFY_URL = 'https://api.geoapify.com/v1';
    const mockResponse = {
      data: {
        features: [
          {
            geometry: {
              coordinates: [-46.633309, -23.55052],
            },
          },
        ],
      },
    };
    httpService.get = jest.fn().mockReturnValue(of(mockResponse));

    const result = await service.getCoordinates('São Paulo, Brazil');
    expect(result).toEqual({ lat: -23.55052, lon: -46.633309 });
    const expectedUrl =
      'https://api.geoapify.com/v1/geocode/search?text=' +
      encodeURIComponent('São Paulo, Brazil') +
      '&apiKey=test-key';
    expect(httpService.get).toHaveBeenCalledWith(expectedUrl);
  });

  it('should throw if no features are returned', async () => {
    process.env.API_GEOAPIFY_KEY = 'test-key';
    process.env.API_GEOAPIFY_URL = 'https://api.geoapify.com/v1';
    const mockResponse = { data: { features: [] } };
    httpService.get = jest.fn().mockReturnValue(of(mockResponse));

    await expect(service.getCoordinates('Unknown')).rejects.toThrow();
  });
});
