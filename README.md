# TaskFlow - Modern Task Management Application

A beautiful, full-stack task management application built with Next.js frontend and Node.js/Express backend, featuring JWT authentication, CRUD operations, stunning animations, and responsive design.

![TaskFlow Banner](https://via.placeholder.com/800x400/667eea/ffffff?text=TaskFlow+-+Streamline+Your+Productivity)

## ✨ Key Features

### 🎨 **Beautiful Modern UI**
- **Glass Morphism Design**: Frosted glass cards with backdrop blur effects
- **Gradient Animations**: Smooth color transitions and animated backgrounds
- **Micro-interactions**: Hover effects, scale transforms, and loading animations
- **Responsive Layout**: Mobile-first design that works on all devices
- **Dark/Light Themes**: Elegant color schemes with gradient accents

### 🔐 **Secure Authentication System**
- **JWT-based Authentication**: Secure token-based login system
- **Password Security**: bcrypt hashing with salt rounds
- **Protected Routes**: Dashboard accessible only after authentication
- **Form Validation**: Client and server-side input validation
- **Session Management**: Automatic token refresh and logout

### 📋 **Advanced Task Management**
- **Full CRUD Operations**: Create, Read, Update, Delete tasks
- **Real-time Search**: Instant task filtering as you type
- **Status Filtering**: Filter by completed, pending, or all tasks
- **Progress Tracking**: Visual progress bars and completion statistics
- **Task Details**: Title, description, timestamps, and status indicators

### 👤 **User Profile Management**
- **Profile Viewing**: Display user information and statistics
- **Profile Editing**: Update name and personal information
- **Account Statistics**: Member since date and task counts
- **Avatar System**: Personalized user avatars with initials

## 🛠 Technology Stack

### Frontend Technologies
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom animations
- **State Management**: React Hooks and Context
- **HTTP Client**: Native Fetch API with error handling
- **Form Handling**: Custom validation with real-time feedback

### Backend Technologies
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for consistent development
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens (access + refresh)
- **Validation**: Zod schema validation
- **Security**: bcrypt password hashing, CORS enabled

### Development Tools
- **Package Manager**: npm/yarn
- **Code Quality**: ESLint, Prettier
- **Database Tools**: Prisma Studio, migrations
- **API Testing**: Postman collection included
- **Version Control**: Git with conventional commits

## 🚀 Quick Start Guide

### Prerequisites
- Node.js 18 or higher
- PostgreSQL database (local or cloud)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone <repository-url>
cd taskflow-app
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Configure your environment variables
DATABASE_URL="postgresql://username:password@localhost:5432/taskflow"
ACCESS_TOKEN_SECRET="your-super-secret-access-token-key"
REFRESH_TOKEN_SECRET="your-super-secret-refresh-token-key"
PORT=3000

# Generate Prisma client and setup database
npx prisma generate
npx prisma db push

# Start the backend server
npm run dev
```

### 3. Frontend Setup
```bash
# Open new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm run dev
```

### 4. Access the Application
- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **API Documentation**: Import the Postman collection

## 📱 Application Functionality

### 🔑 Authentication Flow
1. **Registration**: New users create accounts with name, email, and password
2. **Login**: Existing users authenticate with email and password
3. **Token Management**: JWT tokens stored securely in localStorage
4. **Auto-redirect**: Authenticated users redirected to dashboard
5. **Logout**: Secure token cleanup and redirect to login

### 📋 Task Management Features
1. **Create Tasks**: Add new tasks with title and optional description
2. **View Tasks**: See all tasks in a beautiful card layout
3. **Edit Tasks**: Update task details inline or in modal
4. **Complete Tasks**: Mark tasks as done with animated checkboxes
5. **Delete Tasks**: Remove tasks with confirmation dialog
6. **Search Tasks**: Real-time search through task titles and descriptions
7. **Filter Tasks**: Show all, completed, or pending tasks
8. **Progress Tracking**: Visual progress bar showing completion percentage

### 👤 Profile Management
1. **View Profile**: Display user information and account details
2. **Edit Profile**: Update name and personal information
3. **Account Stats**: Show member since date and task statistics
4. **Avatar Display**: Personalized avatars with user initials

### 🎨 UI/UX Features
1. **Responsive Design**: Works perfectly on mobile, tablet, and desktop
2. **Loading States**: Beautiful spinners and skeleton screens
3. **Error Handling**: User-friendly error messages and validation
4. **Animations**: Smooth transitions, hover effects, and micro-interactions
5. **Glass Morphism**: Modern frosted glass design elements
6. **Gradient Themes**: Beautiful color schemes throughout the app

## 🔧 API Endpoints

### Authentication Endpoints
```http
POST /v1/api/user/register    # Register new user
POST /v1/api/user/login       # Login user
GET  /v1/api/user/profile     # Get user profile (protected)
PUT  /v1/api/user/profile     # Update user profile (protected)
```

### Task Management Endpoints
```http
GET    /v1/api/tasks          # Get all user tasks (protected)
POST   /v1/api/tasks          # Create new task (protected)
PUT    /v1/api/tasks/:id      # Update task (protected)
DELETE /v1/api/tasks/:id      # Delete task (protected)
```

### Request/Response Examples

#### Register User
```json
POST /v1/api/user/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}

