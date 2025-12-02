# AI Buddy Frontend

AI Buddy is a modern web application that provides an interactive chat interface powered by AI. Built with React, TypeScript, and Vite, it offers a clean and intuitive user experience for engaging in conversations with an AI assistant.

## About

AI Buddy is a full-stack chat application that connects users with an AI-powered conversational interface. The frontend provides a responsive and user-friendly interface for authentication and chat interactions, while communicating with a backend API to handle user management and AI message processing.

## Features

### Implemented

- **User Authentication**
  - User registration with username and password
  - Secure login functionality
  - Persistent session management using localStorage
  - Protected routes and authentication context

- **User Interface**
  - Modern, responsive design built with Chakra UI
  - Clean and intuitive chat interface
  - Sidebar navigation with chat management
  - Logout functionality

- **Chat Interface**
  - Real-time chat input component
  - Message sending capability
  - Clean message display area

### In Progress

- **Message Sending** - Currently in development
  - Message sending functionality is being implemented
  - Message history and display features are being added

## Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **UI Library**: Chakra UI v3
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Styling**: Emotion (via Chakra UI)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ai_buddy_frontend
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be created in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ChatSidebar.tsx
│   └── SendChat.tsx
├── context/            # React context providers
│   ├── AuthContext.tsx
│   └── RootProvider.tsx
├── pages/              # Page components
│   ├── ChatPage.tsx
│   ├── Login.tsx
│   └── Register.tsx
├── service.tsx         # API service functions
├── App.tsx            # Main app component
└── main.tsx           # Application entry point
```

## API Configuration

The application connects to a backend API. Update the API URL in `src/service.tsx`:

```typescript
export const URL = "http://127.0.0.1:8000/api/";
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is private and proprietary.
