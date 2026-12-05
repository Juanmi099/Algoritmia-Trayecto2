# Bitácora — Café Origen Analítica

---

## MiniReto 1 — Primer tueste

### Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| id | number | Identificador único de la venta |
| fecha | string (AAAA-MM-DD) | Día en que se hizo la venta |
| cliente | string | Código del cliente (C01, C02…) |
| producto | string | Nombre del producto vendido |
| ciudad | string | Ciudad donde se hizo la venta |
| cantidad | number | Unidades vendidas en esa venta |
| precio | number | Precio por unidad, en pesos colombianos |

### Observaciones de la exploración
- Hay 12 registros. El primero es el id 1 y el último el id 12.
- `ventas[4]` es la **quinta** venta (id 5, "Origen Sierra 500 g"), porque los índices empiezan en 0.

### Casos borde detectados

| # | Problema | Dónde | Decisión |
|---|---|---|---|
| 1 | Ciudad escrita en minúscula ("medellín") | id 5 | No cambio el dato original. Al comparar o agrupar normalizo con `trim().toLowerCase()`, así cuenta como Medellín. |
| 2 | Cantidad 0 | id 8 | Suma 0 al total, pero **no** cuenta como venta válida para el ticket promedio. |
| 3 | Clientes repetidos (C01 tres veces; C02 y C03 dos veces) | ids 1, 4, 11 / 2, 7 / 3, 9 | No es un error: son clientes que vuelven. No se eliminan registros. |
| 4 | Posibles espacios sobrantes ("Bogotá ") | futuras cargas | `trim()` antes de comparar o agrupar. |
| 5 | Arreglo vacío (por ejemplo, un día sin ventas) | cualquier filtro | Ninguna función debe fallar ni devolver NaN (ver MiniReto 2). |

---

## MiniReto 2 — Los números del día (con ciclos)

### Plan en pseudocódigo

```
valorVenta(venta):
  retornar venta.cantidad * venta.precio

totalVendido(ventas):            // patrón acumulador
  total ← 0
  para cada venta en ventas:
    total ← total + valorVenta(venta)
  retornar total

unidadesVendidas(ventas):        // patrón acumulador
  unidades ← 0
  para cada venta en ventas:
    unidades ← unidades + venta.cantidad
  retornar unidades

ventaMayor(ventas):              // patrón máximo
  mayor ← nulo
  para cada venta en ventas:
    si mayor es nulo O valorVenta(venta) > valorVenta(mayor):
      mayor ← venta
  retornar mayor

ticketPromedio(ventas):          // acumulador + contador
  total ← 0 ; validas ← 0
  para cada venta en ventas:
    si venta.cantidad > 0:
      total ← total + valorVenta(venta)
      validas ← validas + 1
  si validas = 0: retornar 0
  retornar total / validas

ventasPorCiudad(ventas, ciudad): // acumulador con condición
  buscada ← minúscula(sin_espacios(ciudad))
  total ← 0
  para cada venta en ventas:
    si minúscula(sin_espacios(venta.ciudad)) = buscada:
      total ← total + valorVenta(venta)
  retornar total
```

| Indicador | ¿Qué recorro? | ¿Qué condición? | ¿Qué acumulo? | Valor inicial |
|---|---|---|---|---|
| totalVendido | todas las ventas | ninguna | cantidad × precio | 0 |
| unidadesVendidas | todas las ventas | ninguna | cantidad | 0 |
| ventaMayor | todas las ventas | valor > valor del mayor actual | el registro mayor | null |
| ticketPromedio | todas las ventas | cantidad > 0 | valor y número de ventas válidas | 0 y 0 |
| ventasPorCiudad | todas las ventas | ciudad normalizada = buscada | cantidad × precio | 0 |

### Pruebas con tres entradas

| Función | Arreglo completo | Un elemento (id 1) | Arreglo vacío |
|---|---|---|---|
| totalVendido | 985000 | 84000 | 0 |
| unidadesVendidas | 21 | 2 | 0 |
| ventaMayor | registro id 10 (168000) | registro id 1 | null |
| ticketPromedio | 89545,45 | 84000 | 0 |
| ventasPorCiudad("Medellín") | 356000 | 84000 | 0 |

### Decisiones con arreglo vacío
- **totalVendido, unidadesVendidas, ventasPorCiudad → 0.** Si no hay ventas, no se vendió nada.
- **ventaMayor → null.** No existe ningún registro que devolver, y `null` significa "no hay".
- **ticketPromedio → 0.** Sin este cuidado sería 0 / 0 = NaN.

### Traza 1 — ventasPorCiudad(ventas, "Medellín")  (buscada = "medellín")

