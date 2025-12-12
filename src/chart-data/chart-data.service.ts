import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ChartData, ChartDataDocument } from './schemas/chart-data.schema';
import { CreateChartDataDto } from './dto/create-chart-data.dto';
import { UpdateChartDataDto } from './dto/update-chart-data.dto';

@Injectable()
export class ChartDataService {
  constructor(
    @InjectModel(ChartData.name)
    private chartDataModel: Model<ChartDataDocument>,
  ) {}

  async create(createChartDataDto: CreateChartDataDto): Promise<ChartData> {
    try {
      const createdChartData = new this.chartDataModel(createChartDataDto);
      return await createdChartData.save();
    } catch (error: any) {
      if (error.code === 11000) {
        throw new ConflictException('Dataset name already exists');
      }
      throw error;
    }
  }

  async findAll(
    page = 1,
    limit = 5,
  ): Promise<{ data: ChartData[]; total: number; page: number; limit: number; totalPages: number }>
  {
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.max(1, Number(limit) || 5);

    const total = await this.chartDataModel.countDocuments().exec();
    const totalPages = Math.ceil(total / limitNum) || 1;

    const data = await this.chartDataModel
      .find()
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .exec();

    return { data, total, page: pageNum, limit: limitNum, totalPages };
  }

  async findOne(id: string): Promise<ChartData> {
    const chartData = await this.chartDataModel.findById(id).exec();
    if (!chartData) {
      throw new NotFoundException(`Dataset with ID ${id} not found`);
    }
    return chartData;
  }

  async update(
    id: string,
    updateChartDataDto: UpdateChartDataDto,
  ): Promise<ChartData> {
    if (!updateChartDataDto || Object.keys(updateChartDataDto).length === 0) {
      throw new BadRequestException('No fields provided to update');
    }

    const chartData = await this.chartDataModel.findById(id).exec();
    if (!chartData) {
      throw new NotFoundException(`Dataset with ID ${id} not found`);
    }

    const { xAxisData, yAxisData, datasetName, chartType } =
      updateChartDataDto;

    // Validate array lengths if both are provided together
    if (xAxisData && yAxisData && xAxisData.length !== yAxisData.length) {
      throw new BadRequestException(
        'xAxisData and yAxisData must have equal length',
      );
    }

    // Validate when only one axis array is provided, compare with existing
    if (xAxisData && !yAxisData && chartData.yAxisData.length) {
      if (xAxisData.length !== chartData.yAxisData.length) {
        throw new BadRequestException(
          'xAxisData length must match existing yAxisData length',
        );
      }
    }

    if (yAxisData && !xAxisData && chartData.xAxisData.length) {
      if (yAxisData.length !== chartData.xAxisData.length) {
        throw new BadRequestException(
          'yAxisData length must match existing xAxisData length',
        );
      }
    }

    if (datasetName !== undefined) chartData.datasetName = datasetName;
    if (xAxisData !== undefined) chartData.xAxisData = xAxisData;
    if (yAxisData !== undefined) chartData.yAxisData = yAxisData;
    if (chartType !== undefined) chartData.chartType = chartType;

    try {
      return await chartData.save();
    } catch (error: any) {
      if (error.code === 11000) {
        throw new ConflictException('Dataset name already exists');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.chartDataModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Dataset with ID ${id} not found`);
    }
    return { message: 'Dataset deleted successfully' };
  }
}
