/**
 * Resource Service
 * 
 * This service handles the business logic for managing educational resources.
 * It contains the data (hardcoded for this assignment) and operations to:
 * - Get all resources
 * - Get a single resource by ID
 * - Create a new resource
 * - Update an existing resource
 * - Delete a resource
 * 
 * In a real application, this would interact with a database.
 * For this assignment, we use hardcoded sample data.
 */

/**
 * Resource interface - defines the shape of a resource object
 * 
 * Each resource has:
 * - id: unique identifier (number)
 * - title: name of the resource (string)
 * - type: category like 'article', 'video', 'tutorial', 'documentation' (string)
 * - url: link to the resource (string)
 * - description: brief explanation of what the resource is (string)
 * - createdAt: when the resource was created (ISO 8601 date string)
 */
export interface Resource {
  id: number;
  title: string;
  type: "article" | "video" | "tutorial" | "documentation";
  url: string;
  description: string;
  createdAt: string;
}

/**
 * Sample hardcoded resources
 * 
 * In a real application, these would be stored in a database.
 * For this assignment, we use these hardcoded examples.
 * 
 * NOTE: This array is mutable, so when you add/update/delete resources,
 * the changes persist during the server session but are lost when server restarts.
 */
let resources: Resource[] = [
  {
    id: 1,
    title: "Express.js Guide",
    type: "documentation",
    url: "https://expressjs.com/en/guide",
    description: "Official Express.js documentation",
    createdAt: new Date("2025-02-20T10:00:00Z").toISOString(),
  },
  {
    id: 2,
    title: "TypeScript Basics",
    type: "video",
    url: "https://example.com/ts-basics",
    description: "Introduction to TypeScript",
    createdAt: new Date("2025-02-20T10:15:00Z").toISOString(),
  },
  {
    id: 3,
    title: "REST API Design",
    type: "article",
    url: "https://example.com/rest-design",
    description: "Best practices for REST API design",
    createdAt: new Date("2025-02-20T10:30:00Z").toISOString(),
  },
  {
    id: 4,
    title: "Jest Testing Tutorial",
    type: "tutorial",
    url: "https://example.com/jest-tutorial",
    description: "Complete guide to testing with Jest",
    createdAt: new Date("2025-02-20T10:45:00Z").toISOString(),
  },
];

/**
 * Tracks the next ID to assign to new resources
 * Starts at 5 since we have 4 hardcoded resources (IDs 1-4)
 */
let nextId = 5;

/**
 * Get all resources
 * 
 * @returns Array of all resources with a count
 * 
 * Example:
 * const result = getAllResources();
 * // Returns: {
 * //   resources: [...],
 * //   count: 4
 * // }
 */
export const getAllResources = (): { resources: Resource[]; count: number } => {
  return {
    resources,
    count: resources.length,
  };
};

/**
 * Get a single resource by ID
 * 
 * @param id - The ID of the resource to find
 * @returns The resource object or null if not found
 * 
 * Example:
 * const resource = getResourceById(1);
 * // Returns resource with id: 1, or null if not found
 */
export const getResourceById = (id: number): Resource | null => {
  return resources.find((resource) => resource.id === id) || null;
};

/**
 * Create a new resource
 * 
 * @param title - The title of the resource
 * @param type - The type of resource (article, video, tutorial, documentation)
 * @param url - The URL of the resource
 * @param description - A brief description of the resource
 * @returns The newly created resource with an assigned ID
 * 
 * Example:
 * const newResource = createResource(
 *   "Python Basics",
 *   "video",
 *   "https://example.com/python",
 *   "Learn Python from scratch"
 * );
 * // Returns the new resource object with id: 5, createdAt: current timestamp
 */
export const createResource = (
  title: string,
  type: "article" | "video" | "tutorial" | "documentation",
  url: string,
  description: string
): Resource => {
  const newResource: Resource = {
    id: nextId++,
    title,
    type,
    url,
    description,
    createdAt: new Date().toISOString(),
  };

  resources.push(newResource);
  return newResource;
};

/**
 * Update an existing resource
 * 
 * @param id - The ID of the resource to update
 * @param updates - An object with the fields to update (can be partial)
 * @returns The updated resource or null if not found
 * 
 * Example:
 * const updated = updateResource(1, { title: "New Title" });
 * // Returns the updated resource with id: 1 and new title
 * // Other fields remain unchanged
 */
export const updateResource = (
  id: number,
  updates: Partial<Omit<Resource, "id" | "createdAt">>
): Resource | null => {
  const resource = resources.find((r) => r.id === id);
  if (!resource) return null;

  // Update only the provided fields
  Object.assign(resource, updates);
  return resource;
};

/**
 * Delete a resource
 * 
 * @param id - The ID of the resource to delete
 * @returns true if deletion was successful, false if resource not found
 * 
 * Example:
 * const deleted = deleteResource(1);
 * // Returns true if resource with id: 1 was deleted
 * // Returns false if no resource with id: 1 exists
 */
export const deleteResource = (id: number): boolean => {
  const index = resources.findIndex((r) => r.id === id);
  if (index === -1) return false;

  resources.splice(index, 1);
  return true;
};

/**
 * Get server uptime in seconds
 * 
 * This is used for the health check endpoint.
 * Returns how long the server has been running.
 * 
 * @returns Number of seconds since server started
 */
const serverStartTime = Date.now();

export const getServerUptime = (): number => {
  return (Date.now() - serverStartTime) / 1000;
};