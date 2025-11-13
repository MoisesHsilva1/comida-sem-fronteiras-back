import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class MapsService {
  constructor(private readonly httpService: HttpService) {}

  async getCoordinates(address: string): Promise<{ lat: number; lon: number }> {
    const apiKey = process.env.API_GEOAPIFY_KEY;

    const response = await firstValueFrom(
      this.httpService.get(
        `${process.env.API_GEOAPIFY_URL}/geocode/search?text=${encodeURIComponent(
          address,
        )}&apiKey=${apiKey}`,
      ),
    );
    const [lon, lat] = response.data.features?.[0].geometry.coordinates;

    return { lat, lon };
  }
}
