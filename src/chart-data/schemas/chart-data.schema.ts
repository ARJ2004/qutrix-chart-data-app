import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ChartDataDocument = ChartData & Document;

@Schema({ timestamps: true })
export class ChartData {
  @Prop({ required: true, unique: true, maxlength: 100 })
  datasetName: string;

  @Prop({ required: true, type: [Number] })
  xAxisData: number[];

  @Prop({ required: true, type: [Number] })
  yAxisData: number[];

  @Prop({ required: true, enum: ['line', 'bar', 'scatter'] })
  chartType: string;
}

export const ChartDataSchema = SchemaFactory.createForClass(ChartData);
