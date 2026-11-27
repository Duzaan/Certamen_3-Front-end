import { Prevision } from './atencion-api.dto';

export class AtencionResponseDto {
  id!: string;
  paciente!: string;
  medico!: string;
  especialidad!: string;
  fechaHora!: string;
  prevision!: Prevision;
  copago!: number;
  estado!: string;
}
