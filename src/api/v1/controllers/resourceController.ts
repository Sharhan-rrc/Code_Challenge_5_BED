/**
 * Resource Controller
 * 
 * This controller handles HTTP requests for resource endpoints.
 * Each function receives a request, processes it using the service layer,
 * and sends back a response.
 * 
 * The controller doesn't contain business logic (that's in the service).
 * It only:
 * 1. Extracts data from the request
 * 2. Calls the appropriate service function
 * 3. Sends a formatted response to the client
 */

import { Request, Response } from "express";
import {
  getAllResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
  getServerUptime,
  Resource,
} from "../services/resourceService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

/**
 * Health Check Handler
 * 
 * Returns server status information
 * Used to check if the API is running
 * 
 * Response format:
 * {
 *   "status": "OK",
 *   "uptime": 45.123,
 *   "timestamp": "2025-02-20T10:30:00.000Z",
 *   "version": "1.0.0"
 * }
 */
export const getHealth = (req: Request, res: Response): void => {
  res.status(HTTP_STATUS.OK).json({
    status: "OK",
    uptime: getServerUptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
};

/**
 * Get All Resources Handler
 * 
 * Retrieves all resources from the service
 * Returns the resources array and a count
 * 
 * Response format:
 * {
 *   "message": "Resources retrieved",
 *   "count": 4,
 *   "data": [...]
 * }
 */
export const getResources = (req: Request, res: Response): void => {
  const { resources, count } = getAllResources();
  res.status(HTTP_STATUS.OK).json({
    message: "Resources retrieved",
    count,
    data: resources,
  });
};

/**
 * Get Single Resource Handler
 * 
 * Retrieves a specific resource by ID from the URL parameters
 * 
 * URL parameter:
 * - id: The resource ID (e.g., /api/v1/resources/1)
 * 
 * Success response (200):
 * {
 *   "message": "Resource retrieved",
 *   "data": { ... }
 * }
 * 
 * Error response (404):
 * {
 *   "message": "Resource not found"
 * }
 */
export const getResourceByIdHandler = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id as string, 10);

  const resource = getResourceById(id);
  if (!resource) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Resource not found",
    });
    return;
  }

  res.status(HTTP_STATUS.OK).json({
    message: "Resource retrieved",
    data: resource,
  });
};

/**
 * Create Resource Handler
 * 
 * Creates a new resource from the request body
 * 
 * Required fields in request body:
 * - title (string): The resource title
 * - type (string): One of: article, video, tutorial, documentation
 * - url (string): The resource URL
 * - description (optional, string): Brief description
 * 
 * Success response (201 Created):
 * {
 *   "message": "Resource created",
 *   "data": { ... new resource ... }
 * }
 * 
 * Error response (400):
 * {
 *   "message": "Missing required field: title"
 * }
 */
export const createResourceHandler = (req: Request, res: Response): void => {
  const { title, type, url, description } = req.body;

  // Validate required fields
  if (!title || !type || !url) {
    // Check which field is missing and return specific error
    if (!title) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: "Missing required field: title",
      });
      return;
    }
    if (!type) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: "Missing required field: type",
      });
      return;
    }
    if (!url) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: "Missing required field: url",
      });
      return;
    }
  }

  // Validate type is one of the allowed values
  const validTypes = ["article", "video", "tutorial", "documentation"];
  if (!validTypes.includes(type)) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: `Invalid type. Must be one of: ${validTypes.join(", ")}`,
    });
    return;
  }

  // Create the resource
  const newResource = createResource(
    title,
    type as "article" | "video" | "tutorial" | "documentation",
    url,
    description || ""
  );

  res.status(HTTP_STATUS.CREATED).json({
    message: "Resource created",
    data: newResource,
  });
};

/**
 * Update Resource Handler
 * 
 * Updates an existing resource by ID
 * 
 * URL parameter:
 * - id: The resource ID to update
 * 
 * Request body:
 * - Any fields to update (title, type, url, description)
 * - All fields are optional
 * 
 * Success response (200):
 * {
 *   "message": "Resource updated",
 *   "data": { ... updated resource ... }
 * }
 * 
 * Error response (404):
 * {
 *   "message": "Resource not found"
 * }
 */
export const updateResourceHandler = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id as string, 10);
  const updates = req.body;

  // Check if resource exists
  const existingResource = getResourceById(id);
  if (!existingResource) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Resource not found",
    });
    return;
  }

  // Update the resource
  const updated = updateResource(id, updates);

  res.status(HTTP_STATUS.OK).json({
    message: "Resource updated",
    data: updated,
  });
};

/**
 * Delete Resource Handler
 * 
 * Deletes a resource by ID
 * 
 * URL parameter:
 * - id: The resource ID to delete
 * 
 * Success response (200):
 * {
 *   "message": "Resource deleted"
 * }
 * 
 * Error response (404):
 * {
 *   "message": "Resource not found"
 * }
 */
export const deleteResourceHandler = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id as string, 10);

  const success = deleteResource(id);
  if (!success) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Resource not found",
    });
    return;
  }

  res.status(HTTP_STATUS.OK).json({
    message: "Resource deleted",
  });
};