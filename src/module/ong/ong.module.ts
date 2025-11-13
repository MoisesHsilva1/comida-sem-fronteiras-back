import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Ong, OngSchema } from './model/ong.model';
import { OngService } from './service/ong.service';
import { OngController } from './ong.controller';
import { MapsService } from '../shared/maps/service/maps.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Ong.name, schema: OngSchema }]),
    HttpModule,
  ],
  providers: [OngService, MapsService],
  controllers: [OngController],
  exports: [OngService, MapsService],
})
export class OngModule {}
