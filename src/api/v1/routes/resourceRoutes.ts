/**
 * Resource Routes
 * 
 * Defines all API endpoints for resources.
 * Each route includes JSDoc comments (@openapi) that Swagger uses to generate
 * interactive API documentation at /api-docs
 */

import express, { Router } from "express";
import {
  getHealth,
  getResources,
  getResourceByIdHandler,
  createResourceHandler,
  updateResourceHandler,
  deleteResourceHandler,
} from "../controllers/resourceController";

const router: Router = express.Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Health Check
 *     description: Returns the health status of the API
 *     tags:
 *       - Health
 *     responses:
 *       '200':
 *         description: API is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK"
 *                 uptime:
 *                   type: number
 *                   description: Server uptime in seconds
 *                   example: 45.123
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2025-02-20T10:30:00.000Z"
 *                 version:
 *                   type: string
 *                   example: "1.0.0"
 */
router.get("/health", getHealth);

/**
 * @openapi
 * /resources:
 *   get:
 *     summary: Get All Resources
 *     description: Retrieves a list of all educational resources
 *     tags:
 *       - Resources
 *     responses:
 *       '200':
 *         description: Resources retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Resources retrieved"
 *                 count:
 *                   type: number
 *                   example: 4
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Resource'
 */
router.get("/resources", getResources);

/**
 * @openapi
 * /resources/{id}:
 *   get:
 *     summary: Get Single Resource
 *     description: Retrieves a specific resource by ID
 *     tags:
 *       - Resources
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: The resource ID
 *         example: 1
 *     responses:
 *       '200':
 *         description: Resource retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Resource retrieved"
 *                 data:
 *                   $ref: '#/components/schemas/Resource'
 *       '404':
 *         description: Resource not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Resource not found"
 */
router.get("/resources/:id", getResourceByIdHandler);

/**
 * @openapi
 * /resources:
 *   post:
 *     summary: Create Resource
 *     description: Creates a new educational resource
 *     tags:
 *       - Resources
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *               - url
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Node.js Guide"
 *               type:
 *                 type: string
 *                 enum: [article, video, tutorial, documentation]
 *                 example: "documentation"
 *               url:
 *                 type: string
 *                 example: "https://nodejs.org/docs"
 *               description:
 *                 type: string
 *                 example: "Official Node.js documentation"
 *     responses:
 *       '201':
 *         description: Resource created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Resource created"
 *                 data:
 *                   $ref: '#/components/schemas/Resource'
 *       '400':
 *         description: Missing required field
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required field: title"
 */
router.post("/resources", createResourceHandler);

/**
 * @openapi
 * /resources/{id}:
 *   put:
 *     summary: Update Resource
 *     description: Updates an existing resource
 *     tags:
 *       - Resources
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: The resource ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Updated Title"
 *               type:
 *                 type: string
 *                 enum: [article, video, tutorial, documentation]
 *               url:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Resource updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Resource updated"
 *                 data:
 *                   $ref: '#/components/schemas/Resource'
 *       '404':
 *         description: Resource not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Resource not found"
 */
router.put("/resources/:id", updateResourceHandler);

/**
 * @openapi
 * /resources/{id}:
 *   delete:
 *     summary: Delete Resource
 *     description: Deletes a resource by ID
 *     tags:
 *       - Resources
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: The resource ID
 *         example: 1
 *     responses:
 *       '200':
 *         description: Resource deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Resource deleted"
 *       '404':
 *         description: Resource not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Resource not found"
 */
router.delete("/resources/:id", deleteResourceHandler);

/**
 * @openapi
 * components:
 *   schemas:
 *     Resource:
 *       type: object
 *       required:
 *         - id
 *         - title
 *         - type
 *         - url
 *         - createdAt
 *       properties:
 *         id:
 *           type: integer
 *           description: Unique identifier
 *           example: 1
 *         title:
 *           type: string
 *           description: Resource title
 *           example: "Express.js Guide"
 *         type:
 *           type: string
 *           enum: [article, video, tutorial, documentation]
 *           description: Type of resource
 *           example: "documentation"
 *         url:
 *           type: string
 *           description: Link to the resource
 *           example: "https://expressjs.com/en/guide"
 *         description:
 *           type: string
 *           description: Brief description
 *           example: "Official Express.js documentation"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 *           example: "2025-02-20T10:00:00.000Z"
 */

export default router;