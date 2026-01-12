# Hearsay File Uploader Project

A web application for uploading and managing digital evidence files with extraction capabilities for mobile devices and social media platforms.

## Technologies Used

- **Next.js 16.1.1** - React framework with App Router and Turbopack
- **React 19.2.3** - Frontend library with hooks and context API
- **TypeScript** - Type safety and enhanced development experience
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Jest & React Testing Library** - Testing framework and utilities
- **Prisma** - Database ORM (configured for SQLite)
- **Node.js** - Runtime environment

## Project Structure

```
hearsay-uploader-project/
├── app/
│   ├── api/                    # API routes
│   ├── components/             # React components
│   │   ├── common/            # Reusable components
│   │   └── wizard/            # Upload wizard components
│   ├── files/                 # Files listing page
│   ├── login/                 # Authentication page
│   ├── upload/                # Upload page
│   └── __tests__/             # Page-level tests
├── context/                   # React Context providers
├── lib/                       # Utility functions and configurations
├── middleware.ts              # Next.js middleware for route protection
├── public/                    # Static assets
└── prisma/                    # Database schema and migrations
```

## Features

- **Authentication System** - Protected routes with login/logout
- **File Upload Wizard** - Multi-step upload process
- **Device Extraction** - iPhone and Android device support (simulated extraction)
- **Social Media Integration** - Platform-specific extraction workflows (simulated extraction)
- **File Management** - Upload, view, and organize evidence files
- **Responsive Design** - Mobile and desktop compatibility
- **Testing Suite** - Comprehensive test coverage

### Upload Functionality Notes

- **File Upload**: Real file upload functionality is available only when selecting the "Upload files" option
- **Device Extraction**: iPhone and Android extraction processes are simulated (no actual device connection required)
- **Social Media Extraction**: Social platform extractions are simulated workflows for demonstration purposes

## Installation & Setup

### Prerequisites

- Node.js 20.19+ (tested with Node.js 22+)
- npm, yarn, pnpm, or bun

### 📦 Project Installation

```bash
git clone <repository-url>
cd hearsay-uploader-project
npm install
```

### 🗄️ Database Configuration (Prisma + SQLite)

This project uses Prisma + SQLite to persist metadata of uploaded files.

#### 1️⃣ Create .env file

In the project root, create a `.env` file with the following content:

```bash
DATABASE_URL="file:./prisma/dev.db"
```

#### 2️⃣ Run Prisma migrations

This will create the SQLite database and necessary tables:

```bash
npx prisma migrate dev --name init
```

After this step:
- The `prisma/dev.db` file will be created
- The `UploadedFile` table will be ready

#### 3️⃣ (Optional) View the database

You can open Prisma Studio to inspect the data:

```bash
npx prisma studio
```

### ▶️ Run the application locally

```bash
npm run dev
```

The app will be available at: **http://localhost:3000**

**Default login credentials:**
- Email: `test@test.com`
- Password: `123456`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm test` - Run test suite
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

## Testing

Run the test suite:
```bash
npm test
```

Current test coverage includes:
- Authentication flow
- Upload wizard workflow
- Component rendering
- User interactions
- Error handling

## Areas for Future Enhancement

### Enhanced Testing Strategy
- **Component Testing**: Individual component unit tests with comprehensive prop testing
- **Integration Testing**: Full user journey testing across multiple components
- **E2E Testing**: Browser automation testing with Playwright or Cypress
- **Performance Testing**: Load testing and bundle size optimization
- **Accessibility Testing**: Automated a11y testing integration

### Advanced State Management
- **Global State Solution**: Consider Redux Toolkit or Zustand for complex state scenarios
- **Server State Management**: Implement React Query for API state caching and synchronization
- **Form State Management**: Enhanced form validation with libraries like React Hook Form
- **Persistent State**: Local storage integration for user preferences

### Asset Optimization & Management
- **Image Optimization**: Implement Next.js Image component with automatic WebP conversion
- **Asset Pipeline**: Automated image compression and format optimization
- **CDN Integration**: Asset delivery through content distribution networks
- **Lazy Loading**: Progressive loading strategies for large files
- **Fallback Systems**: Graceful degradation for missing or failed assets

### Enhanced TypeScript Implementation
- **Strict Type Configuration**: Enable strict mode and additional compiler checks
- **Advanced Type Patterns**: Implement discriminated unions and conditional types
- **API Type Safety**: End-to-end type safety with tools like tRPC
- **Runtime Type Validation**: Integration with Zod or similar validation libraries

### Accessibility & UX Improvements
- **ARIA Implementation**: Comprehensive ARIA labels and landmark regions
- **Keyboard Navigation**: Full keyboard accessibility with focus management
- **Screen Reader Support**: Enhanced semantic HTML and assistive technology compatibility
- **Color Contrast**: WCAG 2.1 AA compliant color schemes
- **Responsive Design**: Enhanced mobile and tablet optimization
- **Loading States**: Skeleton screens and progressive disclosure

### Security & Performance Enhancements
- **File Upload Security**: Virus scanning and file type validation
- **Rate Limiting**: API protection against abuse
- **Authentication Enhancement**: Multi-factor authentication and session management
- **Bundle Optimization**: Code splitting and tree shaking improvements
- **Monitoring**: Error tracking and performance monitoring integration

### Developer Experience
- **Storybook Integration**: Component documentation and visual testing
- **Pre-commit Hooks**: Automated code quality checks
- **CI/CD Pipeline**: Automated testing and deployment workflows
- **Documentation**: Comprehensive API documentation and code comments
- **Code Generation**: Automated boilerplate generation for common patterns
