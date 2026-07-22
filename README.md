# 🚀 CodeReview Companion

A full-stack web application that enables users to securely create, manage, and review code snippets. Built with **React**, **Spring Boot**, **Spring Security**, and **JWT Authentication**, the application demonstrates secure REST API development, cloud deployment, and modern frontend practices.

---

## 🌐 Live Demo

**Frontend:**  
https://code-review-companion-gjw5yzugt-binasra.vercel.app

**Backend (Swagger API):**  
https://code-review-backend-qupr.onrender.com/swagger-ui/index.html

---

## 📂 GitHub Repository

https://github.com/binasraghosh2002/CodeReview-Companion

---

## ✨ Features

- 🔐 User Registration & Login
- 🔑 JWT Authentication & Authorization
- 🛡️ Spring Security Protected APIs
- ➕ Create Code Reviews
- 📖 View Code Reviews
- ✏️ Edit Existing Reviews
- ❌ Delete Code Reviews
- 📱 Responsive User Interface
- 📚 Interactive API Documentation with Swagger
- ☁️ Cloud Deployment
- 🌍 Environment-based Configuration

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Context API
- Axios
- Tailwind CSS

### Backend

- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication

### Database

- TiDB Cloud (MySQL Compatible)

### API Documentation

- Swagger / OpenAPI

### Deployment

- Frontend – Vercel
- Backend – Render

---

## 📂 Project Structure

```
CodeReview-Companion/
│
├── code-review-backend/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
│
├── code-review-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Getting Started

### Clone the Repository

```bash
git clone https://github.com/binasraghosh2002/CodeReview-Companion.git

cd CodeReview-Companion
```

---

# Backend Setup

Navigate to backend directory

```bash
cd code-review-backend
```

Configure the following environment variables:

```properties
DB_URL=your_database_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
JWT_SECRET=your_jwt_secret
```

Run the backend

```bash
./mvnw spring-boot:run
```

Backend will start at

```
http://localhost:8080
```

---

# Frontend Setup

Navigate to frontend directory

```bash
cd code-review-frontend
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```properties
VITE_API_URL=http://localhost:8080/api
```

Run the application

```bash
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

## 📚 API Documentation

Swagger UI

https://code-review-backend-qupr.onrender.com/swagger-ui/index.html

---

## 🔐 Security Features

- JWT Authentication
- Spring Security
- Password Encryption
- Protected Routes
- CORS Configuration
- Environment Variable Based Secrets
- Stateless Authentication

---

## 🚀 Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | TiDB Cloud |

---

## 📸 Screenshots

> Add screenshots after deployment.

### Login Page

```
screenshots/login.png
```

### Dashboard

```
screenshots/dashboard.png
```

### Create Review

```
screenshots/create-review.png
```

### Swagger API

```
screenshots/swagger.png
```

---

## 🔮 Future Enhancements

- AI-powered Code Review Suggestions
- Syntax Highlighting
- Review Comments
- Search & Filtering
- User Profiles
- Pagination
- Docker Compose Support
- GitHub Actions CI/CD
- Email Notifications

---

## 📈 Project Highlights

- Developed a production-ready full-stack application using React and Spring Boot.
- Implemented secure JWT-based authentication and authorization using Spring Security.
- Built RESTful APIs for user authentication and complete CRUD operations.
- Integrated TiDB Cloud for scalable cloud-hosted relational database storage.
- Configured Swagger/OpenAPI for interactive API documentation.
- Deployed the frontend on Vercel and backend on Render using environment-based configuration.

---

## 👨‍💻 Author

**Binasra Ghosh**

- 💼 LinkedIn: https://www.linkedin.com/in/binasra-ghosh-a4584721b
- 🐙 GitHub: https://github.com/binasraghosh2002

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/feature-name
```

3. Commit your changes

```bash
git commit -m "Add feature"
```

4. Push to the branch

```bash
git push origin feature/feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future improvements.

---
**Made with ❤️ by Binasra Ghosh**
