# 💰 Finance Data Processing Backend

## 🚀 Overview

This project is a backend system designed for managing financial records with **role-based access control**. It allows users to securely create, manage, and analyze financial data through structured APIs.

The system supports different user roles and provides dashboard-level insights such as total income, expenses, and balance.

---

## 🛠 Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Authentication:** JWT (JSON Web Token)
* **Security:** bcrypt (password hashing)

---

## 👤 User Roles & Permissions

| Role    | Permissions                                        |
| ------- | -------------------------------------------------- |
| Viewer  | View records only                                  |
| Analyst | View records + dashboard analytics                 |
| Admin   | Full access (create, update, delete, manage users) |

---

## 🔐 Authentication

* Users can register and login
* JWT token is generated on login
* Protected routes require token in header:

```
Authorization: <token>
```

---

## 📦 API Endpoints

### 🔑 Auth Routes

* `POST /auth/register` → Register new user
* `POST /auth/login` → Login and get token

---

### 💰 Financial Records

* `POST /records` → Create record (Admin only)
* `GET /records` → Get all records (All roles)
* `PUT /records/:id` → Update record (Admin only)
* `DELETE /records/:id` → Delete record (Admin only)

---

### 📊 Dashboard

* `GET /dashboard` → Get summary (Admin & Analyst)

---

## 📊 Features

* Financial record management (income & expense)
* Role-based access control (RBAC)
* JWT authentication
* Dashboard analytics (income, expenses, balance)
* Filtering & pagination support
* Secure password hashing

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd finance-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/financeDB
JWT_SECRET=your_secret_key
```

### 4. Run the server

```bash
npm run dev
```

---

## 🧪 Testing the API

You can use:

* Postman
* Thunder Client (VS Code)

Steps:

1. Register a user
2. Login to get token
3. Add token in headers
4. Access protected routes

---

## 💡 Assumptions

* Each user has a role that defines access level
* Email must be unique
* Only admins can modify financial records
* MongoDB is used for persistent storage

---

## 🚀 Future Improvements

* Frontend dashboard (React)
* Advanced analytics & charts
* Swagger API documentation
* Unit & integration testing
* Role-based UI access

---

## 👨‍💻 Author

**Lohith Kumar K**

* Email: [lohitkumar2003@gmail.com](mailto:lohitkumar2003@gmail.com)
* LinkedIn: https://www.linkedin.com/in/lohithkumar12/

---

## 🏁 Conclusion

This project demonstrates backend development skills including API design, authentication, role-based authorization, and data processing. It is structured for scalability and maintainability.
