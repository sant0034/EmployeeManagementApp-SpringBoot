# Employee Management System (Full Stack)

A full-stack web application to manage employee records using Spring Boot (backend) and React (frontend). This project demonstrates CRUD operations, REST API integration, and basic full-stack development practices.

---

## 🚀 Tech Stack

### Backend:
- Java
- Spring Boot
- Spring Data JPA
- Hibernate

### Frontend:
- React
- JavaScript
- HTML, CSS

### Database:
- MySQL

### Tools:
- Git & GitHub
- Postman
- Maven

---

## ✨ Features

- Add new employees
- View all employees
- Update employee details
- Delete employees
- REST API integration with React frontend
- Basic form handling and validation

---

## 🔗 Project Structure

```
ems-backend/          --> Spring Boot backend
ems-reactFrontend/    --> React frontend
```

---

## ⚙️ How to Run the Project

### 1. Backend Setup (Spring Boot)

- Navigate to backend folder:
  ```
  cd ems-backend
  ```
- Configure MySQL in `application.properties`
- Run the application:
  ```
  mvn spring-boot:run
  ```

Backend runs on: `http://localhost:8080`

---

### 2. Frontend Setup (React)

- Navigate to frontend folder:
  ```
  cd ems-reactFrontend
  ```
- Install dependencies:
  ```
  npm install
  ```
- Start the application:
  ```
  npm start
  ```

Frontend runs on: `http://localhost:3000`

---

## 📡 API Endpoints

| Method | Endpoint              | Description              |
|--------|----------------------|--------------------------|
| GET    | /api/employees       | Get all employees        |
| GET    | /api/employees/{id}  | Get employee by ID       |
| POST   | /api/employees       | Create new employee      |
| PUT    | /api/employees/{id}  | Update employee          |
| DELETE | /api/employees/{id}  | Delete employee          |

---

## 📌 Future Improvements

- Add authentication (JWT)
- Implement pagination and filtering
- Improve UI/UX design
- Add unit and integration testing

---

## 👨‍💻 Author

Santosh Yadav  
GitHub: https://github.com/sant0034
