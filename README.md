# Sistema de Gestión de Suscripciones y Facturación Premium

Backend en **TypeScript** con arquitectura limpia, patrones de diseño SOLID, API REST, frontend React y despliegue Docker.

## Patrones implementados

| Patrón | Ubicación | Rol |
|--------|-----------|-----|
| **Singleton** | `Config/DatabaseConnection.ts`, `Config/AppConfig.ts` | Persistencia en memoria y configuración global |
| **Factory Method** | `Factories/NotificationFactory.ts`, `Factories/PlanFactory.ts` | Creación dinámica de notificaciones y planes |
| **Repository** | `Repositories/IUserRepository.ts`, etc. | Abstracción CRUD desacoplada del almacenamiento |
| **Observer** | `Services/PaymentService.ts` + `Observers/*` | Eventos post-pago (factura, métricas, accesos) |
| **MVC** | `Models/`, `Controllers/`, `Views/` | Separación Modelo-Vista-Controlador |

## Estructura del proyecto

```
├── src/
│   ├── Models/          # Entidades puras (User, Subscription, Plan, Invoice)
│   ├── Views/           # ApiView (REST JSON) + ConsoleView (CLI PoC)
│   ├── Controllers/     # UserController, SubscriptionController, PaymentController
│   ├── Repositories/    # IUserRepository, ISubscriptionRepository + impl
│   ├── Services/        # UserService, SubscriptionService, PaymentService
│   ├── Factories/       # NotificationFactory, PlanFactory
│   ├── Observers/       # Email, Metrics, AccessControl, Invoice
│   ├── Config/          # Singleton DatabaseConnection + AppConfig
│   ├── container.ts     # IoC / inyección de dependencias
│   ├── main.ts          # PoC consola
│   └── index.ts         # Servidor API
├── frontend/            # React + Vite
├── docs/UML.md          # Diagrama de clases UML
├── Dockerfile
└── docker-compose.yml
```

## Inicio rápido

### Prueba de concepto (consola)

```bash
npm install
npm run poc
```

Ejecuta automáticamente: registro → suscripción → pago → observers en cadena.

### Desarrollo local

```bash
# Backend
npm install
npm run dev          # API en http://localhost:3000

# Frontend (otra terminal)
cd frontend
npm install
npm run dev          # UI en http://localhost:5173
```

### Docker

```bash
docker compose up --build
```

- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:3000/api

## API REST

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/users` | Registrar usuario |
| GET | `/api/users` | Listar usuarios |
| GET | `/api/plans` | Planes disponibles |
| POST | `/api/subscriptions` | Crear suscripción |
| POST | `/api/payments` | Procesar pago (dispara Observers) |
| GET | `/api/metrics` | Métricas de ingresos |
| GET | `/api/invoices` | Facturas generadas |

### Ejemplo de flujo

```bash
# 1. Registrar
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana","email":"ana@test.com","notificationPreference":"email"}'

# 2. Suscribirse
curl -X POST http://localhost:3000/api/subscriptions \
  -H "Content-Type: application/json" \
  -d '{"userId":"<USER_ID>","planType":"premium"}'

# 3. Pagar
curl -X POST http://localhost:3000/api/payments \
  -H "Content-Type: application/json" \
  -d '{"userId":"<USER_ID>","subscriptionId":"<SUB_ID>","planType":"premium","amount":19.99}'
```

## Frontend

Interfaz web con flujo guiado en 4 pasos:

1. Registro de usuario (con preferencia de notificación)
2. Selección de plan (Free, Basic, Premium, Enterprise)
3. Procesamiento de pago
4. Confirmación con métricas en tiempo real

## Diagrama UML

Ver [docs/UML.md](docs/UML.md) para el diagrama completo de clases y secuencia del flujo de pago.

## Licencia

MIT
