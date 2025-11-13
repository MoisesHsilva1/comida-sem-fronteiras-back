import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Ong } from '../model/ong.model';
import { Model } from 'mongoose';
import { CreateOngDto } from '../dto/create-ong.dto';
import { MapsService } from '../../shared/maps/service/maps.service';
import { getDistance } from 'src/utils/getDistance';

@Injectable()
export class OngService {
  constructor(
    @InjectModel(Ong.name) private readonly ongModel: Model<Ong>,
    private readonly mapsService: MapsService,
  ) {}

  async execute(input: CreateOngDto): Promise<Ong> {
    const ong = await this.findByCnpj(input.cnpj);

    if (ong) {
      throw new Error('ONG with this CNPJ already exists.');
    }

    const coordinates = await this.mapsService.getCoordinates(input.address);

    if (!coordinates) {
      throw new Error('Could not get coordinates for the provided address.');
    }

    const createdOng = await this.create({ ...input, coordinates });

    return {
      name: createdOng.name,
      email: createdOng.email,
      phone: createdOng.phone,
      cnpj: createdOng.cnpj,
      address: createdOng.address,
      description: createdOng.description,
      coordinates: coordinates,
      createdAt: createdOng.createdAt,
      updatedAt: createdOng.updatedAt,
    } as Ong;
  }

  async create(input: CreateOngDto): Promise<Ong> {
    const data: Ong = new this.ongModel({
      name: input.name,
      email: input.email,
      phone: input.phone,
      cnpj: input.cnpj,
      address: input.address,
      coordinates: input.coordinates,
      description: input.description,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return data.save();
  }

  async findAll(params: {
    limit?: number;
    offset?: number;
    name?: string;
  }): Promise<Ong[]> {
    const { limit = 12, offset = 0, name } = params;
    const query: any = {};

    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    return this.ongModel.find(query).skip(offset).limit(limit).exec();
  }

  async findByCnpj(cnpj: string): Promise<Ong | null> {
    return this.ongModel.findOne({ cnpj }).exec();
  }

  async findNearest(userLat: number, userLon: number): Promise<any[]> {
    const ongs = await this.ongModel.find().exec();

    const data = ongs.map((ong: any) => {
      const distance = getDistance(
        userLat,
        userLon,
        ong.coordinates.lat,
        ong.coordinates.lon,
      );

      return {
        ...ong.toObject(),
        distance,
      };
    });

    data.sort((a, b) => a.distance - b.distance);

    return data;
  }
}
