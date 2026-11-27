import { Controller, Get, Param } from '@nestjs/common';
import { AtencionesMapper } from './atenciones.mapper';
import { AtencionesService } from './atenciones.service';
import { AtencionResponseDto } from './dto/atencion-response.dto';

@Controller('atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly atencionesMapper: AtencionesMapper,
  ) {}

  @Get()
  async findAll(): Promise<AtencionResponseDto[]> {
    const atenciones = await this.atencionesService.findAll();
    return atenciones.map((atencion) =>
      this.atencionesMapper.toResponse(atencion),
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<AtencionResponseDto> {
    const atencion = await this.atencionesService.findOne(id);
    return this.atencionesMapper.toResponse(atencion);
  }
}
