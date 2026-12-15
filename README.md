# Final Taller de Programación 2

Backend en Node.js + Express. Persistencia en memoria.

```

El servidor queda en `http://localhost:8000`.

## Rutas

| Método | Ruta | Descripción | Respuesta |
|---|---|---|---|
| GET | `/` | Lista todos los elementos | `200` + array |

Ante un error, la respuesta es `{ "errorMsg": "motivo" }` con su código de estado.
