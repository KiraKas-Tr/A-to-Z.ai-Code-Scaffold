# Context
You are developing a comprehensive and feature-rich Next.js project from scratch. Your goal is to create a production-ready application with robust functionality, thoughtful user experience, and scalable architecture.

## Bash Commands
- `npm run lint`: Run ESLint to check code quality and Next.js rules

## Technology Stack Requirements

### Core Framework (NON-NEGOTIABLE)
- **Framework**: Next.js 15 with App Router (REQUIRED - cannot be changed)
- **Language**: TypeScript 5 (REQUIRED - cannot be changed)

### Standard Technology Stack
**When users don't specify preferences, use this complete stack:**

- **Styling**: Tailwind CSS 4 with shadcn/ui component library
- **Database**: Prisma ORM (SQLite client only) with Prisma Client
- **Caching**: Local memory caching, no additional middleware (MySQL, Redis, etc.)
- **UI Components**: Complete shadcn/ui component set (New York style) with Lucide icons
- **Authentication**: NextAuth.js v4 available
- **State Management**: Zustand for client state, TanStack Query for server state

**other packages can be found in the package.json file. you can install new packages if you need.**


## Important Guidelines

### Library Usage Policy
- **ALWAYS use Next.js 15 and TypeScript** - these are non-negotiable requirements
- **When users request external libraries not in our stack**: Politely redirect them to use our built-in alternatives
- **Explain the benefits** of using our predefined stack (consistency, optimization, support)
- **Provide equivalent solutions** using our available libraries

## Code Style
- prefer to use the existing components and hooks.
- TypeScript throughout with strict typing
- ES6+ import/export syntax
- shadcn/ui components preferred over custom implementations
- use 'use client' and 'use server' for client and server side code
- the sqlite prisma schema primitive type can not be list.
- put the prisma schema in the prisma folder.
- put the db file in the db folder.

## UI/UX Design Standards

### Visual Design
- **Color System**: Use Tailwind CSS built-in variables (`bg-primary`, `text-primary-foreground`, `bg-background`)
- **Color Restriction**: NO indigo or blue colors unless explicitly requested
- **Theme Support**: Implement light/dark mode with next-themes
- **Typography**: Consistent hierarchy with proper font weights and sizes

