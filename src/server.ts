/**
 * Server Startup
 * 
 * This is the entry point for the application.
 * It starts the Express server and listens for incoming requests.
 * 
 * When you run `npm run dev` or `npm start`, this file is executed.
 */

import app from "./app";

// Get the port from environment variables or use 3000 as default
const PORT: string | number = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

/**
 * Start the server
 * 
 * This calls app.listen() which:
 * 1. Starts the HTTP server
 * 2. Listens on the specified PORT
 * 3. Executes the callback when ready
 */
const server = app.listen(PORT, () => {
  console.log("\n========================================");
  console.log("🚀 Server is running!");
  console.log("========================================");
  console.log(`📝 Environment: ${NODE_ENV}`);
  console.log(`🔌 Port: ${PORT}`);
  console.log(`📚 API Docs: http://localhost:${PORT}/api-docs`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/api/v1/health`);
  console.log("========================================\n");
});

/**
 * Graceful Shutdown
 * 
 * When the server receives a termination signal (SIGTERM, SIGINT),
 * it closes the server gracefully instead of abruptly shutting down.
 * This ensures all connections are properly closed.
 */
process.on("SIGTERM", () => {
  console.log("\nSIGTERM received, shutting down gracefully...");
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("\nSIGINT received, shutting down gracefully...");
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

/**
 * Unhandled Promise Rejection Handler
 * 
 * If a promise rejects and there's no .catch() handler,
 * this catches it and logs it.
 */
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});