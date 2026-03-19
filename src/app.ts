/**
 * Express Application Setup
 * 
 * This file configures the Express app with:
 * - Security middleware (Helmet.js)
 * - CORS configuration
 * - Swagger documentation
 * - Request parsing
 * - API routes
 * 
 * The order of middleware matters! Each middleware processes the request
 * in order before passing it to the next one.
 */

import express, { Express } from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";

// Load environment variables from .env file FIRST
// This must happen before any code that uses process.env
dotenv.config();

// Import configuration
import { getHelmetConfig } from "./config/helmetConfig";
import { getCorsConfig } from "./config/corsConfig";
import { generateSwaggerSpec } from "./config/swaggerConfig";

// Import routes
import resourceRoutes from "./api/v1/routes/resourceRoutes";

// Create Express app
const app: Express = express();

/**
 * MIDDLEWARE ORDER IS IMPORTANT!
 * 
 * Each middleware is applied in order:
 * 1. Security headers (Helmet.js)
 * 2. CORS
 * 3. Body parsing
 * 4. Swagger documentation
 * 5. Routes
 * 
 * Think of it like a security checkpoint - you check for security first,
 * then allow requests, then process them.
 */

// ========== SECURITY MIDDLEWARE ==========

// Apply Helmet.js for security headers
// This must come early to protect all responses
app.use(getHelmetConfig());

// Apply CORS configuration
// Allows/blocks cross-origin requests based on environment
app.use(getCorsConfig());

// ========== BODY PARSING MIDDLEWARE ==========

// Parse incoming JSON request bodies
// Limit to 10MB to prevent large upload attacks
app.use(express.json({ limit: "10mb" }));

// Parse URL-encoded form data
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// ========== DOCUMENTATION ==========

// Setup Swagger UI at /api-docs
// This serves interactive API documentation
const specs = generateSwaggerSpec();
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs, {
  // Customize Swagger UI appearance
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
  },
}));

// ========== API ROUTES ==========

// Mount all resource routes under /api/v1 prefix
// Example: GET /api/v1/resources becomes /api/v1/health, /api/v1/resources, etc.
app.use("/api/v1", resourceRoutes);

// ========== 404 HANDLER ==========

// Catch all undefined routes and return 404
app.use((req, res) => {
  res.status(404).json({
    message: "Endpoint not found",
    path: req.path,
    method: req.method,
  });
});

export default app;