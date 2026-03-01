import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  console.log('email', process.env.EMAIL);
  console.log('password', process.env.PASSWORD);
  await app.listen(process.env.PORT ?? 8080);

  console.log(process.env.PORT);
  
}
bootstrap();
