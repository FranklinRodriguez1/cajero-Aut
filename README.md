# Taller: Sistema de Cajero Automático (POO + TypeScript)

## Investigación Previa

### 1. Tipos de Arquitectura de Software

| Arquitectura | Descripción breve | ¿Cuándo usarla? |
|--------------|-------------------|-----------------|
| **Monolítica** | Toda la aplicación en un solo bloque, sin separación de responsabilidades. | Para aplicaciones pequeñas o prototipos rápidos. Fácil de desarrollar inicialmente, pero difícil de mantener y escalar a largo plazo. |
| **Capas (Layered)** | Separación en capas: presentación (UI), lógica de negocio, datos (base de datos). Cada capa solo interactúa con la inferior. | Para aplicaciones medianas con separación clara de responsabilidades. Ideal para este taller, ya que permite modularidad sin complejidad excesiva. |
| **Microservicios** | Servicios pequeños e independientes, cada uno manejando una funcionalidad específica, comunicándose vía APIs. | Para aplicaciones grandes y escalables, con equipos separados por servicio. No conviene aquí por overhead innecesario. |
| **MVC (Model-View-Controller)** | Separación en Modelo (datos), Vista (UI), Controlador (lógica). | Para aplicaciones web con UI interactiva. Similar a capas, pero enfocado en UI. |
| **Hexagonal / Ports & Adapters** | Lógica de negocio en el centro, aislada del mundo exterior (UI, BD) vía puertos y adaptadores. | Para sistemas complejos que necesitan alta testabilidad y cambios en infraestructura sin afectar negocio. Overkill para este taller simple. |

**¿Por qué capas para este taller?** Permite separar la lógica de negocio (CajeroService) de los datos (CuentaBancaria) y utilidades, facilitando mantenimiento y pruebas sin complicar demasiado.

### 2. Genéricos en TypeScript

Los genéricos permiten crear componentes reutilizables que funcionan con múltiples tipos, manteniendo type safety.

- **¿Qué problema resuelven?** Evitan el uso de `any`, que pierde type checking. Permiten código flexible pero seguro.
- **Diferencia con `any`**: `any` desactiva type checking; `<T>` mantiene tipos específicos.
- **Declaración**:
  - Función: `function identidad<T>(valor: T): T { return valor; }`
  - Clase: `class Contenedor<T> { valor: T; }`
- **Constraints**: `<T extends number>` limita T a tipos que extienden number (ej. para operaciones matemáticas).

En este taller, usamos `validarMonto<T extends number | string>` para aceptar números o strings y devolver number, con validación.

## El Reto Implementado

Sistema completo con:
- ✅ Consultar saldo
- ✅ Depositar dinero (valida fondos del cajero)
- ✅ Retirar efectivo (valida saldo de cuenta y fondos del cajero)
- ✅ Clase `CuentaBancaria` con encapsulamiento (saldo privado, métodos públicos)
- ✅ Función genérica `validarMonto<T extends number | string>`
- ✅ Interface `Transaccion` para contratos
- ✅ Manejo de errores con mensajes claros
- ✅ Arquitectura por capas: models, services, utils
- ✅ Pruebas manuales en consola

## Estructura del Proyecto

```
cajero-automatico/
├── src/
│   ├── models/
│   │   └── CuentaBancaria.ts      # Clase entidad con POO
│   ├── services/
│   │   └── CajeroService.ts       # Lógica de negocio
│   ├── utils/
│   │   └── validaciones.ts        # Función genérica
│   └── index.ts                   # Pruebas manuales
├── tsconfig.json
├── package.json
└── README.md
```

## Cómo Ejecutar

1. Instalar dependencias: `bun install`
2. Ejecutar: `bun run index.ts`
3. Ver las pruebas en consola.

## Conceptos Clave Estudiados

- **POO**: Encapsulamiento (atributos privados), clases, métodos.
- **TypeScript**: Tipos estrictos, interfaces, genéricos, error handling.
- **Arquitectura**: Separación de responsabilidades en capas.
- **Validación**: Manejo de errores y constraints en genéricos.
