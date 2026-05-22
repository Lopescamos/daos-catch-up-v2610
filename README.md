# Web Application

## Description
This project is a web application developed using Angular Framework and TypeScript.  
The application provides a responsive user interface, backend communication, routing, multilingual support, state management, and integration with external REST APIs.

The project follows modern frontend development practices, including Domain-Driven Design (DDD), layered architecture, component-based organization, reusable components, object-oriented programming principles, and design patterns.

---

## Features

- Responsive Web Design
- Angular Standalone Components
- Routing with Angular Router
- State Management using Angular Signals
- Backend communication using HttpClient
- Internationalization support with ngx-translate
- Angular Material UI Components
- REST API Integration
- Fake API integration using JSON Server
- Environment variables configuration
- Reusable and modular components
- Page navigation and error handling
- 404 Page Not Found support
- Dynamic forms and validations
- Accessibility support with ARIA attributes
- Component-based architecture
- Domain-driven project organization
- Layered architecture implementation
- Request/Response pattern
- Resource and Assembler patterns
- Store pattern implementation
- API and Endpoint abstraction
- Type-safe development using TypeScript

---

## Tech Stack

- Angular 21+
- TypeScript
- Angular Material
- Angular Router
- Angular Signals
- HttpClient
- ngx-translate
- RxJS
- JSON Server
- HTML5
- CSS3

---

## Project Structure

The project follows a Domain-Driven Design structure organized by bounded contexts and layered architecture.

```text
src/
 ├── app/
 │    ├── shared/
 │    ├── domain-a/
 │    │     ├── domain/model/
 │    │     ├── application/
 │    │     ├── infrastructure/
 │    │     └── presentation/
 │    │           ├── views/
 │    │           └── components/
 │    ├── domain-b/
 │    └── ...
 ├── environments/
 └── assets/
```

---

## Installation

Install project dependencies:

```bash
npm install
```

Install Angular Material:

```bash
ng add @angular/material
```

Optional dependencies for Fake API:

```bash
npm install -D json-server
```

---

## Development Server

Run the Angular application:

```bash
ng serve
```

Application URL:

```text
http://localhost:4200
```

---

## Fake API Server

Run JSON Server:

```bash
json-server --watch server/db.json
```

Default Fake API URL:

```text
http://localhost:3000
```

---

## Internationalization

The application supports multilingual interfaces using ngx-translate.

Default language: English

Supported languages example:

- English (EN)
- Spanish (ES)

---

## Architecture and Design Patterns

This project applies several software architecture principles and design patterns:

- Domain-Driven Design (DDD)
- Layered Architecture
- Component-Based Architecture
- Object-Oriented Programming (OOP)
- Store Pattern
- Assembler Pattern
- Request/Response Pattern
- Resource Pattern
- API Abstraction Pattern
- Endpoint Pattern

---

## Accessibility

The application includes accessibility best practices:

- ARIA attributes
- Semantic HTML
- Accessible Angular Material components
- Keyboard navigation support

---

## Environment Configuration

Environment variables are used to avoid hardcoded URLs and configuration values.

Example:

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000',
  apiEndpoint: '/resources'
};
```

---

## Author

- Name: Kevin Edú López Montalvo
- Code: U20241D958
- University: UPC
