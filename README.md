# 📚 Library Management System

A robust, full-stack Library Management System combining a **Java Spring Boot** backend and a **React.js** frontend. This application facilitates seamless management of library resources with secure user authentication, dynamic book catalogs, and administrative controls.

---

## 🚀 Features

- 🔐 User authentication and role-based access control  
- 📖 Browse and search through a comprehensive book catalog  
- 🛎️ Reserve, borrow, and return books with real-time updates  
- 🧑‍💼 Admin dashboard for managing users, inventory, and loans  
- 📱 Fully responsive React UI for desktop and mobile experiences  

---

## 🛠 Technologies Used

| Layer    | Technologies                             |
|----------|----------------------------------------|
| Backend  | Java, Spring Boot, Spring Security, JPA/Hibernate |
| Frontend | React.js, JavaScript (ES6+), CSS       |
| Database | MySQL (or any relational database)      |
| Build Tools | Maven/Gradle (backend), npm/yarn (frontend) |

---

## 📁 Project Structure

/library-backend # Java Spring Boot backend source code
/library-frontend # React.js frontend source code
/security-test # Security tests and configurations


---

## ⚙️ Installation & Setup

### Backend

1. Navigate to backend folder:  

cd library-backend

2. Build and install dependencies:  

./mvnw clean install

3. Configure your database and application properties in `src/main/resources/application.properties`.
   
4. Run the backend server:
   
   ./mvnw spring-boot:run

   
### Frontend

1. Navigate to frontend folder:  

cd ../library-frontend

2. Install npm packages:  

npm install

3. Start the React development server:  

npm start


---

## 🎯 Usage

- Access the frontend UI via `http://localhost:3000`  
- The frontend communicates with the backend API (usually `http://localhost:8080`)  
- Use the interface for managing book loans, reservations, and admin tasks  

---

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/achrafelamri/library-management-system/issues).

---

## 👤 Author

Developed by Achraf El Amri

---

✨ *Thank you for checking out this project!*  



