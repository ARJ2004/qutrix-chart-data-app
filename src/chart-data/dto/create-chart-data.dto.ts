import {
  IsString,
  IsArray,
  IsEnum,
  IsNotEmpty,
  ArrayMinSize,
  IsNumber,
  MaxLength,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'arrayLengthMatch', async: false })
class ArrayLengthMatchConstraint implements ValidatorConstraintInterface {
  validate(yAxisData: any, args: ValidationArguments) {
    const object = args.object as any;
    return (
      Array.isArray(yAxisData) &&
      Array.isArray(object.xAxisData) &&
      yAxisData.length === object.xAxisData.length
    );
  }

  defaultMessage() {
    return 'xAxisData and yAxisData must have equal length';
  }
}

export class CreateChartDataDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  datasetName: string;

  @IsArray()
  @ArrayMinSize(2)
  @IsNumber({}, { each: true })
  xAxisData: number[];

  @IsArray()
  @ArrayMinSize(2)
  @IsNumber({}, { each: true })
  @Validate(ArrayLengthMatchConstraint)
  yAxisData: number[];

  @IsString()
  @IsEnum(['line', 'bar', 'scatter'])
  chartType: string;
}