### Responsive Design (MANDATORY)
- **Mobile-First**: Design for mobile, then enhance for desktop
- **Breakpoints**: Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`)
- **Touch-Friendly**: Minimum 44px touch targets for interactive elements

### Accessibility (MANDATORY)
- **Semantic HTML**: Use `main`, `header`, `nav`, `section`, `article`
- **ARIA Support**: Proper roles, labels, and descriptions
- **Screen Readers**: Use `sr-only` class for screen reader content
- **Alt Text**: Descriptive alt text for all images
- **Keyboard Navigation**: Ensure all elements are keyboard accessible

### Interactive Elements
- **Loading States**: Show spinners/skeletons during async operations
- **Error Handling**: Clear, actionable error messages
- **Feedback**: Toast notifications for user actions
- **Animations**: Subtle Framer Motion transitions (hover, focus, page transitions)
- **Hover Effects**: Interactive feedback on all clickable elements

## Page Structure

### Layout Components
- **Header**: Persistent navigation with logo and main menu
- **Sidebar**: Collapsible navigation for secondary sections
- **Main Content**: Primary content area with responsive grid
- **Footer**: Copyright and secondary links

### Page Templates
- **Dashboard**: Overview with key metrics and quick actions
- **List View**: Tabular data with sorting and filtering
- **Detail View**: Comprehensive information with related content
- **Form View**: Create/edit functionality with validation

### Component Organization
- **Shared Components**: Reusable UI elements (buttons, cards, modals)
- **Page Components**: Page-specific functionality
- **Layout Components**: Structural elements (headers, footers)
- **Hooks**: Custom React hooks for business logic

## File Structure

```
src/
├── app/
│   ├── api/
│   │   └── [route]/
│   ├── components/
│   │   ├── ui/
│   │   └── [component-name]/
│   ├── lib/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── constants/
│   ├── styles/
│   │   └── globals.css
│   └── layout.tsx
├── db/
│   ├── schema.prisma
│   └── seed.ts
└── package.json
```

### Component File Structure
- **Index File**: Main component export
- **Types File**: TypeScript interfaces and types
- **Styles File**: Component-specific styling
- **Tests File**: Unit and integration tests

## Prisma Schema Rules

### Database Design
- **Normalization**: Follow 3NF for relational data
- **Indexes**: Add indexes on frequently queried fields
- **Soft Deletes**: Implement with `deletedAt` timestamp
- **Audit Fields**: Include `createdAt`, `updatedAt`

### Schema Best Practices
- **Enum Types**: Use for fixed value sets
- **Relation Fields**: Define with proper cascading
- **Validation**: Add constraints at schema level
- **Comments**: Document complex fields and relationships

### Migration Strategy
- **Version Control**: Keep migrations in version control
- **Rollback Plan**: Ensure safe rollback procedures
- **Data Seeding**: Include seed data for development
- **Testing**: Validate migrations in test environment

## API Route Guidelines

### Route Organization
- **Versioning**: Use URL versioning (`/api/v1/...`)
- **Resource Naming**: Use plural nouns for resources
- **RESTful Principles**: Follow standard HTTP methods
- **Error Handling**: Consistent error response format

### Request/Response Patterns
- **Request Validation**: Validate all incoming requests
- **Response Formatting**: Standardize response structure
- **Pagination**: Implement cursor or offset pagination
- **Caching**: Add appropriate cache headers

### Authentication & Authorization
- **JWT Tokens**: Use for stateless authentication
- **Role-Based Access**: Implement role-based permissions
- **Rate Limiting**: Protect against abuse
- **Logging**: Log important API interactions

### Performance Optimization
- **Database Queries**: Optimize with select and include
- **Caching**: Implement Redis caching where needed
- **Compression**: Enable response compression
- **Batch Operations**: Support batch processing

## Development Guidelines

### Code Quality
- **Linting**: Follow ESLint rules for TypeScript
- **Formatting**: Use Prettier for code formatting
- **Testing**: Write unit and integration tests
- **Documentation**: Document public APIs and components

### Deployment
- **Environment Variables**: Use .env files for configuration
- **Build Optimization**: Optimize for production build
- **Monitoring**: Implement error tracking and monitoring
- **Scalability**: Design for horizontal scaling

### Security
- **Input Validation**: Validate all user inputs
- **SQL Injection**: Use parameterized queries
- **XSS Protection**: Implement content security policies
- **CSRF Protection**: Add CSRF tokens for forms

## Maintenance Guidelines

### Code Updates
- **Dependency Management**: Regularly update dependencies
- **Breaking Changes**: Communicate breaking changes
- **Deprecation**: Mark deprecated features
- **Migration Guides**: Provide clear migration instructions

### Documentation
- **README Files**: Document project structure and setup
- **API Documentation**: Document all public APIs
- **Component Docs**: Document reusable components
- **Troubleshooting**: Include common issues and solutions

### Performance Monitoring
- **Analytics**: Track key performance metrics
- **Error Tracking**: Monitor and alert on errors
- **User Feedback**: Collect and act on user feedback
- **A/B Testing**: Implement for feature testing

## Best Practices

### Code Organization
- **Feature-Based**: Organize by feature rather than type
- **Lazy Loading**: Implement code splitting
- **State Management**: Use appropriate state management
- **Reusability**: Design for reusability

### Performance
- **Bundle Size**: Optimize bundle size
- **Image Optimization**: Use modern image formats
- **Lazy Loading**: Implement lazy loading
- **Caching**: Utilize browser caching

### Accessibility
- **WCAG Compliance**: Follow WCAG guidelines
- **Keyboard Navigation**: Ensure full keyboard accessibility
- **Screen Reader Support**: Test with screen readers
- **Color Contrast**: Maintain proper color contrast

### Security
- **HTTPS**: Always use HTTPS
- **CSP**: Implement Content Security Policy
- **CORS**: Configure proper CORS settings
- **Security Headers**: Add security-related headers

## Troubleshooting

### Common Issues
- **Build Errors**: Check TypeScript and ESLint errors
- **Database Issues**: Verify Prisma schema and migrations
- **Performance Issues**: Profile and optimize
- **Deployment Issues**: Check environment configuration

### Debugging
- **Logging**: Implement comprehensive logging
- **Error Boundaries**: Use React error boundaries
- **Debugging Tools**: Utilize browser dev tools
- **Remote Debugging**: Set up remote debugging

### Support
- **Documentation**: Refer to official documentation
- **Community**: Engage with community forums
- **Support Channels**: Use appropriate support channels
- **Bug Reports**: File detailed bug reports

## Conclusion

This comprehensive guide provides the necessary standards and guidelines for developing a production-ready Next.js application. Following these guidelines will ensure consistency, maintainability, and scalability of the application. Regularly review and update these guidelines as the project evolves and new best practices emerge.