| Vuelta | id | ciudad normalizada | ¿Coincide? | valor | total |
|---|---|---|---|---|---|
| inicio | – | – | – | – | 0 |
| 1 | 1 | medellín | sí | 84000 | 84000 |
| 2 | 2 | bogotá | no | – | 84000 |
| 3 | 3 | cali | no | – | 84000 |
| 4 | 4 | medellín | sí | 42000 | 126000 |
| 5 | 5 | medellín | sí (caso borde) | 135000 | 261000 |
| 6 | 6 | bogotá | no | – | 261000 |
| 7 | 7 | bogotá | no | – | 261000 |
| 8 | 8 | cali | no | – | 261000 |
| 9 | 9 | cali | no | – | 261000 |
| 10 | 10 | pereira | no | – | 261000 |
| 11 | 11 | medellín | sí | 95000 | 356000 |
| 12 | 12 | bogotá | no | – | **356000** |

Resultado del programa: 356000. ✅ Coincide.

### Traza 2 — ventaMayor(ventas)

| Vuelta | id | valor | valor del mayor | ¿Reemplaza? | mayor |
|---|---|---|---|---|---|
| inicio | – | – | – | – | null |
| 1 | 1 | 84000 | – (null) | sí | id 1 |
| 2 | 2 | 26000 | 84000 | no | id 1 |
| 3 | 3 | 95000 | 84000 | sí | id 3 |
| 4 | 4 | 42000 | 95000 | no | id 3 |
| 5 | 5 | 135000 | 95000 | sí | id 5 |
| 6 | 6 | 52000 | 135000 | no | id 5 |
| 7 | 7 | 120000 | 135000 | no | id 5 |
| 8 | 8 | 0 | 135000 | no | id 5 |
| 9 | 9 | 90000 | 135000 | no | id 5 |
| 10 | 10 | 168000 | 135000 | sí | id 10 |
| 11 | 11 | 95000 | 168000 | no | id 10 |
| 12 | 12 | 78000 | 168000 | no | **id 10** |

Resultado del programa: registro id 10. ✅ Coincide.

---

## MiniReto 3 — Del ciclo al método

### Las cinco preguntas por función

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| totalVendidoM | todas las ventas | nada | venta → valor (`map`) | suma de valores (`reduce`, inicio 0) | no agrupa |
| unidadesVendidasM | todas las ventas | nada | – | suma de cantidades (`reduce`, inicio 0) | no agrupa |
| ventasPorCiudadM | todas las ventas | ciudad normalizada = buscada (`filter`) | venta → valor (`map`) | suma (`reduce`, inicio 0) | no agrupa |
| totalPorCiudad | todas las ventas | nada | ciudad → nombre normalizado | valor por clave | diccionario por ciudad normalizada |
| unidadesPorProducto | todas las ventas | nada | – | cantidad por clave | diccionario por producto |
| topProductosPorValor | todas las ventas | nada | diccionario → lista con `Object.entries` | valor por producto | por producto; luego copia, ordena (`sort`) y corta (`slice`) |

### Resultado de verificar.js
Todos los pares ciclo/método dan **OK** con el arreglo completo, con un elemento y vacío.
`totalPorCiudad` devuelve 4 ciudades (Medellín, Bogotá, Cali, Pereira) y `ventas` sigue empezando por el id 1.

### Decisiones
- `reduce` siempre lleva valor inicial (`0` o `{}`). Sin él, con arreglo vacío lanza un error.
- `sort` modifica el arreglo sobre el que se llama, así que se ordena una **copia** (`[...lista]`), nunca `ventas`.

---

## MiniReto 4 — Analítica v0.1

### Error 1: "Bogotá aparecía dos veces"
- **Síntoma:** en "ventas por ciudad" salían dos filas de Bogotá.
- **Entrada que lo produce:** ventas con ciudad `"Bogotá"` y `"Bogotá "` (con espacio al final).
- **Hipótesis:** se usaba el texto original de la ciudad como clave del diccionario.
- **Prueba realizada:** agrupé esas dos ventas sin normalizar y salieron 2 claves. Con `totalPorCiudad` salió 1 sola clave: `{ Bogotá: 2 }`.
- **Causa:** para un objeto, `"Bogotá"` y `"Bogotá "` son claves distintas.
- **Corrección:** la clave se construye con `trim()` + `toLowerCase()` y después mayúscula inicial (`nombreCiudad`).

### Error 2: "El ticket promedio daba NaN en un día sin ventas"
- **Síntoma:** el ticket promedio mostraba `NaN`.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-10")`, que devuelve `[]`.
- **Hipótesis:** se dividía 0 entre 0.
- **Prueba realizada:** `totalVendido([]) / [].length` da `NaN`; `ticketPromedio([])` da `0`.
- **Causa:** no se revisaba que hubiera ventas válidas antes de dividir.
- **Corrección:** si `validas === 0`, la función devuelve 0.

### Verificación final
`node src/reporte.js` muestra las 4 secciones, el resumen del 2026-09-03 (con ventas) y el del 2026-09-10 ("No hubo ventas este día", todo en 0). No aparece `NaN`, ni `undefined`, ni grupos duplicados.
