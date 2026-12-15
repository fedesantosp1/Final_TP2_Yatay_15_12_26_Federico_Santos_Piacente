# Final Taller de Programación 2

Backend en Node.js + Express. Persistencia en memoria.

```

El servidor queda en `http://localhost:8000`.

## Rutas

| Método | Ruta | Descripción | Respuesta |
|---|---|---|---|
|| POST | `/vehiculos` | Recibe un reporte `{ id, x, y, bateria, conector }`. Crea o actualiza el vehículo y, si la batería es menor a 25%, recomienda la estación compatible más cercana dentro de la autonomía | `201` si es nuevo, `200` si se actualizó: `{ guardado: true, recomendacion }` (recomendación `null` si no corresponde). `400` con `{ guardado: false }` si la validación falla |
| GET | `/vehiculos` | Lista todos los vehículos con su último reporte y fecha de actualización | `200` + array |
