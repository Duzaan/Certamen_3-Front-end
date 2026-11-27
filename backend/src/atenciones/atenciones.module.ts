import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AtencionesController } from './atenciones.controller';
import { AtencionesMapper } from './atenciones.mapper';
import { AtencionesService } from './atenciones.service';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        baseURL:
          config.get<string>('API_BASE_URL') ?? 'http://localhost:3001/api',
        timeout: 5000,
      }),
    }),
  ],
  controllers: [AtencionesController],
  providers: [AtencionesService, AtencionesMapper],
})
export class AtencionesModule {}
