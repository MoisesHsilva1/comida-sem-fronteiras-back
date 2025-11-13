import { Module } from '@nestjs/common';
import { MapsService } from './service/maps.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  providers: [MapsService],
})
export class MapsModule {}
