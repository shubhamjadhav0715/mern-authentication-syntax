// ============================================
// JWT TOKEN IMPLEMENTATION EXAMPLE
// ============================================

const jwt = require('jsonwebtoken');

// ============================================
// 1. CONFIGURATION
// ============================================

const JWT_SECRET = 'your-super-secret-key-keep-it-safe-min-256-bits';
const JWT_REFRESH_SECRET = 'your-refresh-token-secret-key-different-from-access';
const ACCESS_TOKEN_EXPIRY = '15m';  // 15 minutes
const REFRESH_TOKEN_EXPIRY = '7d';  // 7 days

// ============================================
// 2. GENERATE ACCESS TOKEN
// ============================================

function generateAccessToken(user) {
  const payload = {
    sub: user._id,                    // Subject (user ID)
    email: user.email,                // User email
    role: user.role || 'user',        // User role
    iat: Math.floor(Date.now() / 1000) // Issued at (optional, added automatically)
  };

  const options = {
    expiresIn: ACCESS_TOKEN_EXPIRY,   // Token expires in 15 minutes
    issuer: 'mern-auth-app',          // Who issued the token
    audience: 'mern-app-users'        // Who can use this token
  };

  const token = jwt.sign(payload, JWT_SECRET, options);
  return token;
}

// ============================================
// 3. GENERATE REFRESH TOKEN
// ============================================

function generateRefreshToken(user) {
  const payload = {
    sub: user._id,
    tokenType: 'refresh'
  };

  const options = {
    expiresIn: REFRESH_TOKEN_EXPIRY,  // Token expires in 7 days
    issuer: 'mern-auth-app'
  };

  const token = jwt.sign(payload, JWT_REFRESH_SECRET, options);
  return token;
}

// ============================================
// 4. VERIFY ACCESS TOKEN
// ============================================

function verifyAccessToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      issuer: 'mern-auth-app',
      audience: 'mern-app-users'
    });
    
    return {
      valid: true,
      expired: false,
      decoded: decoded
    };
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return {
        valid: false,
        expired: true,
        decoded: null,
        error: 'Token has expired'
      };
    }
    
    if (error.name === 'JsonWebTokenError') {
      return {
        valid: false,
        expired: false,
        decoded: null,
        error: 'Invalid token'
      };
    }
    
    return {
      valid: false,
      expired: false,
      decoded: null,
      error: error.message
    };
  }
}

// ============================================
// 5. VERIFY REFRESH TOKEN
// ============================================

function verifyRefreshToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_REFRESH_SECRET, {
      issuer: 'mern-auth-app'
    });
    
    return {
      valid: true,
      expired: false,
      decoded: decoded
    };
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return {
        valid: false,
        expired: true,
        decoded: null,
        error: 'Refresh token has expired'
      };
    }
    
    return {
      valid: false,
      expired: false,
      decoded: null,
      error: error.message
    };
  }
}

// ============================================
// 6. DECODE TOKEN WITHOUT VERIFICATION
// ============================================

function decodeToken(token) {
  // Decode without verifying (useful for debugging)
  // WARNING: Don't use this for authentication!
  const decoded = jwt.decode(token, { complete: true });
  return decoded;
}

// ============================================
// 7. EXAMPLE USAGE
// ============================================

// Sample user object
const sampleUser = {
  _id: '507f1f77bcf86cd799439011',
  email: 'john.doe@example.com',
  name: 'John Doe',
  role: 'admin'
};

console.log('='.repeat(60));
console.log('JWT TOKEN EXAMPLE - COMPLETE DEMONSTRATION');
console.log('='.repeat(60));

// Generate tokens
console.log('\n1. GENERATING TOKENS');
console.log('-'.repeat(60));
const accessToken = generateAccessToken(sampleUser);
const refreshToken = generateRefreshToken(sampleUser);

console.log('Access Token Generated:');
console.log(accessToken);
console.log('\nRefresh Token Generated:');
console.log(refreshToken);

// Decode tokens to see structure
console.log('\n\n2. DECODED TOKEN STRUCTURE');
console.log('-'.repeat(60));
const decodedAccess = decodeToken(accessToken);
console.log('Access Token Structure:');
console.log(JSON.stringify(decodedAccess, null, 2));

// Verify valid token
console.log('\n\n3. VERIFYING VALID TOKEN');
console.log('-'.repeat(60));
const validResult = verifyAccessToken(accessToken);
console.log('Verification Result:');
console.log(JSON.stringify(validResult, null, 2));

// Verify invalid token
console.log('\n\n4. VERIFYING INVALID TOKEN');
console.log('-'.repeat(60));
const invalidToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalid.signature';
const invalidResult = verifyAccessToken(invalidToken);
console.log('Verification Result:');
console.log(JSON.stringify(invalidResult, null, 2));

// Verify expired token (simulated)
console.log('\n\n5. EXPIRED TOKEN EXAMPLE');
console.log('-'.repeat(60));
const expiredToken = jwt.sign(
  { sub: sampleUser._id, email: sampleUser.email },
  JWT_SECRET,
  { expiresIn: '0s' } // Expires immediately
);
// Wait a moment for it to expire
setTimeout(() => {
  const expiredResult = verifyAccessToken(expiredToken);
  console.log('Verification Result:');
  console.log(JSON.stringify(expiredResult, null, 2));
}, 100);

// ============================================
// 8. EXTRACT TOKEN FROM AUTHORIZATION HEADER
// ============================================

function extractTokenFromHeader(authHeader) {
  // Authorization header format: "Bearer <token>"
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  return authHeader.substring(7); // Remove "Bearer " prefix
}

// Example
console.log('\n\n6. EXTRACTING TOKEN FROM HEADER');
console.log('-'.repeat(60));
const authHeader = `Bearer ${accessToken}`;
const extractedToken = extractTokenFromHeader(authHeader);
console.log('Authorization Header:', authHeader.substring(0, 50) + '...');
console.log('Extracted Token:', extractedToken.substring(0, 50) + '...');

// ============================================
// 9. REFRESH TOKEN FLOW
// ============================================

function refreshAccessToken(refreshToken) {
  // Verify refresh token
  const result = verifyRefreshToken(refreshToken);
  
  if (!result.valid) {
    throw new Error(result.error);
  }
  
  // In real app, fetch user from database using result.decoded.sub
  const user = {
    _id: result.decoded.sub,
    email: 'john.doe@example.com',
    role: 'admin'
  };
  
  // Generate new access token
  const newAccessToken = generateAccessToken(user);
  
  return {
    accessToken: newAccessToken,
    message: 'Access token refreshed successfully'
  };
}

console.log('\n\n7. TOKEN REFRESH FLOW');
console.log('-'.repeat(60));
try {
  const refreshResult = refreshAccessToken(refreshToken);
  console.log('New Access Token Generated:');
  console.log(refreshResult.accessToken.substring(0, 50) + '...');
  console.log('Message:', refreshResult.message);
} catch (error) {
  console.log('Error:', error.message);
}

console.log('\n' + '='.repeat(60));
console.log('EXAMPLE COMPLETED');
console.log('='.repeat(60) + '\n');

// ============================================
// 10. EXPORT FUNCTIONS FOR USE IN APP
// ============================================

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  decodeToken,
  extractTokenFromHeader,
  refreshAccessToken
};
