# Design — Authentication Module

## Component Architecture (Feature-Driven)

### File Structure

```
src/
└── features/
    ├── auth/
    │   ├── types/
    │   │   └── index.ts            # AuthResponse, LoginCredentials
    │   ├── context/
    │   │   └── AuthContext.tsx      # Lightweight global state for JWT
    │   ├── hooks/
    │   │   └── useAuth.ts          # Abstracts fetch logic & JWT management
    │   └── components/
    │       ├── LoginForm.tsx        # SRP: render & validate login
    │       └── RegisterForm.tsx     # SRP: render & validate registration
    └── dashboard/
        └── Dashboard.tsx            # Lazy-loaded via React.lazy + Suspense
```

### Component Responsibilities

| Component       | Responsibility |
|-----------------|----------------|
| `LoginForm`     | Collect email/password, validate in real-time, call `useAuth.login()` |
| `RegisterForm`  | Collect name/email/password, validate, call `useAuth.register()` |
| `Dashboard`     | Protected page, displays user info from `/api/user` |
| `AuthContext`   | Provides JWT state & actions to entire tree |
| `useAuth`       | Exposes `login()`, `register()`, `logout()`, `user`, `isAuthenticated` |

## Data Flow

```
[LoginForm] ──credentials──> [useAuth.login()]
                                    │
                                    ▼
                              POST /api/login
                                    │
                                    ▼
                              AuthResponse { token, user }
                                    │
                                    ▼
                          AuthContext stores token
                          (localStorage/sessionStorage)
                                    │
                                    ▼
                          Redirect to /dashboard
```

### Route Guard Logic

```
[Route Guard]
    │
    ├── Token in storage? ──Yes──> Render <Dashboard />
    │
    └── No ──> Redirect to /login
```

## Type Contracts

```ts
// src/features/auth/types/index.ts

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}
```

## State Management

- JWT persisted in `localStorage` (tab-independent) or `sessionStorage` (tab-scoped).
- `AuthContext` wraps the app tree, exposes:
  - `token: string | null`
  - `user: User | null`
  - `isAuthenticated: boolean`
  - `login(creds)`, `register(creds)`, `logout()`
- On mount, context hydrates from storage and validates token via `GET /api/user`.

## API Integration

| Method | Endpoint          | Hook Method       | Description          |
|--------|-------------------|-------------------|----------------------|
| POST   | `/api/register`   | `register()`      | Create new account   |
| POST   | `/api/login`      | `login()`         | Authenticate user    |
| GET    | `/api/user`       | (on mount)        | Validate token       |

All authenticated requests include header: `Authorization: Bearer <token>`.

## Styling Approach

- **Framework:** Tailwind v4 utility classes.
- **Breakpoints:** Mobile-first (sm → md → lg).
- **Theme:** Custom design tokens for brand consistency.

## Security Considerations

- Passwords are masked (`type="password"`).
- JWT never exposed in logs or error messages.
- Protected routes check token presence on every navigation.
- Token expiry handled gracefully (redirect to login on 401).
