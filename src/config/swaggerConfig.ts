/**
 * Swagger/OpenAPI Configuration
 * 
 * This file configures Swagger to automatically generate interactive API documentation.
 * The documentation is built from JSDoc comments in your route files.
 */

// @ts-ignore
import swaggerJsdoc from "swagger-jsdoc";

/**
 * Swagger configuration options
 * 
 * This object tells Swagger how to build the API documentation.
 * It includes metadata about the API and where to find the documentation comments.
 */
const swaggerOptions = {
  definition: {
    // OpenAPI version
    openapi: "3.0.0",

    // API metadata (shown at top of Swagger UI)
    info: {
      title: "Resource Library API",
      version: "1.0.0",
      description:
        "API for managing educational resources with documentation and security",
      contact: {
        name: "API Support",
      },
    },

    // Where the API is running
    // The frontend uses this as the base URL for all API requests in Swagger UI
    servers: [
      {
        url: process.env.NODE_ENV === "development" 
          ? "http://localhost:3000/api/v1"
          : "https://api.example.com/api/v1",
        description:
          process.env.NODE_ENV === "development"
            ? "Development server"
            : "Production server",
      },
    ],

    // Reusable components (schemas, security schemes, etc.)
    components: {
      schemas: {
        // We'll define specific schemas with JSDoc in our routes
      },
    },
  },

  // Where Swagger should look for JSDoc comments
  // These patterns tell Swagger which files contain documentation
  apis: [
    "./src/api/v1/routes/*.ts",  // Look in route files for @openapi comments
  ],
} as const;

/**
 * Generate the Swagger specification
 * 
 * This function is called in app.ts to create the OpenAPI spec
 * and serve it via the Swagger UI at /api-docs
 */
export const generateSwaggerSpec = (): object => {
  return swaggerJsdoc(swaggerOptions as any);
};

/**
 * Setup Swagger UI in Express app
 * 
 * Usage in app.ts:
 * 
 * import swaggerUi from "swagger-ui-express";
 * import { generateSwaggerSpec } from "./config/swaggerConfig";
 * 
 * const specs = generateSwaggerSpec();
 * app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
 * 
 * This serves interactive API documentation at http://localhost:3000/api-docs
 */