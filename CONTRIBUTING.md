# 🤝 Contributing Guide

Thank you for contributing to the Multi-Tenant SaaS Platform!

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm 8+
- MySQL (via XAMPP or standalone)
- Git

### Setup Development Environment

1. **Fork and Clone**
   ```bash
   git clone <your-fork-url>
   cd test\ task
   ```

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

3. **Configure Environment**
   ```bash
   # Backend
   cp apps/backend/.env.example apps/backend/.env
   # Edit apps/backend/.env with your database credentials
   
   # Frontend
   cp apps/frontend/.env.example apps/frontend/.env
   # Edit if needed (default should work)
   ```

4. **Setup Database**
   ```bash
   # Run migrations
   pnpm db:migrate
   
   # Seed database
   pnpm db:seed
   ```

5. **Start Development Servers**
   ```bash
   # Both frontend and backend
   pnpm dev
   
   # Or individually
   pnpm dev:backend
   pnpm dev:frontend
   ```

## 📁 Project Structure

```
test task/
├── apps/
│   ├── backend/          # Express API
│   │   ├── prisma/       # Database schema
│   │   └── src/          # Source code
│   └── frontend/         # React app
│       └── src/          # Source code
├── packages/
│   └── shared/           # Shared code
│       └── src/
│           ├── types/
│           ├── constants/
│           ├── validators/
│           └── utils/
└── docs/                 # Documentation
```

## 🔧 Development Workflow

### 1. Create a Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### Branch Naming Convention:
- `feature/` - New features
- `fix/` - Bug fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation updates
- `test/` - Test additions/updates

### 2. Make Your Changes

#### Code Style
- Use TypeScript strict mode
- Follow existing code patterns
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

#### Shared Package
If you're adding code that's used by both frontend and backend:
```bash
# Add to packages/shared/src/
# Example: new types, validators, constants
```

### 3. Test Your Changes

#### Backend Testing
```bash
cd apps/backend

# Run the server
pnpm dev

# Test API endpoints
curl http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@acme.test","password":"123"}'
```

#### Frontend Testing
```bash
cd apps/frontend

# Run the app
pnpm dev

# Open browser: http://localhost:5173
# Test login with: admin@acme.test / 123
```

### 4. Commit Your Changes

#### Commit Message Format:
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```bash
git commit -m "feat(auth): add password reset functionality"
git commit -m "fix(tenant): resolve data isolation bug"
git commit -m "docs(readme): update installation instructions"
```

### 5. Push and Create Pull Request
```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub/GitLab.

## 📝 Code Guidelines

### TypeScript
```typescript
// ✅ Good
interface User {
  id: string;
  email: string;
  role: UserRole;
}

function createUser(data: CreateUserInput): Promise<User> {
  // Implementation
}

// ❌ Avoid
function createUser(data: any): any {
  // Implementation
}
```

### React Components
```typescript
// ✅ Good - Functional component with TypeScript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
```

### API Routes
```typescript
// ✅ Good - Proper error handling
router.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    sendSuccess(res, 200, 'Login successful', result);
  } catch (error) {
    next(error);
  }
});
```

## 🗄️ Database Changes

### Creating Migrations
```bash
cd apps/backend

# Create a new migration
pnpm prisma migrate dev --name your_migration_name

# Example
pnpm prisma migrate dev --name add_user_avatar
```

### Updating Seed Data
Edit `apps/backend/prisma/seed.ts` and run:
```bash
pnpm db:seed
```

## 🧪 Testing

### Unit Tests (TODO)
```bash
pnpm test
```

### API Testing
Use the Swagger documentation:
```
http://localhost:3000/api-docs
```

## 🐛 Debugging

### Backend Debug
```typescript
// Use logger
import { logger } from './utils/logger';

logger.info('User logged in', { userId: user.id });
logger.error('Login failed', { error });
```

### Frontend Debug
```typescript
// Use console in development
if (import.meta.env.DEV) {
  console.log('Debug:', data);
}
```

## 🔒 Security

### Never Commit:
- ❌ `.env` files with real credentials
- ❌ Private keys or certificates
- ❌ Database dumps with real data
- ❌ API keys or secrets

### Always:
- ✅ Use environment variables
- ✅ Validate user input
- ✅ Sanitize data before database queries
- ✅ Use prepared statements (Prisma does this)
- ✅ Check authorization before operations

## 📚 Resources

### Documentation
- [README.md](./README.md) - Project overview
- [Prisma Docs](https://www.prisma.io/docs)
- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)

### API Documentation
- Swagger UI: http://localhost:3000/api-docs
- Health Check: http://localhost:3000/health

## 🤔 Questions?

If you have questions:
1. Check existing documentation
2. Search existing issues
3. Ask in team chat
4. Create a new issue

## 🎉 Thank You!

Your contributions make this project better!

---

**Happy Coding! 🚀**
