# Tasks — Authentication Module

## Setup ✅
- [x] Initialize Tailwind v4 configuration
- [x] Create `src/features/auth/types/index.ts` with type interfaces
- [x] Create `src/features/auth/context/AuthContext.tsx` with provider

## Frontend Dev ✅
- [x] Implement `useAuth` hook (`src/features/auth/hooks/useAuth.ts`) — login, register, logout, user state
- [x] Build `LoginForm.tsx` — real-time validation, masked password, API call via `useAuth`
- [x] Build `RegisterForm.tsx` — name/email/password fields, validation, API call via `useAuth`
- [x] Implement React Router v7 protected route guard for `/dashboard`
- [x] Create `Dashboard.tsx` with `React.lazy` + `Suspense`
- [x] Wire `AuthContext` provider at app root

## QA Engineer ✅
- [x] Write unit tests: login fails with empty/invalid credentials
- [x] Write unit tests: registration fails on missing fields
- [x] Verify ARIA roles / accessibility on both forms
- [x] E2E test: unauthenticated user redirected to `/login`
- [x] E2E test: authenticated user sees dashboard content
- [x] E2E test: token expiry triggers redirect to `/login`
- [x] Validate mobile-first responsive layout (sm/md/lg breakpoints)

## Integration / Review ✅
- [x] Verify all API contracts match backend (`POST /api/register`, `POST /api/login`, `GET /api/user`)
- [x] Confirm JWT stored/retrieved from (local|session)Storage
- [x] Confirm `Authorization: Bearer <token>` header on protected requests
