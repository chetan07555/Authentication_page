# Cookie-Based Authentication Implementation

## Overview
The authentication system now uses HTTP-only cookies to store JWT tokens instead of localStorage. This provides better security against XSS attacks.

## Backend Changes

### 1. Dependencies
- Added `cookie-parser` package for handling cookies

### 2. Server Configuration (`server.js`)
- Imported and configured `cookie-parser` middleware
- CORS already configured with `credentials: true` to allow cookies

### 3. Authentication Controller (`usercontroller.js`)
- **Login**: Now sets `accessToken` and `refreshToken` as HTTP-only cookies
  - Cookies are secure in production (HTTPS only)
  - `sameSite: 'lax'` for CSRF protection
  - Access token expires in 10 days
  - Refresh token expires in 30 days
- **Logout**: Clears both cookies using `res.clearCookie()`

### 4. Middleware (`isAuthenticated.js`)
- Updated to read token from `req.cookies.accessToken` instead of Authorization header
- No longer requires Bearer token format

## Frontend Changes

### 1. Axios Configuration (`lib/axios.js`)
- Created centralized axios instance with:
  - Base URL: `http://localhost:5000`
  - `withCredentials: true` - Automatically sends cookies with every request
  - Default Content-Type header

### 2. Updated Components
All components now use the configured axios instance:
- `Login.jsx` - Removed localStorage token storage
- `Signup.jsx` - Uses centralized axios
- `Navbar.jsx` - Removed localStorage usage from logout
- `Verify.jsx` - Uses centralized axios
- `ForgotPassword.jsx` - Uses centralized axios
- `VerifyOTP.jsx` - Uses centralized axios

### 3. API Calls
- Simplified all API calls to use relative paths (e.g., `/user/login`)
- No need to manually add `withCredentials` to each request
- Tokens are automatically included in cookies

## Security Benefits

1. **HTTP-Only Cookies**: JavaScript cannot access tokens, preventing XSS attacks
2. **Secure Flag**: In production, cookies only sent over HTTPS
3. **SameSite**: Prevents CSRF attacks
4. **No localStorage**: Tokens not exposed to client-side scripts

## Testing

To test the implementation:
1. Start backend: `cd backend && npm start`
2. Start frontend: `cd frontend && npm run dev`
3. Test signup → login flow
4. Check browser DevTools → Application → Cookies to see tokens
5. Verify logout clears cookies
6. Test protected routes with authentication

## Important Notes

- Cookies are automatically sent with every request to `localhost:5000`
- For production, update the baseURL in `lib/axios.js` to your production API URL
- Ensure backend CORS `origin` matches your frontend URL in production
- Set `NODE_ENV=production` for secure cookies in production
