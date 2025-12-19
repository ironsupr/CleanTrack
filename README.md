# CleanTrack 🏭

CleanTrack is a modern, full-stack equipment tracking application designed for manufacturing and industrial environments. It allows users to manage equipment inventories, track maintenance status, and monitor cleaning schedules with a premium, user-friendly interface.

## ✨ Features

- **Dashboard View**: Interactive table displaying all registered equipment (Machine, Vessel, Tank, Mixer).
- **Status Tracking**: Visual indicators for Active, Inactive, and Under Maintenance states.
- **CRUD Operations**: Complete functionality to Add, Edit, and Delete equipment records.
- **Responsive Design**: Built with a glassmorphic aesthetic and mobile-friendly layout.
- **Zero-Config Database**: Uses SQLite for persistent local data storage without complex setup.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 (via Vite)
- **Styling**: Vanilla CSS (CSS Variables, HSL Color System, Glassmorphism)
- **Icons**: Lucide React
- **HTTP Client**: Native Fetch API

### Backend
- **Runtime**: Node.js
- **Server**: Express.js
- **Database**: SQLite3 (Persistent `tracker.db` file)
- **Tools**: Nodemon (Development)

## 🚀 How to Run Locally

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js (v16 or higher)
- npm (Node Package Manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ironsupr/CleanTrack.git
   cd CleanTrack
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   ```

3. **Setup Frontend**
   Open a new terminal window:
   ```bash
   cd client
   npm install
   ```

### Running the Application

**1. Start the Server**
In the `server` directory:
```bash
npm run dev
```
*The API will start on [http://localhost:5000](http://localhost:5000)*

**2. Start the Client**
In the `client` directory:
```bash
npm run dev
```
*The application will launch at [http://localhost:5173](http://localhost:5173)*

## 📂 Project Structure

```
CleanTrack/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # UI Components (Forms, Tables)
│   │   ├── services/       # API Integration
│   │   ├── App.jsx         # Main Layout
│   │   └── index.css       # Design System & Global Styles
│   └── vite.config.js      # Proxy Configuration
│
├── server/                 # Express Backend
│   ├── routes/             # API Endpoints
│   ├── db.js               # Database Connection & Schema
│   ├── index.js            # Server Entry Point
│   └── tracker.db          # SQLite Database File
│
└── README.md
```

## 🧠 Assumptions Made

During the development of this application, the following assumptions were made:
- **Environment**: The user has Node.js installed and ports `5000` (API) and `5173` (Client) are available.
- **Data Persistence**: A local SQLite file (`tracker.db`) is sufficient for this assignment, avoiding the need for the user to install/configure PostgreSQL or MySQL.
- **Single User**: No authentication or multi-tenancy was required; the app assumes a single-user trusted environment.
- **Validation**: While basic validation exists (required fields), we assume users are generally cooperative (e.g., they won't try to inject malicious SQL, though sanitized queries are used).
- **Design**: "Premium Design" was interpreted as custom, polished CSS with modern aesthetics (Glassmorphism, animations) rather than using a component library like Material UI or AntD.

## 🔮 Future Improvements

If more time were available, I would implement the following enhancements:

- **Testing**: Add Unit and Integration tests using **Vitest** (Frontend) and **Jest/Supertest** (Backend) to ensure reliability.
- **TypeScript**: Migrate the codebase to TypeScript for robust type safety and better developer experience.
- **Authentication**: Implement JWT-based login to secure the application and support multiple users.
- **Advanced Filtering/Sorting**: Add server-side pagination, sorting, and filtering for the equipment table to handle large datasets.
- **Docker Support**: Create a `docker-compose.yml` file to spin up the entire stack with a single command.
- **Audit Logging**: Track who made changes to equipment records and when (History tab).
- **CI/CD**: Set up GitHub Actions for automated linting and build verification.

## 🔌 API Endpoints

| Method | Endpoint             | Description                |
|--------|----------------------|----------------------------|
| `GET`  | `/api/equipment`     | Retrieve all equipment     |
| `POST` | `/api/equipment`     | Create new equipment       |
| `PUT`  | `/api/equipment/:id` | Update existing equipment  |
| `DELETE`| `/api/equipment/:id`| Delete equipment           |

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
