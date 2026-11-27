export type Prevision = 'FONASA' | 'ISAPRE' | 'PARTICULAR';

export class AtencionApiDto {
  id!: string;
  pacienteRut!: string;
  pacienteNombre!: string;
  pacienteApellido!: string;
  medicoNombre!: string;
  medicoApellido!: string;
  especialidad!: string;
  fechaHora!: string;
  prevision!: Prevision;
  valorConsulta!: number;
  estado!: string;
  boxAtencion!: string;
  observacionesInternas!: string;
  sucursal!: string;
  codigoArancelario!: string;
}
