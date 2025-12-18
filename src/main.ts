import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

// --- CES DEUX LIGNES SONT CELLES QUI MANQUENT PROBABLEMENT ---
import { NestExpressApplication } from '@nestjs/platform-express'; 
import { join } from 'path'; 
// -----------------------------------------------------------

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

 
  app.useGlobalPipes(new ValidationPipe());
  app.useStaticAssets(join(process.cwd(), 'public'));

  app.enableCors();

  await app.listen(3000);
  console.log('Serveur lancé sur : http://localhost:3000');
}
bootstrap();