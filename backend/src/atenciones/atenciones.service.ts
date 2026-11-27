import { HttpService } from '@nestjs/axios';
import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { isAxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';
import { AtencionApiDto } from './dto/atencion-api.dto';

@Injectable()
export class AtencionesService {
  private readonly logger = new Logger(AtencionesService.name);

  constructor(private readonly httpService: HttpService) {}

  async findAll(): Promise<AtencionApiDto[]> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get<AtencionApiDto[]>('/atenciones'),
      );
      return data;
    } catch (error: unknown) {
      this.throwControlledError(error, 'obtener las atenciones');
    }
  }

  async findOne(id: string): Promise<AtencionApiDto> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get<AtencionApiDto>(
          `/atenciones/${encodeURIComponent(id)}`,
        ),
      );
      return data;
    } catch (error: unknown) {
      this.throwControlledError(error, `obtener la atención ${id}`);
    }
  }

  private throwControlledError(error: unknown, operation: string): never {
    if (isAxiosError(error) && error.response?.status === 404) {
      throw new NotFoundException('Atención médica no encontrada');
    }

    const status = isAxiosError(error)
      ? (error.response?.status ?? error.code ?? 'sin respuesta')
      : 'error inesperado';
    this.logger.error(`No se pudo ${operation}; API central: ${status}`);
    throw new InternalServerErrorException(
      'No fue posible completar la consulta al sistema hospitalario',
    );
  }
}
