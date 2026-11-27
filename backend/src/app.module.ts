import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AtencionesModule } from './atenciones/atenciones.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AtencionesModule],
})
export class AppModule {}
