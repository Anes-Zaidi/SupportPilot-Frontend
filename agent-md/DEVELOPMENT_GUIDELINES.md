# AceKya AI - Development Guidelines

## 📋 Table of Contents

1. [Code Standards](#code-standards)
2. [Frontend Guidelines](#frontend-guidelines)
3. [Backend Guidelines](#backend-guidelines)
4. [Git Workflow](#git-workflow)
5. [Testing Standards](#testing-standards)
6. [Documentation Standards](#documentation-standards)
7. [Performance Guidelines](#performance-guidelines)
8. [Security Guidelines](#security-guidelines)

## 🎯 Code Standards

### General Principles
- **Readability First**: Code should be self-documenting and easy to understand
- **Consistency**: Follow established patterns throughout the codebase
- **Maintainability**: Write code that's easy to modify and extend
- **Performance**: Consider performance implications of your code
- **Security**: Always prioritize security in your implementations

### Naming Conventions
- **Files**: Use kebab-case for file names (`user-profile.tsx`)
- **Components**: Use PascalCase for React components (`UserProfile`)
- **Functions**: Use camelCase for functions (`getUserData`)
- **Constants**: Use UPPER_SNAKE_CASE for constants (`API_BASE_URL`)
- **Variables**: Use camelCase for variables (`userName`)

### Code Formatting
- **Indentation**: Use 2 spaces (no tabs)
- **Line Length**: Maximum 100 characters
- **Trailing Commas**: Use trailing commas in objects and arrays
- **Semicolons**: Always use semicolons in JavaScript/TypeScript
- **Quotes**: Use single quotes for strings, double quotes for JSX attributes

## 🎨 Frontend Guidelines

### React/Next.js Standards
```typescript
// ✅ Good - Functional component with proper typing
interface UserProfileProps {
  userId: string;
  onUpdate?: (user: User) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ 
  userId, 
  onUpdate 
}) => {
  // Component logic here
  return <div>User Profile</div>;
};

// ❌ Bad - Class component, no typing
class UserProfile extends React.Component {
  render() {
    return <div>User Profile</div>;
  }
}
```

### Component Structure
```typescript
// Standard component structure
import React from 'react';
import { motion } from 'framer-motion';

interface ComponentProps {
  // Props interface
}

export const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // 1. Hooks at the top
  const [state, setState] = useState();
  
  // 2. Event handlers
  const handleClick = () => {};
  
  // 3. Effects
  useEffect(() => {}, []);
  
  // 4. Render
  return (
    <motion.div>
      {/* Component JSX */}
    </motion.div>
  );
};
```

### Styling Guidelines
```typescript
// ✅ Good - Use Tailwind classes with proper organization
<div className="
  flex items-center justify-between 
  p-4 bg-white rounded-lg shadow-md
  hover:shadow-lg transition-shadow duration-200
">
  {/* Content */}
</div>

// ❌ Bad - Inline styles or mixed approaches
<div style={{ display: 'flex', padding: '16px' }} className="bg-white">
  {/* Content */}
</div>
```

### State Management
- **Local State**: Use `useState` for component-specific state
- **Global State**: Use React Context for shared state
- **Server State**: Use React Query or SWR for API data
- **Form State**: Use React Hook Form for complex forms

### Animation Guidelines
```typescript
// ✅ Good - Smooth, performant animations
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3, ease: "easeOut" }}
>
  {/* Content */}
</motion.div>

// ❌ Bad - Heavy animations that impact performance
<div className="animate-spin-slow">
  {/* Content */}
</div>
```

## 🔧 Backend Guidelines

### Python Standards
```python
# ✅ Good - Clear function with type hints
def get_user_by_id(user_id: str) -> Optional[User]:
    """Retrieve user by ID from database.
    
    Args:
        user_id: Unique identifier for the user
        
    Returns:
        User object if found, None otherwise
    """
    try:
        user = db.users.find_one({"_id": user_id})
        return User(**user) if user else None
    except Exception as e:
        logger.error(f"Error fetching user {user_id}: {e}")
        return None

# ❌ Bad - No type hints, poor error handling
def get_user(user_id):
    return db.users.find_one({"_id": user_id})
```

### FastAPI Standards
```python
# ✅ Good - Proper FastAPI endpoint
@router.get("/users/{user_id}", response_model=UserResponse)
async def get_user(
    user_id: str = Path(..., description="User ID"),
    current_user: User = Depends(get_current_user)
) -> UserResponse:
    """Get user by ID."""
    user = await user_service.get_by_id(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return UserResponse.from_orm(user)

# ❌ Bad - Missing validation and error handling
@app.get("/users/{user_id}")
def get_user(user_id):
    return {"user_id": user_id}
```

### Database Guidelines
- **Use ORMs**: Prefer SQLAlchemy or similar ORMs over raw SQL
- **Connection Pooling**: Implement proper connection management
- **Transactions**: Use transactions for multi-step operations
- **Indexing**: Create appropriate database indexes
- **Migrations**: Use Alembic for database schema changes

### Error Handling
```python
# ✅ Good - Comprehensive error handling
try:
    result = await process_data(data)
    return {"success": True, "data": result}
except ValidationError as e:
    logger.warning(f"Validation error: {e}")
    raise HTTPException(status_code=400, detail=str(e))
except DatabaseError as e:
    logger.error(f"Database error: {e}")
    raise HTTPException(status_code=500, detail="Internal server error")
except Exception as e:
    logger.error(f"Unexpected error: {e}")
    raise HTTPException(status_code=500, detail="Internal server error")
```

## 🔄 Git Workflow

### Branch Naming
- **Feature**: `feature/feature-name`
- **Bug Fix**: `bugfix/issue-description`
- **Hotfix**: `hotfix/critical-issue`
- **Release**: `release/version-number`

### Commit Messages
```
type(scope): description

feat(auth): add JWT token validation
fix(api): resolve user creation error
docs(readme): update installation instructions
style(components): improve button styling
refactor(services): simplify user service logic
test(auth): add authentication unit tests
```

### Pull Request Process
1. **Create Branch**: From main/master branch
2. **Develop Feature**: Implement changes with tests
3. **Create PR**: With clear description and checklist
4. **Code Review**: Address feedback and suggestions
5. **Merge**: After approval and CI/CD checks pass

### Commit Guidelines
- **Atomic Commits**: Each commit should represent one logical change
- **Clear Messages**: Use present tense and be descriptive
- **Reference Issues**: Link commits to relevant issues/tickets
- **Squash Commits**: Clean up commit history before merging

## 🧪 Testing Standards

### Frontend Testing
```typescript
// ✅ Good - Comprehensive component test
import { render, screen, fireEvent } from '@testing-library/react';
import { UserProfile } from './UserProfile';

describe('UserProfile', () => {
  it('renders user information correctly', () => {
    const mockUser = { name: 'John Doe', email: 'john@example.com' };
    render(<UserProfile user={mockUser} />);
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
  });

  it('calls onUpdate when edit button is clicked', () => {
    const mockOnUpdate = jest.fn();
    render(<UserProfile user={mockUser} onUpdate={mockOnUpdate} />);
    
    fireEvent.click(screen.getByText('Edit'));
    expect(mockOnUpdate).toHaveBeenCalledWith(mockUser);
  });
});
```

### Backend Testing
```python
# ✅ Good - Comprehensive service test
import pytest
from unittest.mock import Mock, patch
from app.services.user_service import UserService

class TestUserService:
    @pytest.fixture
    def user_service(self):
        return UserService()
    
    @pytest.fixture
    def mock_user(self):
        return {"id": "123", "name": "John Doe", "email": "john@example.com"}
    
    async def test_get_user_by_id_success(self, user_service, mock_user):
        with patch.object(user_service.db, 'find_one', return_value=mock_user):
            result = await user_service.get_by_id("123")
            assert result["name"] == "John Doe"
    
    async def test_get_user_by_id_not_found(self, user_service):
        with patch.object(user_service.db, 'find_one', return_value=None):
            result = await user_service.get_by_id("999")
            assert result is None
```

### Testing Coverage
- **Frontend**: Minimum 80% coverage
- **Backend**: Minimum 85% coverage
- **Critical Paths**: 100% coverage for authentication, payments, etc.
- **Integration Tests**: Test API endpoints and database operations

## 📚 Documentation Standards

### Code Documentation
```typescript
/**
 * Calculates the total price including tax and discounts
 * @param basePrice - The base price of the item
 * @param taxRate - The tax rate as a decimal (e.g., 0.08 for 8%)
 * @param discount - The discount amount to apply
 * @returns The final price after calculations
 */
export const calculateTotalPrice = (
  basePrice: number,
  taxRate: number,
  discount: number = 0
): number => {
  const priceAfterDiscount = basePrice - discount;
  const taxAmount = priceAfterDiscount * taxRate;
  return priceAfterDiscount + taxAmount;
};
```

### API Documentation
- **OpenAPI/Swagger**: Document all API endpoints
- **Request/Response Examples**: Provide clear examples
- **Error Codes**: Document all possible error responses
- **Authentication**: Explain authentication requirements

### README Files
- **Project Overview**: Clear description of what the project does
- **Installation**: Step-by-step setup instructions
- **Usage**: Examples of how to use the project
- **Contributing**: Guidelines for contributors
- **License**: Project license information

## ⚡ Performance Guidelines

### Frontend Performance
- **Code Splitting**: Use dynamic imports for large components
- **Image Optimization**: Use Next.js Image component
- **Bundle Analysis**: Monitor bundle size and optimize
- **Lazy Loading**: Implement lazy loading for non-critical components

### Backend Performance
- **Database Queries**: Optimize database queries and use indexes
- **Caching**: Implement Redis caching for frequently accessed data
- **Async Processing**: Use background tasks for heavy operations
- **Connection Pooling**: Manage database connections efficiently

### Monitoring
- **Performance Metrics**: Track response times and throughput
- **Error Rates**: Monitor error frequencies and types
- **Resource Usage**: Track CPU, memory, and database usage
- **User Experience**: Monitor Core Web Vitals

## 🔒 Security Guidelines

### Authentication & Authorization
- **JWT Security**: Use secure JWT implementation with proper expiration
- **Password Hashing**: Use bcrypt or similar for password storage
- **Rate Limiting**: Implement API rate limiting to prevent abuse
- **Input Validation**: Validate and sanitize all user inputs

### Data Protection
- **Encryption**: Encrypt sensitive data at rest and in transit
- **HTTPS**: Always use HTTPS in production
- **CORS**: Configure CORS properly for cross-origin requests
- **SQL Injection**: Use parameterized queries and ORMs

### Security Headers
```typescript
// Security headers configuration
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  }
];
```

## 🚀 Deployment Guidelines

### Environment Management
- **Environment Variables**: Use .env files for configuration
- **Secrets Management**: Never commit secrets to version control
- **Configuration**: Separate config for dev, staging, and production

### CI/CD Pipeline
- **Automated Testing**: Run tests on every commit
- **Code Quality**: Use linting and formatting tools
- **Security Scanning**: Scan for vulnerabilities
- **Deployment**: Automated deployment to staging/production

### Monitoring & Logging
- **Application Logs**: Structured logging with proper levels
- **Error Tracking**: Use tools like Sentry for error monitoring
- **Performance Monitoring**: Track application performance metrics
- **Health Checks**: Implement health check endpoints

---

*These guidelines ensure consistent, high-quality code across the project. Always refer to this document when developing new features or reviewing code.*
