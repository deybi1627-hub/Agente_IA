# SPEC — Authentication System

## Problem
Users cannot register, log in, or access the protected area of the system.

## Goal
Implement a secure JWT-based authentication system to manage access to a private Dashboard.

## Scope

### Functional Requirements
- **Registration Form** — captures Name, Email, Password.
- **Login Form** — validates credentials; on success stores JWT token.
- **Dashboard** — protected route; redirects to Login if no valid JWT.
- **Post-Auth Redirect** — automatic navigation to Dashboard after successful authentication.

### Non-Functional / QA Criteria
- Real-time form validation.
- Masked password fields.
- Test emails must use `@gmail.com` domain for DB consistency.
- Mobile-first UI with Tailwind v4.

### Architecture (Feature-Driven)
All auth logic lives under `src/features/auth/` and dashboard under `src/features/dashboard/`.

```
src/features/auth/components/LoginForm.tsx
src/features/auth/components/RegisterForm.tsx
src/features/auth/hooks/useAuth.ts
src/features/dashboard/Dashboard.tsx    (React.lazy + Suspense)
```

### Type Contracts
```ts
AuthResponse      { token: string; user: { id: number; name: string; email: string } }
LoginCredentials  { email: string; password: string }
```

### State Management
JWT stored in `localStorage` / `sessionStorage`, managed by a lightweight React Context.

### API Dependencies (Backend)
| Method | Endpoint          | Auth Required |
|--------|-------------------|---------------|
| POST   | `/api/register`   | No            |
| POST   | `/api/login`      | No            |
| GET    | `/api/user`       | Bearer Token  |

## Deliverables
1. Auth types in `src/features/auth/types/index.ts`
2. `useAuth` hook for API communication
3. `LoginForm`, `RegisterForm` UI components (Tailwind v4, responsive)
4. Protected route guard (`/dashboard`) via React Router v7
5. Lazy-loaded `Dashboard.tsx`
6. Unit tests for login failure scenarios
7. E2E redirect flow coverage
8. ARIA accessibility compliance on forms
