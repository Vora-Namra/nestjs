import { NestFactory } from '@nestjs/core';
import { RequestMethod, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true,forbidNonWhitelisted:true }));
  app.setGlobalPrefix('api')

  await app.listen(process.env.PORT ?? 3000);
  console.log(`ShrinkIt backend started running on PORT :${process.env.PORT}`)
}
bootstrap();
