#  LUFTBORN Full Stack Application

This repository contains the **full-stack LUFTBORN assignment**, consisting of:

- **Backend**: ASP.NET Core Web API (.NET 8)  
- **Frontend**: Angular 19 + Bootstrap  
- **Authentication**: JWT + ASP.NET Identity  
- **Architecture**: Clean Architecture + CQRS (MediatR)

---

##  Repository Structure

```

LUFTBORN/
│
├── Back__end/
│   ├── LUFTBORN.API/
│   ├── LUFTBORN.Application/
│   ├── LUFTBORN.Domain/
│   └── LUFTBORN.Infrastructure/
│
├── Front__end/
│   └── src/
│        |──
|            ├── app/
|           │   ├── core/
|            │   │   ├── interceptors/          # JWT interceptor
|            │   │   ├── guards/                # Auth guards
|            │   │   └── services/              # Auth & shared services
|            │   │
|            │   ├── feature/
|            │   │   ├── department/
|            │   │   │   ├── pages/
|            │   │   │   ├── services/
|            │   │   │   └── components/
|            │   │   │       └── generic-table/
|            │   │   │
|            │   │   └── student/
|            │   │       ├── pages/
|            │   │       └── services/
|            │   │
|            │   ├── shared/
|            │   │   └── models/
|            │   │
|            │   ├── app.routes.ts
|            │   └── app.component.ts
|            │
|            ├── environments/
|            │   └── environment.ts
|            │
|            └── main.ts
|            │
|            └── README.md

```

---

#  Backend – ASP.NET Core Web API

##  Tech Stack

- ASP.NET Core (.NET 8)
- Entity Framework Core
- SQL Server
- ASP.NET Identity
- JWT Authentication
- MediatR (CQRS)
- AutoMapper
- Serilog + Seq
- FluentValidation


##  Backend Architecture

```

Domain
│
Application
│  ├── Features (Commands / Queries)
│  ├── DTOs
│  ├── Interfaces
│
Infrastructure
│  ├── Persistence (DbContext, Migrations)
│  ├── Identity
│  ├── Repositories
│
API
│  ├── Controllers
│  ├── Middleware
│  ├── Program.cs

```

---

##  Authentication & Authorization

- ASP.NET Identity with `ApplicationUser`
- JWT Access Token
- Refresh Token support
- Global exception middleware

### Login Endpoint

```

POST /api/Auth/login

```

### Token Flow

1. User logs in → Access Token + Refresh Token
2. Access Token expires
3. Refresh Token used to issue new Access Token
4. User continues without re-login

---

##  Departments API

### Get Departments (Paged)

```

GET /api/Departments?pageNumber=1&pageSize=5

```

### Create Department

```

POST /api/Departments

```

### Get Department by ID

```

GET /api/Departments/{id}

```

---

##  Students API

### Get Students by Department

```

GET /api/Students/department/{departmentId}?pageNumber=1&pageSize=10

````

### CRUD Operations
- Create Student
- Update Student
- Delete Student

---

##  Pagination Response Format

```json
{
  "items": [],
  "pageNumber": 1,
  "pageSize": 10,
  "totalCount": 100,
  "totalPages": 10
}
````

---

##  Database & Migrations

### Create Migration

```bash
dotnet ef migrations add InitialCreate \
  --project LUFTBORN.Infrastructure \
  --startup-project LUFTBORN.API
```

### Update Database

```bash
dotnet ef database update \
  --project LUFTBORN.Infrastructure \
  --startup-project LUFTBORN.API
```

---

##  Logging

* Serilog configured
* Logs written to console & Seq
* Centralized error handling middleware

---

#  Frontend – Angular 19

## Tech Stack

* Angular 19
* Bootstrap 5
* JWT Interceptor
* Standalone Components
* RxJS/NGRX
* Angular Router

---

##  UI Features

* Responsive layout using Bootstrap grid
* Transparent navbar → solid on scroll
* Reusable Generic Table component
* Pagination support
* CRUD forms

---

##  Frontend Setup

### Install Dependencies

```bash
npm install
```

### Run Application

```bash
npm start
```

App URL:

```
http://localhost:4200
```

---

## 🔗 API Configuration

`src/environments/environment.ts`

```ts
export const environment = {
  apiUrl: 'http://localhost:5048/api'
};
```

---

##  Generic Table Component

* Dynamic columns
* Strong typing
* Action buttons
* Used by Departments & Students pages

---

##  Frontend Authentication

* JWT stored securely
* HTTP interceptor attaches token
* Route guards protect pages
* Backend handles final authorization

---

##  Full Flow Example

1. User logs in (JWT)
2. Token stored on client
3. User views departments
4. Navigates to students by department
5. Backend validates token & permissions
6. Paginated results returned

---

##  Best Practices Applied

* Clean Architecture
* CQRS with MediatR
* Thin Controllers
* Strong DTO separation
* Centralized error handling
* Reusable UI components
* Secure authentication flow

---

##  Author

LUFTBORN Assignment
Full Stack (.NET + Angular)
Built with scalability, security, and clean architecture in mind.


