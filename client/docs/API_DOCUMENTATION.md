# URL Shortener API Documentation

## Base URL
```
http://localhost:8000/api/urls
```

## Authentication
Currently, no authentication is required for the API endpoints.

---

## Endpoints

### 1. Create Short URL
Creates a shortened version of a long URL.

**Endpoint:** `POST /new-url`

**Request Body:**
```json
{
  "originalUrl": "https://example.com/very-long-url-that-needs-to-be-shortened"
}
```

**Request Headers:**
```
Content-Type: application/json
```

**Success Response:**
- **Status Code:** `200 OK`
- **Response Body:**
```json
{
  "success": true,
  "data": {
    "shortUrl": "http://localhost:8000/abc123"
  }
}
```

**Error Responses:**
- **400 Bad Request** - Missing originalUrl
```json
{
  "success": false,
  "error": "Missing originalUrl"
}
```

- **500 Internal Server Error** - Server error
```json
{
  "success": false,
  "error": "Error creating short URL"
}
```

**Frontend Usage Example:**
```javascript
const response = await URLService.createShortUrl("https://example.com/long-url");
// Returns: { success: true, data: { shortUrl: "http://localhost:8000/abc123" } }
```

---

### 2. Get Click Count
Retrieves the number of times a short URL has been accessed.

**Endpoint:** `GET /get-click-count/:shortCode`

**Parameters:**
- `shortCode` (string): The short code part of the shortened URL

**Success Response:**
- **Status Code:** `200 OK`
- **Response Body:**
```json
{
  "success": true,
  "data": {
    "clickCount": 42
  }
}
```

**Error Responses:**
- **404 Not Found** - Short URL doesn't exist
```json
{
  "success": false,
  "error": "Short URL not found"
}
```

- **500 Internal Server Error** - Server error
```json
{
  "success": false,
  "error": "Error fetching click count"
}
```

**Frontend Usage Example:**
```javascript
const response = await URLService.getClickCount("abc123");
// Returns: { success: true, data: { clickCount: 42 } }
```

---

### 3. Delete Short URL
Permanently deletes a shortened URL from the system.

**Endpoint:** `DELETE /:shortCode`

**Parameters:**
- `shortCode` (string): The short code part of the shortened URL

**Success Response:**
- **Status Code:** `200 OK`
- **Response Body:**
```json
{
  "success": true,
  "message": "Short URL deleted successfully"
}
```

**Error Responses:**
- **404 Not Found** - Short URL doesn't exist
```json
{
  "success": false,
  "error": "Short URL not found"
}
```

- **500 Internal Server Error** - Server error
```json
{
  "success": false,
  "error": "Error deleting short URL"
}
```

**Frontend Usage Example:**
```javascript
const response = await URLService.deleteShortUrl("abc123");
// Returns: { success: true, message: "Short URL deleted successfully" }
```

---

## Redirect Endpoint
This endpoint is used for the actual URL redirection (not typically called by the frontend).

### Get Original URL
**Endpoint:** `GET /:shortUrl` (Base: `http://localhost:8000`)

**Parameters:**
- `shortUrl` (string): The short code part of the shortened URL

**Success Response:**
- **Status Code:** `200 OK`
- **Response Body:**
```json
{
  "originalUrl": "https://example.com/very-long-url-that-needs-to-be-shortened"
}
```

**Side Effects:**
- Increments the click counter for the short URL

---

## Data Model

### URL Object Structure
```javascript
{
  "_id": "ObjectId",
  "originalUrl": "https://example.com/long-url",
  "shortCode": "abc123",
  "clicks": 42,
  "createdAt": "2026-04-20T10:30:00.000Z",
  "expiresAt": "2026-05-20T10:30:00.000Z",
  "seqId": 1,
  "user_id": "ObjectId" // Optional, for future authentication
}
```

---

## Frontend Service Implementation

The frontend uses a service class to interact with the API:

```javascript
// File: src/services/urlService.js
export class URLService {
  static async createShortUrl(originalUrl) {
    // Returns backend response directly: { success: boolean, data?: object, error?: string }
  }
  
  static async getClickCount(shortCode) {
    // Returns backend response directly: { success: boolean, data?: object, error?: string }
  }
  
  static async deleteShortUrl(shortCode) {
    // Returns backend response directly: { success: boolean, message?: string, error?: string }
  }
}
```

## Response Format

All API endpoints now return a consistent response format:

**Success Format:**
```javascript
{
  success: true,
  data: { /* response data */ },
  message?: string // For delete operations
}
```

**Error Format:**
```javascript
{
  success: false,
  error: "Error message string"
}
```

## Environment Configuration

### Backend Configuration
- **PORT:** `8000` (default)
- **PREFIX_URL:** Used to construct the full short URL

### Frontend Configuration
- **API_BASE_URL:** `import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/urls'`

**Environment Variables:**
Create a `.env` file in the client directory:
```
VITE_API_BASE_URL=http://localhost:8000/api/urls
```

Note: In Vite, environment variables must be prefixed with `VITE_` to be accessible in the browser.

## Rate Limiting & Constraints

- **URL Expiration:** URLs expire 30 days after creation
- **Short Code:** Unique, indexed for fast lookups
- **Validation:** Original URL is required for creation

## Common Frontend Usage Patterns

### Creating a Short URL with Error Handling
```javascript
const handleCreateShortUrl = async (originalUrl) => {
  const result = await URLService.createShortUrl(originalUrl);
  
  if (result.success) {
    console.log('Short URL created:', result.data.shortUrl);
    // Update UI with new short URL
  } else {
    console.error('Failed to create short URL:', result.error);
    // Show error message to user
  }
};
```

### Refreshing Click Stats
```javascript
const refreshStats = async (shortCode) => {
  const result = await URLService.getClickCount(shortCode);
  
  if (result.success) {
    // Update click count in UI
    setClickCount(result.data.clickCount);
  }
};
```

### Deleting with Confirmation
```javascript
const handleDelete = async (shortCode) => {
  if (confirm('Are you sure you want to delete this short URL?')) {
    const result = await URLService.deleteShortUrl(shortCode);
    
    if (result.success) {
      // Remove from UI
      removeUrlFromList(shortCode);
      console.log(result.message); // "Short URL deleted successfully"
    }
  }
};
```