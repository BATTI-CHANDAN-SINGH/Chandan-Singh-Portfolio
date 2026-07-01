# Frontend Application

Next.js 16 frontend application for the unified workspace. This is the main user-facing application with responsive UI and real-time features.

## Features

- **Modern UI**: Built with React 19 and Next.js App Router
- **State Management**: Zustand for lightweight state management
- **Type Safe**: Full TypeScript support
- **Component Organization**: Organized by feature (dashboard, chat, projects, calendar)
- **API Integration**: Services layer for backend communication
- **Custom Hooks**: Reusable logic through custom React hooks

## Directory Structure

```
frontend/src/
├── app/                    # Next.js App Router configuration
├── components/             # React components
│   ├── common/            # Reusable components (Button, Card, etc.)
│   ├── dashboard/         # Dashboard feature components
│   ├── chat/              # Chat feature components
│   ├── projects/          # Projects feature components
│   └── calendar/          # Calendar feature components
├── pages/                  # Page-specific logic
├── hooks/                  # Custom React hooks
├── services/               # API client services
├── store/                  # Zustand store definitions
├── context/                # React Context providers
├── lib/                    # Utility libraries
├── utils/                  # Helper functions
├── styles/                 # Global stylesheets
└── types/                  # TypeScript type definitions
```

## Getting Started

### Development

```bash
cd frontend
pnpm install
pnpm dev
```

The application will be available at `http://localhost:3000`

### Build & Production

```bash
pnpm build
pnpm start
```

## API Integration

Services are located in `src/services/`. Example:

```typescript
// src/services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
});

export const authService = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout')
};
```

## State Management

Using Zustand for simple state management:

```typescript
// src/store/authStore.ts
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user })
}));
```

## Component Best Practices

1. Keep components small and focused
2. Use custom hooks to extract logic
3. Type all props with TypeScript
4. Organize related components in feature folders
5. Use the services layer for API calls

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3002
```

## Build Configuration

The frontend uses:
- **Next.js 16**: React framework with server components
- **TypeScript**: Type safety
- **Turbo**: Build orchestration
- **ESLint**: Code quality

## Dependencies

- `next`: ^16.2.0 - React framework
- `react`: ^19.2.0 - UI library
- `react-dom`: ^19.2.0 - React DOM utilities
- `axios`: ^1.6.0 - HTTP client
- `zustand`: ^4.4.0 - State management

## Scripts

```bash
pnpm dev           # Start development server
pnpm build         # Build for production
pnpm start         # Start production server
pnpm lint          # Run ESLint
pnpm check-types   # Check TypeScript types
```

## Troubleshooting

### Port already in use
```bash
pnpm dev -- -p 3001
```

### Clear Next.js cache
```bash
rm -rf .next
pnpm dev
```

### Type errors
```bash
pnpm check-types
```

## Contributing

1. Follow the component organization structure
2. Write TypeScript for all new code
3. Use custom hooks for reusable logic
4. Test components in different screen sizes
5. Ensure accessibility (WCAG 2.1 AA)

## Related Services

- **Backend**: Gateway API at `backend/gateway-service`
- **Chat**: Real-time chat via `backend/chat-service`
- **Authentication**: Auth flow via `backend/auth-service`
- **AI Agent**: Powered by `ai-services/agent-service`

---

For more information, see the [CoDev Unified Developer Workspace README](../README.md)
