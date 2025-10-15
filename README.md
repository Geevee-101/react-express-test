# Full Stack React + Express Application

A simple full stack web application built with React (Vite + TypeScript) on the frontend and Express.js on the backend. Based on a tutorial from How to Web Dev.

## Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling
- **Axios** - HTTP client

### Backend
- **Express.js** - Web framework
- **Node.js** - Runtime environment
- **CORS** - Cross-origin resource sharing

## Project Structure

```
.
├── frontend/          # React frontend application
│   ├── src/
│   └── package.json
├── backend/           # Express backend server
│   ├── server.js
│   └── package.json
└── README.md
```

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **pnpm** - Package manager for the frontend

To install pnpm globally:
```bash
npm install -g pnpm
```

## Installation

### 1. Clone the repository (if applicable)
```bash
git clone <repository-url>
cd how-to-dev-react-express
```

### 2. Install Frontend Dependencies
```bash
cd frontend
pnpm install
```

### 3. Install Backend Dependencies
```bash
cd ../backend
npm install
```

## Running the Application

You need to run both the frontend and backend servers simultaneously in separate terminal windows.

### Terminal 1: Start the Backend Server

```bash
cd backend
node server.js
```

The backend server will start on **http://localhost:8080**

### Terminal 2: Start the Frontend Development Server

```bash
cd frontend
pnpm run dev
```

The frontend development server will start on **http://localhost:5173**

## Accessing the Application

Once both servers are running:

1. Open your browser and navigate to **http://localhost:5173**
2. The frontend will communicate with the backend API at **http://localhost:8080**

## API Endpoints

### GET /
Returns a list of blog posts.

**Response:**
```json
{
  "blogPost": [
    {
      "title": "The Journey of a Thousand Miles",
      "content": "An exploration of the importance of taking the first step in any journey"
    },
    {
      "title": "Understanding the Universe: A Beginner's Guide",
      "content": "A simple introduction to the vastness and wonders of the universe."
    },
    {
      "title": "The Art of Cooking: Tips and Tricks",
      "content": "Essential tips for becoming a better cook in your own kitchen."
    }
  ]
}
```

## Development

### Frontend Development
- The frontend uses Vite's hot module replacement (HMR) for instant updates
- TypeScript is configured for type checking
- TailwindCSS is set up for styling

### Backend Development
- The backend uses ES modules (`"type": "module"`)
- CORS is configured to allow requests from `http://localhost:5173`
- To make changes, edit `server.js` and restart the server

## Building for Production

### Build Frontend
```bash
cd frontend
pnpm run build
```

The production-ready files will be generated in the `frontend/dist` directory.

### Preview Production Build
```bash
cd frontend
pnpm run preview
```

## Troubleshooting

### Port Already in Use
If you get an error that port 8080 or 5173 is already in use:

**For Backend (port 8080):**
```bash
# Find and kill the process using port 8080
lsof -ti:8080 | xargs kill -9
```

**For Frontend (port 5173):**
```bash
# Find and kill the process using port 5173
lsof -ti:5173 | xargs kill -9
```

### CORS Issues
If you encounter CORS errors, ensure:
1. The backend server is running on port 8080
2. The frontend is running on port 5173
3. The CORS configuration in `backend/server.js` matches the frontend URL

### Module Not Found
If you get module not found errors:
- Make sure you've run `pnpm install` in the frontend directory
- Make sure you've run `npm install` in the backend directory

## License

ISC
