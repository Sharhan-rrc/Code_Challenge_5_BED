/**
 * Helmet.js Security Configuration for JSON API
 * 
 * Helmet.js helps secure Express apps by setting various HTTP headers.
 * This configuration is optimized for APIs that return JSON (not HTML).
 * 
 * Each option includes comments explaining WHY we chose that setting.
 */

import helmet from "helmet";

/**
 * Get Helmet configuration based on environment
 * - Development: Relaxed settings for easier testing
 * - Production: Strict settings for maximum security
 */
export const getHelmetConfig = () => {
  const isDevelopment = process.env.NODE_ENV === "development";

  if (isDevelopment) {
    return helmet({
      // WHY disabled in development? 
      // CSP (Content Security Policy) is designed for browsers rendering HTML.
      // Our API returns JSON, not HTML. CSP adds no security benefit for APIs.
      contentSecurityPolicy: false,

      // WHY disabled in development?
      // HSTS (HTTP Strict Transport Security) forces HTTPS.
      // In development with localhost, we use HTTP. We enable this in production.
      hsts: false,

      // WHY keep this enabled?
      // Removes X-Powered-By header that reveals we're using Express.
      // Attackers shouldn't know what technology stack we use.
      hidePoweredBy: true,

      // WHY keep this enabled?
      // Prevents browsers from guessing the MIME type of responses.
      // Stops attackers from tricking browsers into running files as different types.
      noSniff: true,
    });
  }

  // Production configuration - maximum security
  return helmet({
    // WHY disabled in production too?
    // Same reason as development: CSP is for HTML content, not JSON APIs.
    contentSecurityPolicy: false,

    // WHY enabled in production?
    // HSTS tells browsers to ALWAYS use HTTPS when communicating with our domain.
    // This prevents man-in-the-middle attacks where attackers downgrade to HTTP.
    // maxAge: 31536000 = 1 year in seconds
    // includeSubDomains: Apply to all subdomains
    // preload: Allow browsers to preload this security policy
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },

    // WHY enabled?
    // Hides X-Powered-By header. Reduces attackers' information about our stack.
    hidePoweredBy: true,

    // WHY enabled?
    // Prevents MIME type sniffing. Keeps data safe from type-confusion attacks.
    noSniff: true,

    // WHY enabled?
    // X-Frame-Options: deny prevents clickjacking attacks.
    // Stops other websites from embedding our API responses in frames.
    // (Even though APIs typically aren't embedded, it's good practice)
    frameguard: { action: "deny" },

    // WHY enabled?
    // Referrer-Policy: no-referrer prevents our domain from leaking in referer headers.
    // When users follow links FROM our API responses, don't tell the destination who they came from.
    referrerPolicy: { policy: "no-referrer" },
  });
};

// Export the configured Helmet middleware
// Usage: app.use(getHelmetConfig());