# Shopping App — Angular 18

An e-commerce web application developed with Angular 18 and
TypeScript, allowing users to browse electronic products,
manage personal shopping carts and create accounts.

The project also includes a separate REST API prototype
developed with Node.js and Express.

## Application Preview

![Product Catalog](screenshots/catalog.png)

## Project Overview

This application was originally developed as an individual
university project to apply concepts of frontend development,
component-based architecture, routing, data management
and REST API development.

The project was later improved to enhance user experience,
cart persistence and code maintainability.

## Features

- User registration and login.
- Electronic product catalog.
- Product filtering by category.
- Product details page.
- Add and remove products from the shopping cart.
- Automatic quantity and total price calculations.
- Individual shopping carts for each account.
- Persistent cart storage.
- Add-to-cart confirmation messages.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Angular 18 | Frontend development |
| TypeScript | Application logic |
| Angular Router | Navigation between pages |
| Angular Forms | User input management |
| HTML and CSS | User interface |
| LocalStorage | Client-side data persistence |
| Node.js | Backend runtime |
| Express.js | REST API development |
| JSON | Backend data storage |
| Git and GitHub | Version control |

## Application Structure

| Directory or File | Description |
|-------------------|-------------|
| `app/` | Main application components |
| `app/api-server/` | Express REST API prototype |
| `shopping/` | Product catalog |
| `product-details/` | Product details |
| `panier/` | Shopping cart management |
| `users/` | User registration |
| `user-log-in/` | User login |
| `services/` | Shared application logic |
| `Modules/` | Application models |
| `assets/images/` | Product images |
| `screenshots/` | Application screenshots |
| `app.routes.ts` | Routing configuration |

## Improvements Made

### 1. Individual Shopping Carts

Each user now has an independent shopping cart.

Switching between accounts restores the corresponding
products and quantities.

### 2. Cart Persistence

Shopping cart data is stored in the browser's LocalStorage,
allowing users to retrieve their products after refreshing
the page.

### 3. User Experience

- Added confirmation messages when products are added
  to the cart.
- Enabled form submission using the Enter key.
+

### 4. Asset Management

Embedded product images were moved into a dedicated
`assets/images/` directory to improve code readability
and maintainability.

## Installation and Execution

### Prerequisites

- Node.js 22
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Mariam12633/shopping-app-angular.git
cd shopping-app-angular
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the application

```bash
npm start
```

Open the application in your browser:

[http://localhost:4200](http://localhost:4200)

### 4. Generate a production build

```bash
npm run build
```

The production build is generated in `dist/shopping-app/`.

## Try the Application

Create a new account using fictional credentials and
explore the following scenarios.

| Action | Expected Result |
|--------|-----------------|
| Select the Phones category | Only phone products are displayed |
| Open a product | Product details are displayed |
| Add an iPhone 13 twice | Quantity becomes 2 |
| Add a tablet | The total price is updated |
| Remove a product | The cart total is recalculated |
| Refresh the page | Cart contents are preserved |
| Create a second account | A separate empty cart is displayed |
| Log back into the first account | The original cart is restored |

## Application Screenshots

### Product Details and Shopping Cart

| Product Details | Shopping Cart |
|-----------------|---------------|
| ![Product Details](screenshots/product-details.png) | ![Shopping Cart](screenshots/cart.png) |

### User Registration and Login

| Registration | Login |
|--------------|-------|
| ![Registration](screenshots/signup.png) | ![Login](screenshots/login.png) |

## Backend REST API

The project includes a separate REST API prototype developed
with Node.js and Express.

The API manages products, users and a shared shopping cart
using a local JSON file.

### Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Retrieve all products |
| GET | `/products/:id` | Retrieve a product by ID |
| GET | `/products/category/:category` | Filter products by category |
| GET | `/users` | Retrieve registered users |
| POST | `/users` | Register a new user |
| GET | `/cart` | Retrieve cart contents |
| POST | `/cart/add` | Add a product to the cart |
| POST | `/cart/remove` | Remove a product from the cart |

### Run the API

Open a second terminal and navigate to the API directory.

```bash
cd app/api-server
```

If `db.json` does not exist, create it from `db.example.json`.

Start the server:

```bash
node server.js
```

The API is available at:

[http://localhost:3000/products](http://localhost:3000/products)


## Future Improvements

- Connect the Angular frontend to the Express REST API.
- Integrate PostgreSQL for persistent data storage.
- Implement secure server-side authentication and password hashing.
- Improve responsiveness on smaller screens.
- Expand automated testing.
- Containerize the application using Docker.

## Academic Context

This project was originally developed as an individual
academic assignment during my Bachelor's degree in
Software Development and DevOps Methods at
Abdelmalek Essaâdi University, Morocco.

It was subsequently improved to strengthen my practical
skills in Angular development, state management,
data persistence and software maintenance.

## Author

**Mariam Cheddadi**

GitHub: [Mariam12633](https://github.com/Mariam12633)