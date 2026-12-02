import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const host = process.env.USERS_SERVICE_HOST || '0.0.0.0';
  const port = Number(process.env.USERS_SERVICE_PORT) || 3001;

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: { host, port },
  });

  await app.listen();
  console.log(`Users service (TCP) listening on ${host}:${port}`);
}
bootstrap();
