import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AtencionApiDto } from './dto/atencion-api.dto';
import { AtencionResponseDto } from './dto/atencion-response.dto';

@Injectable()
export class AtencionesMapper {
  toResponse(atencion: AtencionApiDto): AtencionResponseDto {
    return {
      id: atencion.id,
      paciente: this.formatName(
        atencion.pacienteNombre,
        atencion.pacienteApellido,
      ),
      medico: this.formatName(atencion.medicoNombre, atencion.medicoApellido),
      especialidad: atencion.especialidad.toLocaleLowerCase('es-CL'),
      fechaHora: atencion.fechaHora,
      prevision: atencion.prevision,
      copago: this.calculateCopago(atencion.prevision, atencion.valorConsulta),
      estado: atencion.estado,
    };
  }

  private formatName(nombre: string, apellido: string): string {
    const inicial = nombre.trim().charAt(0);
    const apellidoLimpio = apellido.trim();

    if (!inicial || !apellidoLimpio) {
      throw new InternalServerErrorException(
        'La API hospitalaria entregó un nombre incompleto',
      );
    }

    return `${inicial.toLocaleUpperCase('es-CL')}. ${apellidoLimpio}`;
  }

  private calculateCopago(
    prevision: AtencionApiDto['prevision'],
    valorConsulta: number,
  ): number {
    if (!Number.isFinite(valorConsulta) || valorConsulta < 0) {
      throw new InternalServerErrorException(
        'La API hospitalaria entregó un valor de consulta inválido',
      );
    }

    switch (prevision) {
      case 'FONASA':
        return Math.round(valorConsulta * 0.2);
      case 'ISAPRE':
        return Math.round(valorConsulta * 0.3);
      case 'PARTICULAR':
        return valorConsulta;
      default:
        throw new InternalServerErrorException(
          'La API hospitalaria entregó una previsión no soportada',
        );
    }
  }
}
