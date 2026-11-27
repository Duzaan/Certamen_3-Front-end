import { AtencionesMapper } from '../src/atenciones/atenciones.mapper';
import { AtencionApiDto } from '../src/atenciones/dto/atencion-api.dto';

const makeAtencion = (
  overrides: Partial<AtencionApiDto> = {},
): AtencionApiDto => ({
  id: 'AT-101',
  pacienteRut: '19876543-2',
  pacienteNombre: 'Constanza',
  pacienteApellido: 'Valenzuela',
  medicoNombre: 'Roberto',
  medicoApellido: 'Munoz',
  especialidad: 'CARDIOLOGIA',
  fechaHora: '2026-12-01T09:30:00Z',
  prevision: 'FONASA',
  valorConsulta: 45000,
  estado: 'CONFIRMADA',
  boxAtencion: 'Box 304 - Piso 3',
  observacionesInternas: 'Dato confidencial',
  sucursal: 'Clínica Viña del Mar',
  codigoArancelario: 'CARD-01-FON',
  ...overrides,
});

describe('AtencionesMapper', () => {
  const mapper = new AtencionesMapper();

  it('reduces los datos sensibles y transforma nombres, especialidad y copago', () => {
    const result = mapper.toResponse(makeAtencion());

    expect(result).toEqual({
      id: 'AT-101',
      paciente: 'C. Valenzuela',
      medico: 'R. Munoz',
      especialidad: 'cardiologia',
      fechaHora: '2026-12-01T09:30:00Z',
      prevision: 'FONASA',
      copago: 9000,
      estado: 'CONFIRMADA',
    });
    expect(result).not.toHaveProperty('pacienteRut');
    expect(result).not.toHaveProperty('observacionesInternas');
    expect(result).not.toHaveProperty('boxAtencion');
    expect(result).not.toHaveProperty('sucursal');
    expect(result).not.toHaveProperty('codigoArancelario');
    expect(result).not.toHaveProperty('valorConsulta');
  });

  it.each([
    ['ISAPRE', 60000, 18000],
    ['PARTICULAR', 50000, 50000],
  ] as const)('calcula copago %s correctamente', (prevision, valor, copago) => {
    expect(
      mapper.toResponse(
        makeAtencion({
          prevision,
          valorConsulta: valor,
        }),
      ).copago,
    ).toBe(copago);
  });
});
