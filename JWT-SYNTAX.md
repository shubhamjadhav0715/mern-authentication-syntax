# JWT Token Syntax Reference

## JWT Structure

A JWT token consists of **three parts** separated by dots (`.`):

```
HEADER.PAYLOAD.SIGNATURE
```

### Complete JWT Token Example

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyNDI2MjJ9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

---

## Part 1: HEADER

### Syntax (JSON)
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

### Base64URL Encoded
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
```

### Fields
- **`alg`** (Algorithm) - Signing algorithm used
  - `HS256` - HMAC SHA-256 (symmetric)
  - `HS384` - HMAC SHA-384
  - `HS512` - HMAC SHA-512
  - `RS256` - RSA SHA-256 (asymmetric)
  - `RS384` - RSA SHA-384
  - `RS512` - RSA SHA-512
  - `ES256` - ECDSA SHA-256
  - `ES384` - ECDSA SHA-384
  - `ES512` - ECDSA SHA-512
  - `none` - No signature (NOT RECOMMENDED)

- **`typ`** (Type) - Token type, always "JWT"

### Additional Optional Header Fields
```json
{
  "alg": "HS256",
  "typ": "JWT",
  "kid": "key-id-123",        // Key ID
  "cty": "JWT"                // Content Type
}
```

---

## Part 2: PAYLOAD (Claims)

### Syntax (JSON)
```json
{
  "sub": "1234567890",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "admin",
  "iat": 1516239022,
  "exp": 1516242622
}
```

### Base64URL Encoded
```
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyNDI2MjJ9
```

---

## Registered Claims (Standard)

### 1. **`iss`** (Issuer)
```json
{
  "iss": "https://auth.example.com"
}
```
- Who created and signed the token
- String or URI

### 2. **`sub`** (Subject)
```json
{
  "sub": "user123"
}
```
- Identifies the subject of the token (usually user ID)
- Must be unique
- String

### 3. **`aud`** (Audience)
```json
{
  "aud": "https://api.example.com"
}
```
or
```json
{
  "aud": ["https://api.example.com", "https://app.example.com"]
}
```
- Who the token is intended for
- String or array of strings

### 4. **`exp`** (Expiration Time)
```json
{
  "exp": 1516242622
}
```
- When the token expires
- Unix timestamp (seconds since epoch)
- Token invalid after this time

### 5. **`nbf`** (Not Before)
```json
{
  "nbf": 1516239022
}
```
- Token not valid before this time
- Unix timestamp
- Token invalid before this time

### 6. **`iat`** (Issued At)
```json
{
  "iat": 1516239022
}
```
- When the token was created
- Unix timestamp

### 7. **`jti`** (JWT ID)
```json
{
  "jti": "unique-token-id-abc123"
}
```
- Unique identifier for the token
- Prevents replay attacks
- String

---

## Public Claims

Defined in [IANA JWT Registry](https://www.iana.org/assignments/jwt/jwt.xhtml)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "email_verified": true,
  "phone_number": "+1234567890",
  "address": {
    "street": "123 Main St",
    "city": "New York"
  }
}
```

---

## Private Claims (Custom)

Application-specific claims

```json
{
  "userId": "507f1f77bcf86cd799439011",
  "role": "admin",
  "permissions": ["read", "write", "delete"],
  "department": "Engineering",
  "isActive": true,
  "loginCount": 42
}
```

---

## Complete Payload Examples

### Example 1: Basic User Token
```json
{
  "sub": "user123",
  "name": "John Doe",
  "email": "john@example.com",
  "iat": 1516239022,
  "exp": 1516242622
}
```

### Example 2: Admin Token with Roles
```json
{
  "sub": "admin456",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "role": "admin",
  "permissions": ["read", "write", "delete", "manage_users"],
  "iat": 1516239022,
  "exp": 1516242622,
  "iss": "https://auth.myapp.com",
  "aud": "https://api.myapp.com"
}
```

### Example 3: Refresh Token
```json
{
  "sub": "user123",
  "tokenType": "refresh",
  "jti": "refresh-token-abc123",
  "iat": 1516239022,
  "exp": 1516844822
}
```

