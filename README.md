# Object Gallery - Full-Stack Application

A modern full-stack web application for creating and managing objects with real-time synchronization across connected clients.

## Architecture

- **Frontend**: Next.js 16 with React, TypeScript, and Tailwind CSS
- **Backend**: Express server with Socket.IO for real-time updates
- **Database**: MongoDB Atlas for data persistence
- **Storage**: Vercel Blob for image hosting
- **Real-time**: Socket.IO for instant updates across all clients

## Project Structure

```
/
├── app/                          # Next.js app directory
│   ├── page.tsx                 # Main page component
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── api/                          # NestJS/Express API server
│   └── src/
│       ├── server.ts            # Main API server entry point
│       ├── controllers/          # API route handlers
│       ├── services/            # Business logic
│       └── schemas/             # MongoDB schemas
├── components/                   # React components
│   ├── create-object-form.tsx   # Object creation form
│   ├── object-list.tsx          # Objects grid display
│   └── ui/                      # shadcn/ui components
├── lib/                          # Utility functions
│   ├── socket-context.tsx       # Socket.IO context provider
│   ├── hooks.ts                 # Custom API hooks
│   └── use-realtime-sync.ts     # Real-time sync hook
└── public/                       # Static assets
```

## Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- MongoDB Atlas account
- Vercel Blob storage configured

## Setup Instructions

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Variables

Create a `.env.local` file at the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
BLOB_READ_WRITE_TOKEN=<your-vercel-blob-token>
MONGODB_URI=<your-mongodb-atlas-connection-string>
```

### 3. MongoDB Setup

1. Create a MongoDB Atlas cluster at https://www.mongodb.com/cloud/atlas
2. Create a database and collection
3. Generate a connection string and add it to `.env.local`

### 4. Vercel Blob Setup

1. Connect your Vercel project to your GitHub repository
2. Add Vercel Blob storage integration from Vercel dashboard
3. Copy the `BLOB_READ_WRITE_TOKEN` to `.env.local`

## Running the Application

### Development Mode

Run both the Next.js frontend and Express API server concurrently:

```bash
pnpm dev
```

This will start:
- **Frontend**: http://localhost:3000
- **API Server**: http://localhost:3001

### Build for Production

```bash
pnpm build
```

### Start Production Server

```bash
pnpm start
```

## API Endpoints

### Objects

- `GET /api/objects` - Fetch all objects
- `POST /api/objects` - Create new object (multipart form data)
- `DELETE /api/objects/:id` - Delete an object

### Real-time Events (Socket.IO)

- `object:created` - Emitted when a new object is created
- `object:deleted` - Emitted when an object is deleted
- `object:updated` - Emitted when an object is updated

## Features

- Create objects with name, description, and image
- Upload images stored in Vercel Blob
- Delete objects with confirmation
- Real-time synchronization across all connected clients
- Connection status indicator
- Responsive design for all screen sizes
- Error handling and loading states
- Clean, maintainable code architecture

## Code Quality

- TypeScript strict mode enabled
- No code duplication - shared hooks and utilities
- Senior-level architecture with proper separation of concerns
- Comprehensive error handling
- Proper state management with React hooks
- Accessibility considerations with semantic HTML

## Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel project settings
3. Deploy directly from main branch

### Manual Deployment

1. Build the application: `pnpm build`
2. Deploy to your hosting platform
3. Ensure MongoDB and Vercel Blob are configured
4. Set all environment variables on the hosting platform

## Development Guidelines

- Use `console.log("...")` for debugging
- Follow existing component patterns
- Keep components small and focused
- Use TypeScript for type safety
- Test API endpoints with real data

## Troubleshooting

### Socket.IO Connection Issues
- Ensure API server is running on port 3001
- Check CORS configuration in API server
- Verify firewall allows WebSocket connections

### Image Upload Failures
- Verify `BLOB_READ_WRITE_TOKEN` is valid
- Check file size (max 5MB)
- Ensure file is a valid image format

### Database Errors
- Verify MongoDB URI is correct
- Check MongoDB Atlas network access settings
- Ensure database and collections exist

## License

MIT
