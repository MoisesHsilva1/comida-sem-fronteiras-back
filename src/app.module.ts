import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { OngModule } from './module/ong/ong.module';
import { MapsModule } from './module/shared/maps/maps.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    HttpModule,
    OngModule,
    MapsModule,
  ],
})
export class AppModule {}
