# Test SIA Demo

A modern full-stack web application built with Next.js, React, PostgreSQL, TypeScript, and Docker.

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL 15
- **ORM**: Drizzle ORM
- **Containerization**: Docker & Docker Compose
- **Code Quality**: ESLint, Prettier
- **Development**: Hot reload, TypeScript strict mode

## Features

- 🚀 Modern Next.js 14 with App Router
- 💾 PostgreSQL database with Drizzle ORM
- 🐳 Full Docker containerization
- 🎨 Responsive design with Tailwind CSS
- 🔒 Type-safe database queries
- 📱 API routes for backend functionality
- 🛠️ Development and production environments
- 🔍 Database administration with Adminer

## Getting Started

### Prerequisites

- Node.js 18+ (for local development)
- Docker and Docker Compose (recommended)
- Git

### Option 1: Docker Development (Recommended)

1. **Clone and setup**:
   ```bash
   git clone <repository-url>
   cd test-sia-demo
   cp .env.example .env
   ```

2. **Start the database**:
   ```bash
   docker-compose -f docker-compose.dev.yml up -d
   ```

3. **Install dependencies and run**:
   ```bash
   npm install
   npm run dev
   ```

4. **Access the application**:
   - App: http://localhost:3000
   - Database Admin: http://localhost:8080 (adminer)

### Option 2: Full Docker Production

1. **Build and run everything**:
   ```bash
   docker-compose up -d
   ```

2. **Access the application**:
   - App: http://localhost:3000
   - Database Admin: http://localhost:8080

### Option 3: Local Development

1. **Setup PostgreSQL locally** (or use Docker for just the DB)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your database connection string
   ```

4. **Run database migrations**:
   ```bash
   npm run db:generate
   npm run db:migrate
   ```

5. **Start development server**:
   ```bash
   npm run dev
   ```

## Project Structure

```
├── src/
│   ├── app/                 # Next.js 14 App Router
│   │   ├── api/            # API routes
│   │   ├── users/          # User pages
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # Reusable UI components
│   ├── db/                 # Database schema and connection
│   └── lib/                # Utility functions and actions
├── drizzle/               # Database migrations
├── docker-compose.yml     # Production Docker setup
├── docker-compose.dev.yml # Development Docker setup
├── Dockerfile            # Application container
├── drizzle.config.ts     # Drizzle ORM configuration
└── init.sql             # Database initialization
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Apply database migrations
- `npm run db:studio` - Open Drizzle Studio

## Database

The application uses PostgreSQL with Drizzle ORM for type-safe database operations. The database includes:

- **Users table**: Basic user information
- **Posts table**: User-generated content
- **Relations**: Properly defined relationships between entities

### Database Access

- **Adminer**: http://localhost:8080
  - Server: `db` (or `localhost` if running locally)
  - Username: `postgres`
  - Password: `password`
  - Database: `test_sia_demo`

## API Endpoints

- `GET /api/health` - Health check endpoint
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
POSTGRES_URL="postgresql://username:password@localhost:5432/test_sia_demo"
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=test_sia_demo
```

## Docker Commands

```bash
# Development with database only
docker-compose -f docker-compose.dev.yml up -d

# Full production setup
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild containers
docker-compose build --no-cache
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.