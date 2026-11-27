import { HttpService } from '@nestjs/axios';
import { InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AxiosError, AxiosHeaders } from 'axios';
import { of, throwError } from 'rxjs';
import { AtencionesService } from '../src/atenciones/atenciones.service';

describe('AtencionesService', () => {
  let httpService: { get: jest.Mock };
  let service: AtencionesService;

  beforeEach(async () => {
    httpService = {
      get: jest.fn(),
    };
    const moduleRef = await Test.createTestingModule({
      providers: [
        AtencionesService,
        { provide: HttpService, useValue: httpService },
      ],
    }).compile();
    service = moduleRef.get(AtencionesService);
  });

  it('consulta la colección del backend central', async () => {
    const data = [{ id: 'AT-101' }];
    httpService.get.mockReturnValue(of({ data }));

    await expect(service.findAll()).resolves.toBe(data);
    expect(httpService.get).toHaveBeenCalledWith('/atenciones');
  });

  it('traduce un 404 externo a NotFoundException', async () => {
    httpService.get.mockReturnValue(
      throwError(() => makeAxiosError(404)),
    );

    await expect(service.findOne('AT-inexistente')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('traduce fallas externas a InternalServerErrorException', async () => {
    httpService.get.mockReturnValue(
      throwError(() => makeAxiosError(503)),
    );

    await expect(service.findAll()).rejects.toBeInstanceOf(
      InternalServerErrorException,
    );
  });
});

function makeAxiosError(status: number): AxiosError {
  const error = new AxiosError('external error');
  error.response = {
    status,
    statusText: 'Error',
    headers: {},
    config: { headers: new AxiosHeaders() },
    data: {},
  };
  return error;
}
