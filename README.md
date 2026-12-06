# ⚙️ Nexus API Backend

A robust, production-ready REST API built with Node.js, Express, and MongoDB. This repository serves as the backend engine for the **Nexus Fullstack System**, demonstrating advanced system integration, relational data modeling, and cloud asset management.

## 🚀 Features
- **RESTful Architecture:** Fully functional CRUD API for Post management.
- **Relational Data:** Mongoose ODM with `ObjectId` referencing to hydrate author data via `.populate()`.
- **Cloud Asset Management:** Integrated with **Cloudinary** to handle multipart form-data image uploads securely (No Base64 stored in DB).
- **CORS Configuration:** Strict origin whitelisting for secure client-server communication.
- **Error Handling:** Centralized error middleware and graceful HTTP status code responses.
- **Environment Security:** Fully managed via `.env` variables.

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas & Mongoose
- **File Handling:** Multer & Cloudinary
- **Deployment:** Render

## 🔗 Related Repositories
- **Frontend Client:** [Nexus SPA Frontend](https://github.com/y-ro9/nexus-spa-frontend)

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check for deployment |
| `GET` | `/api/users` | Fetch all registered users |
| `GET` | `/api/posts` | Fetch all posts (populated with author data) |
| `POST` | `/api/posts` | Create a new post (Accepts `multipart/form-data` for images) |
| `DELETE` | `/api/posts/:id` | Delete a specific post |

## 💻 Local Setup

1. **Clone the repository:**
```bash
   git clone https://github.com/y-ro9/nexus-api-backend.git
   cd nexus-api-backend
```

2. **Install dependencies:**
```bash
    npm install
```

3. **Configure Environment Variables:**
    Create a `.env` file in the root directory:
```env
    PORT=5000
    MONGO_URI=your_mongodb_atlas_connection_string
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
    FRONTEND_URL=http://localhost:5173
```

4. **Run the server:**
```bash
    npm run dev
```

    The API will be live at http://localhost:5000



## 🌍 Live Deployment

    Production API:

Developed as part of the Fullstack System Integration Engineering Residency.

---