### Example 4: OAuth Token
```json
{
  "sub": "user123",
  "name": "John Doe",
  "email": "john@example.com",
  "email_verified": true,
  "picture": "https://example.com/avatar.jpg",
  "iss": "https://accounts.google.com",
  "aud": "client-id-123.apps.googleusercontent.com",
  "iat": 1516239022,
  "exp": 1516242622,
  "azp": "client-id-123.apps.googleusercontent.com"
}
```

### Example 5: Microservices Token
```json
{
  "sub": "service-account-789",
  "name": "Payment Service",
  "scope": "payments:read payments:write",
  "iss": "https://auth.company.com",
  "aud": ["https://api.company.com", "https://internal.company.com"],
  "iat": 1516239022,
  "exp": 1516242622,
  "jti": "service-token-xyz789"
}
```

---

## Part 3: SIGNATURE

### Syntax

```
HMACSHA256(
  base64UrlEncode(header) + "." + base64UrlEncode(payload),
  secret
)
```

### Example with HS256
```javascript
// Pseudocode
const encodedHeader = base64UrlEncode(header);
const encodedPayload = base64UrlEncode(payload);
const signature = HMACSHA256(
  encodedHeader + "." + encodedPayload,
  "your-256-bit-secret"
);
```

### Result
```
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

---

## Complete JWT Examples

### Example 1: Simple JWT
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

**Decoded:**
```json
// Header
{
  "alg": "HS256",
  "typ": "JWT"
}

// Payload
{
  "sub": "1234567890",
  "name": "John Doe",
  "iat": 1516239022
}
```

### Example 2: Access Token (15 min expiry)
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJlbWFpbCI6ImpvaG5AZXhhbXBsZS5jb20iLCJyb2xlIjoidXNlciIsImlhdCI6MTcwOTI4MDAwMCwiZXhwIjoxNzA5MjgwOTAwLCJpc3MiOiJtZXJuLWF1dGgtYXBwIiwiYXVkIjoibWVybi1hcHAtdXNlcnMifQ.signature
```

**Decoded:**
```json
// Header
{
  "alg": "HS256",
  "typ": "JWT"
}

// Payload
{
  "sub": "507f1f77bcf86cd799439011",
  "email": "john@example.com",
  "role": "user",
  "iat": 1709280000,
  "exp": 1709280900,  // 15 minutes later
  "iss": "mern-auth-app",
  "aud": "mern-app-users"
}
```

### Example 3: Refresh Token (7 days expiry)
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJ0b2tlblR5cGUiOiJyZWZyZXNoIiwiaWF0IjoxNzA5MjgwMDAwLCJleHAiOjE3MDk4ODQ4MDAsImlzcyI6Im1lcm4tYXV0aC1hcHAifQ.signature
```

**Decoded:**
```json
// Header
{
  "alg": "HS256",
  "typ": "JWT"
}

// Payload
{
  "sub": "507f1f77bcf86cd799439011",
  "tokenType": "refresh",
  "iat": 1709280000,
  "exp": 1709884800,  // 7 days later
  "iss": "mern-auth-app"
}
```

---

## Authorization Header Syntax

### Bearer Token Format
```
Authorization: Bearer <token>
```

### Example
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

---

## Time Format (Unix Timestamp)

### Current Time
```javascript
const now = Math.floor(Date.now() / 1000);  // 1709280000
```

### Expiration Times
```javascript
// 15 minutes from now
const exp15min = Math.floor(Date.now() / 1000) + (15 * 60);

// 1 hour from now
const exp1hour = Math.floor(Date.now() / 1000) + (60 * 60);

// 1 day from now
const exp1day = Math.floor(Date.now() / 1000) + (24 * 60 * 60);

// 7 days from now
const exp7days = Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60);

