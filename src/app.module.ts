import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChartDataModule } from './chart-data/chart-data.module';

@Module({
  imports: [
    // Serve frontend static files from /public
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/qutrix-chart-data',
      {
        connectionFactory: (connection) => connection,
      },
    ),
    ChartDataModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
