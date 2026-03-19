/**
 * CORS (Cross-Origin Resource Sharing) Configuration
 * 
 * CORS controls which websites can access our API.
 * Think of it as a bouncer who only lets certain people through the door.
 * 
 * Each option includes comments explaining WHY we chose that setting.
 */

import cors from "cors";

/**
 * Get CORS configuration based on environment
 * - Development: Allow any origin for easy testing
 * - Production: Only allow origins from environment variables
 */
export const getCorsConfig = () => {
  const isDevelopment = process.env.NODE_ENV === "development";

  if (isDevelopment) {
    // In development, allow requests from ANY origin
    // WHY? Makes testing easier - you can test from different ports, Postman, etc.
    // NEVER use this in production!
    return cors({
      origin: true, // Allow all origins
      credentials: true, // Allow cookies/auth headers
      methods: ["GET", "POST", "PUT", "DELETE"], // Allow these HTTP methods
      allowedHeaders: ["Content-Type", "Authorization"], // Allow these request headers
    });
  }

  // Production configuration - strict security
  // Parse comma-separated origins from environment variable
  // Example: ALLOWED_ORIGINS=https://app.example.com,https://web.example.com
  const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",").map(origin => origin.trim()) || [];

  return cors({
    // WHY strict origin checking?
    // Only the origins we explicitly trust can access our API.
    // This prevents unauthorized websites from making requests to our API.
    // Example: Only "https://app.example.com" can access, not "https://attacker.com"
    origin: allowedOrigins,

    // WHY allow credentials?
    // Some authentication methods use cookies or need access to auth headers.
    // This ensures authenticated requests work properly.
    credentials: true,

    // WHY these HTTP methods?
    // GET: Read resources
    // POST: Create resources
    // PUT: Update resources
    // DELETE: Remove resources
    // These cover all CRUD operations
    methods: ["GET", "POST", "PUT", "DELETE"],

    // WHY allow these headers?
    // Content-Type: Tells the server what format the data is (JSON, etc.)
    // Authorization: Contains authentication tokens
    // These are needed for the API to function properly
    allowedHeaders: ["Content-Type", "Authorization"],

    // WHY set maxAge?
    // maxAge: 86400 = 24 hours in seconds
    // Browser can cache the CORS preflight response for this long.
    // Reduces unnecessary preflight requests, improves performance.
    maxAge: 86400,

    // WHY expose certain headers?
    // Allows frontend JavaScript to read these response headers
    // Useful if you return pagination info or custom headers
    exposedHeaders: ["X-Total-Count", "X-Page-Number"],
  });
};

// Export the configured CORS middleware
// Usage: app.use(getCorsConfig());