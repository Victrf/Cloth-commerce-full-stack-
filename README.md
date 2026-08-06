# PAD Marketplace Backend

A scalable RESTful backend API for the PAD Marketplace platform built with **Node.js**, **Express.js**, and **PostgreSQL**. This backend powers product management, authentication, contact forms, file uploads, and administrative operations for a modern marketplace application.

## Features

- JWT Authentication
- Secure password hashing with bcrypt
- PostgreSQL database integration
- Product CRUD operations
- Admin authentication and authorization
- Contact form management
- Image upload support using Multer
- Image processing with Sharp
- RESTful API architecture
- Environment variable configuration with dotenv
- Modular MVC-inspired project structure

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- JWT (jsonwebtoken)
- bcrypt
- Multer
- Sharp
- UUID
- dotenv

---

## Project Structure

```
backend/
└── src/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── uploads/
    ├── app.js
    └── create-admin.js
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/Victrf/Nbackends.git
```

Navigate into the project

```bash
cd Nbackends
```

Install dependencies

```bash
npm install
```

Create a `.env` file inside the `backend/src` directory and configure the required environment variables.

Example:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
```

Run the development server

```bash
npm run dev
```

Or start the server

```bash
npm start
```

---

## API Capabilities

### Authentication

- Admin Login
- JWT Token Generation
- Protected Routes

### Products

- Create Product
- Get Products
- Update Product
- Delete Product

### Contact

- Submit Contact Form
- Retrieve Contact Messages

### Uploads

- Image Upload
- Image Optimization with Sharp

---

## Security

- Password hashing using bcrypt
- JWT protected endpoints
- Environment variables for sensitive configuration
- Middleware-based authentication

---

## Development Goals

This project focuses on building a clean and maintainable backend architecture while following REST API principles. It serves as the backend foundation for marketplace-style applications and demonstrates practical backend development using the JavaScript ecosystem.

---

## Future Improvements

- Request validation with Zod or Joi
- API documentation using Swagger/OpenAPI
- Unit and integration testing
- Logging and monitoring
- Docker support
- CI/CD pipeline
- Role-based access control
- Pagination, filtering, and search

---

## Author

**Kay**

GitHub: https://github.com/Victrf
