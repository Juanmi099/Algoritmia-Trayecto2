# Café Origen · Motor de analítica v0.1

Lógica en Node.js que responde preguntas de negocio sobre el historial de ventas
de Café Origen, tostadora de café de especialidad de Medellín (Nodo Digital · Riwi).
No tiene pantallas: solo funciones que analizan los datos y un reporte por consola.

## Requisitos
- Node.js LTS

## Cómo ejecutarlo
Desde la carpeta del proyecto:

    node src/explorar.js    # muestra los datos (cantidad, primero, último, tabla)
    node src/verificar.js   # compara versiones con ciclo y con métodos: todo debe decir OK
    node src/reporte.js     # reporte completo para la gerencia

## Preguntas que responde
- ¿Cuánto se vendió en total y cuántas unidades?
- ¿Cuál fue la venta más grande y cuál es el ticket promedio?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Cómo le fue a la tienda en un día específico?

## Estructura
- `src/datos.js`: historial de 12 ventas (con sus errores originales)
- `src/analitica.js`: funciones de análisis
- `src/explorar.js`: exploración de los datos
- `src/verificar.js`: comprobación ciclo vs. método
- `src/reporte.js`: reporte v0.1
- `bitacora.md`: diccionario de datos, casos borde, pseudocódigo, trazas y depuración
