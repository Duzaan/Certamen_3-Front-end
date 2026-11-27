# SansanSalud

Este repositorio conserva la plantilla de interfaz React/Vite y añade un BFF
NestJS que consulta una API hospitalaria simulada en Mockoon. El BFF transforma
los registros antes de responder: no reenvía RUT, box, notas clínicas, sucursal,
código arancelario ni el valor arancelario.

## Requisitos

- Node.js 20 o superior.
- Mockoon Desktop o Mockoon CLI.

## Levantar la API simulada

1. En Mockoon, importa el archivo `mockoon-sansansalud.json` de la raíz.
2. Inicia el entorno importado; escucha en `http://localhost:3001`.
3. La API central expone `GET /api/atenciones` y `GET /api/atenciones/:id`.
   Los IDs `AT-101`, `AT-102` y `AT-103` existen; otros IDs responden 404.

## Levantar el BFF

En una terminal:

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run start:dev
```

El BFF escucha en `http://localhost:3000`. Para cambiar la dirección del mock,
define `API_BASE_URL` (por defecto `http://localhost:3001/api`). También se
puede definir `PORT` (por defecto `3000`). Se permite CORS para clientes web.

### Endpoints del BFF

- `GET http://localhost:3000/atenciones`
- `GET http://localhost:3000/atenciones/AT-101`

La respuesta simplificada contiene `id`, `paciente`, `medico`, `especialidad`,
`fechaHora`, `prevision`, `copago` y `estado`. Los nombres se muestran como
inicial y apellido, la especialidad en minúsculas, y el copago se calcula como
20% para FONASA, 30% para ISAPRE y 100% para PARTICULAR. Los montos se redondean
al peso más cercano.

El BFF traduce un 404 del backend central a 404 y las fallas de comunicación o
errores del servicio central a un 500 controlado.

## Validación

```powershell
cd backend
npm test
npm run build
```

La plantilla React puede iniciarse por separado desde la raíz con `npm run dev`.
