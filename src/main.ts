import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Enable CORS for local development
  app.enableCors({
    // Allow localhost and file:// pages (Origin: 'null')
    origin: ['null'],
    credentials: false,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Accept',
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

//This is the main entry point file of the application
