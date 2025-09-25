# Todo TypeScript Application

A full-stack todo application built with React, TypeScript, and Bootstrap, featuring both paginated and infinite scroll views with a custom in-memory mock API server.

## Features

- **Dual View Modes**: Switch between paginated and infinite scroll todo lists
- **User Filtering**: Filter todos by user ID (1-10)
- **Real-time Updates**: Add new todos with instant UI updates
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **Bootstrap UI**: Clean, responsive design with Bootstrap 5
- **Mock API Server**: In-memory TypeScript Express server for development
- **Query Management**: TanStack Query for efficient data fetching and caching

## Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Bootstrap 5** - CSS framework
- **TanStack Query** - Data fetching and state management
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend (Mock API)
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **In-memory storage** - Session-based data persistence
- **CORS** - Cross-origin resource sharing

## Project Structure

```
todo-ts/
├── src/
│   ├── components/           # React components
│   │   ├── TodoForm.tsx     # Add new todos
│   │   ├── TodoList.tsx     # Infinite scroll view
│   │   ├── TodoListPaginated.tsx  # Paginated view
│   │   ├── SelectForm.tsx   # User filter dropdown
│   │   ├── ToggleTodoType.tsx     # View mode toggle
│   │   └── PaginationList.tsx     # Pagination controls
│   ├── hooks/               # Custom React hooks
│   │   ├── useTodos.tsx     # Paginated data fetching
│   │   ├── useInfiniteTodos.tsx   # Infinite scroll data
│   │   └── useAddTodo.tsx   # Todo creation mutation
│   ├── services/            # API layer
│   │   ├── apiClient.ts     # Generic HTTP client
│   │   └── todoService.ts   # Todo-specific API calls
│   ├── utils/               # Utility functions
│   ├── constants.ts         # App constants
│   └── App.tsx             # Main application component
├── server/                  # Mock API server
│   ├── index.ts            # Express server setup
│   ├── routes/             # API routes
│   ├── types/              # TypeScript interfaces
│   └── utils/              # Server utilities
└── package.json
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-ts
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the full application**
   ```bash
   npm run dev:full
   ```
   This starts both the React app and the mock API server concurrently.

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start React development server only |
| `npm run server` | Start mock API server only |
| `npm run server:watch` | Start API server with auto-reload |
| `npm run dev:full` | Start both React app and API server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Application URLs

- **React App**: http://localhost:5173 (or next available port)
- **Mock API**: http://localhost:3001
- **API Health Check**: http://localhost:3001/health

## API Endpoints

### Todos API
- `GET /api/todos` - Get todos with pagination and filtering
- `POST /api/todos` - Create a new todo
- `GET /api/todos/:id` - Get a specific todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

### Query Parameters
- `userId` - Filter by user ID
- `_start` - Starting index for pagination
- `_limit` - Number of items per page
- `page` - Page number (alternative to _start)
- `pageSize` - Items per page

## Key Features Explained

### View Modes
- **Paginated**: Traditional page-based navigation with page controls
- **Infinite Scroll**: Load more content by clicking "Load more" button

### User Filtering
- Select from users 1-10 to filter todos
- Applied to both view modes
- Clears when switching users

### Data Management
- **TanStack Query** handles caching and synchronization
- **Optimistic updates** for immediate UI feedback
- **Error handling** with user-friendly messages
- **Loading states** for better UX

### Bootstrap Layout
- **Responsive design** that works on all devices
- **Component-based layout** following Bootstrap guidelines
- **Consistent spacing** and typography
- **Clean form controls** and buttons

## Development Guidelines

### TypeScript Standards
- Strict TypeScript configuration
- Proper typing for all API responses
- Interface definitions for all data structures
- Generic types for reusable components

### Code Organization
- **Custom hooks** for data logic separation
- **Service layer** for API abstraction
- **Component composition** for reusability
- **Constants file** for shared values

### Bootstrap Layout Rules
1. **Single container** per application
2. **Parent components** handle spacing between children
3. **Child components** manage internal layout only
4. **No external margins** on reusable components

## Testing the Application

1. **Start the application**: `npm run dev:full`
2. **Add todos** using the form at the top
3. **Switch between view modes** using the toggle buttons
4. **Filter by user** using the dropdown
5. **Test pagination** in paginated mode
6. **Test infinite scroll** in infinite mode

## Mock Data

The application starts with 3 sample todos:
- User 1: "Learn TypeScript" (incomplete)
- User 1: "Build Todo App" (complete)
- User 2: "Deploy Project" (incomplete)

Data persists during the session but resets when the server restarts.

## Known Limitations

- **In-memory storage**: Data doesn't persist between server restarts
- **No authentication**: All operations are public
- **Limited users**: Only supports user IDs 1-10
- **No real-time sync**: Multiple browser tabs won't sync automatically

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following the existing code style
4. Test thoroughly with both view modes
5. Submit a pull request

## License

This project is for educational purposes and is not licensed for commercial use.

---

**Note**: This application is designed as a learning project to demonstrate modern React/TypeScript development patterns, data fetching strategies, and full-stack application architecture.