import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

export type OngDocument = HydratedDocument<Ong>;

@Schema({ timestamps: true })
export class Ong {
  save(): Ong | PromiseLike<Ong> {
      throw new Error('Method not implemented.');
  }
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: true })
  cnpj: string;

  @Prop({ required: true })
  address: string;

  @Prop({ required: false, type: Object })
  coordinates?: {
    lat: number;
    lon: number;
  };

  @Prop({ required: false })
  description?: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const OngSchema = SchemaFactory.createForClass(Ong);
