# Category-Based Task Manager API

A backend REST API built for the **GDG JSSATEN 2026** recruitment task (TASK-2).

## 🛠 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Tooling:** Dotenv (Environment Variables), Cors

## 📁 Project Structure

- `models/`: Mongoose schemas for Task and Category.
- `routes/`: Express route definitions.
- `server.js`: Main entry point and middleware configuration.

### 🔌 API Endpoints

#### Category Management

| Method   | Endpoint                    | Description                           |
| :------- | :-------------------------- | :------------------------------------ |
| **POST** | `/api/categories`           | Create a new category                 |
| **GET**  | `/api/categories/:id/tasks` | Get all tasks for a specific category |

#### Task Management

| Method    | Endpoint                  | Description                    |
| :-------- | :------------------------ | :----------------------------- |
| **POST**  | `/api/tasks`              | Create a task under a category |
| **GET**   | `/api/tasks`              | Fetch all tasks                |
| **PATCH** | `/api/tasks/:id/complete` | Mark a task as completed       |

---

- I used curl instead of Postman
  ![Endpoints](./screenshots/curl.png)
