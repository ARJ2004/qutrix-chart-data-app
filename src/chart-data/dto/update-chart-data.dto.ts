import {
  IsString,
  IsArray,
  IsEnum,
  ArrayMinSize,
  IsNumber,
  MaxLength,
  IsOptional,
} from 'class-validator';

export class UpdateChartDataDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  datasetName?: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(2)
  @IsNumber({}, { each: true })
  xAxisData?: number[];

  @IsOptional()
  @IsArray()
  @ArrayMinSize(2)
  @IsNumber({}, { each: true })
  yAxisData?: number[];

  @IsOptional()
  @IsString()
  @IsEnum(['line', 'bar', 'scatter'])
  chartType?: string;
}
