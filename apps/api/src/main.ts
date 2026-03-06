import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';

import { AppModule } from './app.module';
import { API_DOCS } from './common/constants/api-docs.constants';
import { buildOpenApiDocument } from './docs/swagger.config';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.enableCors({
    origin: ['http://localhost:5173'],
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const openApiDocument = buildOpenApiDocument(app);

  SwaggerModule.setup(API_DOCS.SWAGGER_PATH, app, openApiDocument, {
    jsonDocumentUrl: API_DOCS.OPENAPI_JSON_PATH,
  });

  app.use(
    API_DOCS.SCALAR_PATH,
    apiReference({
      theme: 'default',
      content: openApiDocument,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();