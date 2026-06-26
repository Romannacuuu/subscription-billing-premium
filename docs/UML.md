# Diagrama de Clases UML

## Vista general de patrones

```mermaid
classDiagram
    direction TB

    %% Singleton
    class DatabaseConnection {
        -static instance: DatabaseConnection
        -store: InMemoryStore
        +getInstance() DatabaseConnection
        +getStore() InMemoryStore
    }

    class AppConfig {
        -static instance: AppConfig
        +port: number
        +currency: string
        +getInstance() AppConfig
    }

    %% Models
    class User {
        +id: string
        +name: string
        +email: string
        +isPremium: boolean
    }

    class Subscription {
        +id: string
        +userId: string
        +planType: string
        +status: string
    }

    class Plan {
        <<abstract>>
        +type: string
        +price: number
        +getDescription() string
    }

    class PremiumPlan {
        +type = premium
        +price = 19.99
    }

    Plan <|-- PremiumPlan
    Plan <|-- BasicPlan
    Plan <|-- FreePlan

    %% Repository Pattern
    class IUserRepository {
        <<interface>>
        +create(dto) User
        +findById(id) User
        +update(id, data) User
    }

    class UserRepository {
        -db: DatabaseConnection
        +create(dto) User
        +findById(id) User
    }

    IUserRepository <|.. UserRepository
    UserRepository --> DatabaseConnection : uses Singleton

    class ISubscriptionRepository {
        <<interface>>
        +create(dto) Subscription
        +findById(id) Subscription
    }

    class SubscriptionRepository {
        -db: DatabaseConnection
    }

    ISubscriptionRepository <|.. SubscriptionRepository

    %% Factory Method
    class NotificationFactory {
        +create(channel) INotifier$
    }

    class INotifier {
        <<interface>>
        +send(to, subject, body)
    }

    class EmailNotification {
        +send()
    }

    NotificationFactory ..> INotifier : creates
    INotifier <|.. EmailNotification
    INotifier <|.. SMSNotification
    INotifier <|.. PushNotification

    class PlanFactory {
        +create(type) Plan$
        +getAvailablePlans() Plan[]$
    }

    PlanFactory ..> Plan : creates

    %% Observer Pattern
    class PaymentService {
        -observers: IPaymentObserver[]
        +attach(observer)
        +detach(observer)
        +notify(result)
        +processPayment(dto) PaymentResult
    }

    class IPaymentObserver {
        <<interface>>
        +onPaymentSuccess(result)
    }

    class EmailNotificationObserver {
        +onPaymentSuccess(result)
    }

    class MetricsServiceObserver {
        +onPaymentSuccess(result)
    }

    class AccessControlObserver {
        +onPaymentSuccess(result)
    }

    class InvoiceGenerationObserver {
        +onPaymentSuccess(result)
    }

    PaymentService o-- IPaymentObserver : Subject notifies
    IPaymentObserver <|.. EmailNotificationObserver
    IPaymentObserver <|.. MetricsServiceObserver
    IPaymentObserver <|.. AccessControlObserver
    IPaymentObserver <|.. InvoiceGenerationObserver

    EmailNotificationObserver --> NotificationFactory
    EmailNotificationObserver --> IUserRepository

    %% Services
    class UserService {
        -userRepository: IUserRepository
        +register(dto) User
    }

    class SubscriptionService {
        -subscriptionRepository: ISubscriptionRepository
        +subscribe(dto) Subscription
    }

    UserService --> IUserRepository
    SubscriptionService --> ISubscriptionRepository
    SubscriptionService --> PlanFactory
    PaymentService --> ISubscriptionRepository
    PaymentService --> IUserRepository

    %% MVC
    class UserController {
        -userService: UserService
        +register(req, res)
    }

    class SubscriptionController {
        -subscriptionService: SubscriptionService
        +subscribe(req, res)
    }

    class PaymentController {
        -paymentService: PaymentService
        +process(req, res)
    }

    class ApiView {
        +registerRoutes()
    }

    class ConsoleView {
        +runDemo()
    }

    UserController --> UserService
    SubscriptionController --> SubscriptionService
    PaymentController --> PaymentService
    ApiView --> UserController
    ApiView --> SubscriptionController
    ApiView --> PaymentController

    %% IoC Container
    class AppContainer {
        +userRepository
        +paymentService
        +setupObservers()
    }

    AppContainer --> UserRepository
    AppContainer --> PaymentService
    AppContainer --> EmailNotificationObserver
```

## Flujo de pago (Observer en cadena)

```mermaid
sequenceDiagram
    participant C as PaymentController
    participant PS as PaymentService (Subject)
    participant IG as InvoiceGenerationObserver
    participant EN as EmailNotificationObserver
    participant MS as MetricsServiceObserver
    participant AC as AccessControlObserver
    participant NF as NotificationFactory

    C->>PS: processPayment(dto)
    PS->>PS: Validar usuario y suscripción
    PS->>PS: Procesar transacción
    PS->>IG: onPaymentSuccess(result)
    IG->>IG: Generar factura
    PS->>EN: onPaymentSuccess(result)
    EN->>NF: create(user.preference)
    NF-->>EN: INotifier
    EN->>EN: send(invoice notification)
    PS->>MS: onPaymentSuccess(result)
    MS->>MS: Actualizar métricas
    PS->>AC: onPaymentSuccess(result)
    AC->>AC: Activar premium + suscripción
    PS-->>C: PaymentResult
```

## Cumplimiento SOLID

| Principio | Implementación |
|-----------|----------------|
| **S** - Single Responsibility | Controller = flujo HTTP, Service = lógica, Repository = datos, Model = entidad |
| **O** - Open/Closed | Nuevos canales (WhatsApp) o planes se agregan con nuevas clases sin modificar existentes |
| **L** - Liskov Substitution | Cualquier `Plan` (Free, Basic, Premium) funciona indistintamente vía `PlanFactory` |
| **I** - Interface Segregation | Interfaces específicas: `IUserRepository`, `INotifier`, `IPaymentObserver` |
| **D** - Dependency Inversion | Servicios y controllers reciben interfaces por constructor (`AppContainer`) |
