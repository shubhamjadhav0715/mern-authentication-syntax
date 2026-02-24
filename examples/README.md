# JWT Token Example

This directory contains a complete working example of JWT token implementation.

## Files

- **jwt-example.js** - Complete JWT implementation with examples
- **package.json** - Dependencies for the example

## Installation

```bash
cd examples
npm install
```

## Running the Example

```bash
npm start
```

## What This Example Demonstrates

1. ✅ **Generating Access Tokens** - Short-lived tokens for API access
2. ✅ **Generating Refresh Tokens** - Long-lived tokens for getting new access tokens
3. ✅ **Token Verification** - Validating tokens and handling errors
4. ✅ **Token Decoding** - Inspecting token structure
5. ✅ **Expired Token Handling** - Detecting and handling expired tokens
6. ✅ **Invalid Token Handling** - Detecting malformed or tampered tokens
7. ✅ **Token Extraction** - Getting tokens from Authorization headers
8. ✅ **Token Refresh Flow** - Using refresh tokens to get new access tokens

## Expected Output

When you run the example, you'll see:

```
============================================================
JWT TOKEN EXAMPLE - COMPLETE DEMONSTRATION
============================================================

1. GENERATING TOKENS
------------------------------------------------------------
Access Token Generated:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Refresh Token Generated:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...


2. DECODED TOKEN STRUCTURE
------------------------------------------------------------
Access Token Structure:
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "sub": "507f1f77bcf86cd799439011",
    "email": "john.doe@example.com",
    "role": "admin",
    "iat": 1234567890,
    "exp": 1234568790,
    "iss": "mern-auth-app",
    "aud": "mern-app-users"
  },
  "signature": "..."
}


3. VERIFYING VALID TOKEN
------------------------------------------------------------
Verification Result:
{
  "valid": true,
  "expired": false,
  "decoded": {
    "sub": "507f1f77bcf86cd799439011",
    "email": "john.doe@example.com",
    "role": "admin",
    ...
  }
}


4. VERIFYING INVALID TOKEN
------------------------------------------------------------
Verification Result:
{
  "valid": false,
  "expired": false,
  "decoded": null,
  "error": "Invalid token"
}


5. EXPIRED TOKEN EXAMPLE
------------------------------------------------------------
Verification Result:
{
  "valid": false,
  "expired": true,
  "decoded": null,
  "error": "Token has expired"
}


6. EXTRACTING TOKEN FROM HEADER
------------------------------------------------------------
Authorization Header: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Extracted Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...


7. TOKEN REFRESH FLOW
------------------------------------------------------------
New Access Token Generated:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Message: Access token refreshed successfully

============================================================
EXAMPLE COMPLETED
============================================================
```

## Using in Your Application

You can import and use these functions in your Express.js application:

```javascript
const {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  extractTokenFromHeader
} = require('./jwt-example');

// In your login route
app.post('/login', async (req, res) => {
  // ... validate credentials ...
  
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  
  res.json({ accessToken, refreshToken });
});

// In your authentication middleware
function authenticateToken(req, res, next) {
  const token = extractTokenFromHeader(req.headers.authorization);
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const result = verifyAccessToken(token);
  
  if (!result.valid) {
    return res.status(401).json({ error: result.error });
  }
  
  req.user = result.decoded;
  next();
}
```

## Security Notes

⚠️ **IMPORTANT**: This is an example for learning purposes. In production:

1. **Never hardcode secrets** - Use environment variables
2. **Use strong secrets** - Minimum 256 bits of randomness
3. **Use HTTPS** - Always transmit tokens over secure connections
4. **Store refresh tokens securely** - Use HTTP-only cookies or secure storage
5. **Implement token rotation** - Rotate refresh tokens on use
6. **Add token blacklisting** - For logout functionality
7. **Monitor token usage** - Detect suspicious patterns

## Learn More

- [JWT.io](https://jwt.io) - Decode and verify JWT tokens
- [jsonwebtoken npm package](https://www.npmjs.com/package/jsonwebtoken)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
