import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ChartDataService } from './chart-data.service';
import { CreateChartDataDto } from './dto/create-chart-data.dto';
import { UpdateChartDataDto } from './dto/update-chart-data.dto';

@Controller('api/chart-data')
export class ChartDataController {
  constructor(private readonly chartDataService: ChartDataService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createChartDataDto: CreateChartDataDto) {
    return this.chartDataService.create(createChartDataDto);
  }

  @Get()
  findAll(@Query('page') page?: string) {
    const pageNum = Math.max(1, parseInt(page || '1', 10) || 1);
    return this.chartDataService.findAll(pageNum, 5);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.chartDataService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateChartDataDto: UpdateChartDataDto,
  ) {
    return this.chartDataService.update(id, updateChartDataDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.chartDataService.remove(id);
  }
}
