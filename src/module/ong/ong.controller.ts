import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { OngService } from './service/ong.service';
import { CreateOngDto } from './dto/create-ong.dto';
import { Ong } from './model/ong.model';

@ApiTags('ong')
@Controller('ongs')
export class OngController {
  constructor(private readonly ongService: OngService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new ONG' })
  @ApiResponse({
    status: 201,
    description: 'The ONG has been successfully created.',
  })
  async createOng(@Body() createOngDto: CreateOngDto): Promise<Ong> {
    return this.ongService.execute(createOngDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all ONGs' })
  @ApiResponse({
    status: 200,
    description: 'List of all ONGs.',
  })
  async getAllOngs(
    @Query() query?: { limit?: number; offset?: number; name?: string },
  ): Promise<{
    success: boolean;
    limit?: number;
    offset?: number;
    total: number;
    name?: string;
    rows: Ong[];
  }> {
    const data = await this.ongService.findAll(query || {});

    return {
      success: true,
      limit: query?.limit,
      offset: query?.offset,
      total: data.length,
      name: query?.name,
      rows: data,
    };
  }

  @Get('nearest')
  @ApiOperation({ summary: 'Get nearest ONGs to a location' })
  @ApiResponse({
    status: 200,
    description: 'List of nearest ONGs to the specified location.',
  })
  async getNearestOngs(
    @Query() query: { lat: number; lon: number; },
  ): Promise<Ong[]> {
    const { lat, lon } = query;
    return this.ongService.findNearest(lat, lon);
  }
}