Response:
{
  "success": true,
  "data": {
    "user": { "id": 1, "name": "John Doe", "email": "john@example.com" },
    "accessToken": "jwt-token-here",
    "refreshToken": "refresh-token-here"
  },
  "message": "User registered successfully"
}
```

#### Create Task
```json
POST /v1/api/tasks
Authorization: Bearer <access-token>
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API docs"
}

Response:
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API docs",
    "completed": false,
    "userId": 1,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Task created successfully"
}
```

## 🔒 Security Implementation

### Password Security
- **bcrypt Hashing**: Passwords hashed with salt rounds
- **No Plain Text**: Passwords never stored in plain text
- **Secure Validation**: Strong password requirements

### JWT Authentication
- **Access Tokens**: Short-lived tokens for API requests
- **Refresh Tokens**: Long-lived tokens for session renewal
- **Secure Storage**: Tokens stored in localStorage with validation
- **Auto-expiry**: Tokens automatically expire for security

### Input Validation
- **Zod Schemas**: Server-side validation for all inputs
- **Client Validation**: Real-time form validation
- **SQL Injection Prevention**: Prisma ORM prevents SQL injection
- **XSS Protection**: Input sanitization and validation

### API Security
- **CORS Configuration**: Proper cross-origin resource sharing
- **Error Handling**: Sanitized error responses
- **Rate Limiting**: Protection against abuse (ready for implementation)
- **HTTPS Ready**: SSL/TLS encryption support

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradients (#3B82F6 to #1D4ED8)
- **Secondary**: Purple gradients (#8B5CF6 to #7C3AED)
- **Accent**: Pink gradients (#EC4899 to #BE185D)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Error**: Red (#EF4444)

### Typography
- **Font Family**: System fonts for optimal performance
- **Font Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- **Font Sizes**: Responsive scale from 12px to 48px
- **Line Heights**: Optimized for readability

### Animations
- **Duration**: 300ms for most transitions
- **Easing**: Ease-out for natural movement
- **Hover Effects**: Scale transforms and shadow changes
- **Loading States**: Smooth spinners and skeleton screens

## 📊 Performance Optimizations

### Frontend Optimizations
- **Code Splitting**: Automatic route-based splitting
- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: Next.js automatic image optimization
- **Bundle Analysis**: Optimized bundle sizes
- **Caching**: Browser caching for static assets

### Backend Optimizations
- **Database Indexing**: Optimized queries with proper indexes
- **Connection Pooling**: Efficient database connections
- **Response Compression**: Gzip compression enabled
- **Error Handling**: Efficient error processing
- **Validation Caching**: Optimized schema validation

## 🚀 Deployment Guide

### Frontend Deployment (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
cd frontend
vercel --prod
```

### Backend Deployment (Railway/Heroku)
```bash
# Set environment variables
DATABASE_URL=your-production-db-url
ACCESS_TOKEN_SECRET=your-production-secret
REFRESH_TOKEN_SECRET=your-production-refresh-secret

# Deploy with your preferred platform
```

### Database Deployment
- **Neon**: Serverless PostgreSQL (recommended)
- **Supabase**: Open source Firebase alternative
- **Railway**: Simple PostgreSQL hosting
- **AWS RDS**: Enterprise-grade database hosting

## 🧪 Testing Strategy

### Frontend Testing
- **Unit Tests**: Component testing with Jest
- **Integration Tests**: API integration testing
- **E2E Tests**: End-to-end user flow testing
- **Accessibility Tests**: WCAG compliance testing

### Backend Testing
- **Unit Tests**: Controller and service testing
- **Integration Tests**: API endpoint testing
- **Database Tests**: Repository layer testing
- **Security Tests**: Authentication and authorization

## 📈 Future Enhancements

### Planned Features
- **Real-time Updates**: WebSocket integration for live updates
- **Team Collaboration**: Multi-user task sharing
- **File Attachments**: Upload files to tasks
- **Due Dates**: Task deadline management
- **Categories**: Task organization with tags
- **Notifications**: Email and push notifications
- **Mobile App**: React Native mobile application
- **Offline Support**: PWA with offline capabilities

### Technical Improvements
- **Caching Layer**: Redis for improved performance
- **Rate Limiting**: API abuse prevention
- **Monitoring**: Application performance monitoring
- **Logging**: Comprehensive logging system
- **Testing**: Increased test coverage
- **Documentation**: Interactive API documentation

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Write tests for new features
- Update documentation
- Follow conventional commit messages
- Ensure responsive design

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Frontend Developer Intern Assignment**

This project demonstrates:
- ✅ Modern full-stack development skills
- ✅ Security best practices implementation
- ✅ Scalable architecture design
- ✅ Beautiful UI/UX with animations
- ✅ Production-ready code quality
- ✅ Comprehensive documentation
- ✅ API design and integration
- ✅ Database design and optimization

---

**Built with ❤️ using Next.js, TypeScript, and modern web technologies**

*Ready for production deployment and further enhancement*