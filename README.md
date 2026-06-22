
# merchant management system
## Description
Merchant Management REST API is a backend application built with Node.js, Express.js, MongoDB, and JWT Authentication. It allows an administrator to securely manage categories and merchants through protected REST APIs.

## Features

- Admin authentication using JWT
- Protected REST APIs
- Add Category
- Add Merchant
- Get all Merchants
- Get Merchant by ID
- Update Merchant
- Delete Merchant
- MongoDB relationship between Merchant and Category

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Postman

# projectstructure
backend-app/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── scripts/
├── utils/
├── .env.example
├── package.json
├── README.md
└── server.js
## Installation

Clone the repository

```bash
git clone <repository-url>
```

Go to the project folder

```bash
cd backend-app
```

Install dependencies

```bash
npm install
```
## Environment Variables

Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/merchant_management
JWT_SECRET=your_jwt_secret



# Running the Project

````md
## Run the Project

Development

```bash
npm run dev
npm start



---

#  API Endpoints

This is very important.

```md
## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/login | Admin Login |

### Categories

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/categories | Add Category |
| GET | /api/categories | Get Categories |


### Merchants

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/merchants | Add Merchant |
| GET | /api/merchants | Get All Merchants |
| GET | /api/merchants/:id | Get Merchant By ID |
| PATCH | /api/merchants/edit/:id | Update Merchant |
| DELETE | /api/merchants/:id | Delete Merchant |
```

---

#  Authentication

```md
## Authentication

All APIs except login require JWT authentication.

Header:

Authorization: Bearer <JWT_TOKEN>
```

---

#  Sample Admin Credentials

Since your project doesn't have admin registration, this is helpful.

```md
## Default Admin

Username: admin

Password: admin123
```

If you seeded a different password, replace it with the correct one.

---

#  Sample JSON

Example Merchant

````md
## Sample Merchant Request

```json
{
  "shopName": "KFC Trivandrum",
  "ownerName": "Rahul",
  "phoneNumber": "9876543210",
  "registrationNumber": "REG001",
  "address": "Technopark, Kazhakkoottam",
  "category": "<Category ObjectId>"
}
```
## API Testing

The project APIs have been tested using Postman.

The exported Postman Collection is included in the repository.

## Author

Abhishek C S