// 30 days from now
const exp30days = Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60);
```

---

## Common Expiration Patterns

| Duration | Seconds | Use Case |
|----------|---------|----------|
| 5 minutes | 300 | Very sensitive operations |
| 15 minutes | 900 | Access tokens (recommended) |
| 30 minutes | 1800 | Access tokens (moderate) |
| 1 hour | 3600 | Access tokens (relaxed) |
| 1 day | 86400 | Remember me tokens |
| 7 days | 604800 | Refresh tokens (recommended) |
| 30 days | 2592000 | Refresh tokens (extended) |
| 90 days | 7776000 | Long-term refresh tokens |

---

## Node.js Code Syntax

### Generate Token
```javascript
const jwt = require('jsonwebtoken');

const token = jwt.sign(
  {
    sub: "user123",
    email: "john@example.com",
    role: "admin"
  },
  "your-secret-key",
  {
    expiresIn: "15m",
    issuer: "mern-auth-app",
    audience: "mern-app-users"
  }
);
```

### Verify Token
```javascript
try {
  const decoded = jwt.verify(token, "your-secret-key", {
    issuer: "mern-auth-app",
    audience: "mern-app-users"
  });
  console.log(decoded);
} catch (error) {
  console.error("Invalid token:", error.message);
}
```

### Decode Without Verification
```javascript
const decoded = jwt.decode(token, { complete: true });
console.log(decoded.header);   // Header
console.log(decoded.payload);  // Payload
console.log(decoded.signature); // Signature
```

---

## Express.js Middleware Syntax

```javascript
function authenticateToken(req, res, next) {
  // Extract token from header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  // Verify token
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    
    req.user = decoded;
    next();
  });
}

// Usage
app.get('/protected', authenticateToken, (req, res) => {
  res.json({ message: 'Protected data', user: req.user });
});
```

---

## Error Types

### TokenExpiredError
```json
{
  "name": "TokenExpiredError",
  "message": "jwt expired",
  "expiredAt": "2024-03-01T12:00:00.000Z"
}
```

### JsonWebTokenError
```json
{
  "name": "JsonWebTokenError",
  "message": "invalid token"
}
```

### NotBeforeError
```json
{
  "name": "NotBeforeError",
  "message": "jwt not active",
  "date": "2024-03-01T12:00:00.000Z"
}
```

---

## Best Practices

### ✅ DO
- Use strong secrets (minimum 256 bits)
- Set short expiration for access tokens (15 min)
- Use refresh tokens for long sessions
- Always use HTTPS
- Store tokens securely
- Validate all claims
- Use standard claims when possible

### ❌ DON'T
- Store sensitive data in payload (it's not encrypted!)
- Use weak secrets
- Set long expiration for access tokens
- Store tokens in localStorage (XSS risk)
- Ignore token expiration
- Use algorithm "none"
- Hardcode secrets in code

---

## Testing JWT Tokens

### Online Tools
- [jwt.io](https://jwt.io) - Decode, verify, and generate JWT
- [jwt-decoder.com](https://www.jwt-decoder.com) - Simple decoder

### Command Line (Node.js)
```javascript
// decode.js
const jwt = require('jsonwebtoken');
const token = process.argv[2];
console.log(jwt.decode(token, { complete: true }));
```

```bash
node decode.js eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────────────┐
│                    JWT QUICK REFERENCE                  │
├─────────────────────────────────────────────────────────┤
│ Structure:  HEADER.PAYLOAD.SIGNATURE                    │
│                                                         │
│ Header:     { "alg": "HS256", "typ": "JWT" }           │
│                                                         │
│ Payload:    { "sub": "user123",                        │
│               "iat": 1516239022,                       │
│               "exp": 1516242622 }                      │
│                                                         │
│ Signature:  HMACSHA256(header.payload, secret)         │
│                                                         │
│ Usage:      Authorization: Bearer <token>              │
│                                                         │
│ Generate:   jwt.sign(payload, secret, options)         │
│ Verify:     jwt.verify(token, secret, options)         │
│ Decode:     jwt.decode(token)                          │
└─────────────────────────────────────────────────────────┘
```

---

## Additional Resources

- [RFC 7519 - JWT Specification](https://tools.ietf.org/html/rfc7519)
- [RFC 8725 - JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [IANA JWT Registry](https://www.iana.org/assignments/jwt/jwt.xhtml)
- [jsonwebtoken npm package](https://www.npmjs.com/package/jsonwebtoken)
