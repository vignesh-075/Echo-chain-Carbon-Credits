# EcoChain Carbon Credits API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints require wallet address verification for write operations.

---

## Authentication Endpoints

### Connect Wallet
```http
POST /auth/connect-wallet
```

**Request Body:**
```json
{
  "walletAddress": "ALGORAND_ADDRESS_HERE"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Wallet connected successfully",
  "user": {
    "address": "ALGORAND_ADDRESS_HERE",
    "connectedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Disconnect Wallet
```http
POST /auth/disconnect-wallet
```

---

## Smart Contract Endpoints

### Deploy Contract
```http
POST /contracts/deploy
```

**Response:**
```json
{
  "success": true,
  "message": "Carbon credit contract deployed successfully",
  "appId": 123456,
  "txId": "DEPLOY1234567890",
  "contractAddress": "CONTRACT123456"
}
```

### Mint Carbon Credit NFT
```http
POST /contracts/mint
```

**Request Body:**
```json
{
  "recipient": "ALGORAND_ADDRESS",
  "co2Amount": 10,
  "projectId": "AMAZON_FOREST_001",
  "verificationHash": "QmHash123..."
}
```

### Transfer Carbon Credits
```http
POST /contracts/transfer
```

**Request Body:**
```json
{
  "from": "SENDER_ADDRESS",
  "to": "RECIPIENT_ADDRESS",
  "amount": 5
}
```

### Retire Carbon Credits
```http
POST /contracts/retire
```

**Request Body:**
```json
{
  "address": "USER_ADDRESS",
  "amount": 3
}
```

### Get User Statistics
```http
GET /contracts/stats/:address
```

**Response:**
```json
{
  "success": true,
  "address": "USER_ADDRESS",
  "stats": {
    "creditsOwned": 25,
    "co2Offset": 150,
    "ecoScore": 750,
    "rank": 42
  }
}
```

---

## Marketplace Endpoints

### Get All Listings
```http
GET /marketplace/listings
```

**Query Parameters:**
- `projectType` (optional): Filter by project type
- `location` (optional): Filter by location
- `minPrice` (optional): Minimum price filter
- `maxPrice` (optional): Maximum price filter

**Response:**
```json
{
  "success": true,
  "listings": [
    {
      "id": 1,
      "title": "Amazon Rainforest Conservation",
      "description": "Protecting 1000 hectares of Amazon rainforest",
      "price": 25,
      "co2Amount": 10,
      "projectType": "Forest Conservation",
      "location": "Brazil",
      "seller": "FOREST123...ABCD",
      "verified": true,
      "expiry": "2024-12-31"
    }
  ],
  "total": 1
}
```

### Create New Listing
```http
POST /marketplace/listings
```

**Request Body:**
```json
{
  "title": "Solar Farm Project",
  "description": "Clean energy generation",
  "price": 20,
  "co2Amount": 8,
  "projectType": "Renewable Energy",
  "location": "India",
  "expiry": "2024-12-31"
}
```

### Purchase Carbon Credits
```http
POST /marketplace/purchase
```

**Request Body:**
```json
{
  "listingId": 1,
  "buyerAddress": "BUYER_ADDRESS",
  "amount": 5
}
```

### Get Marketplace Statistics
```http
GET /marketplace/stats
```

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalListings": 25,
    "totalVolume": 12500,
    "averagePrice": 22.5,
    "activeProjects": 18
  }
}
```

---

## Carbon Footprint Endpoints

### Calculate Carbon Footprint
```http
POST /carbon/calculate
```

**Request Body:**
```json
{
  "transportation": {
    "carMiles": 12000,
    "flights": 20,
    "publicTransport": 10
  },
  "energy": {
    "electricity": 150,
    "gas": 80,
    "heating": 100
  },
  "lifestyle": {
    "shopping": 500,
    "food": 400,
    "waste": 3
  }
}
```

**Response:**
```json
{
  "success": true,
  "footprint": {
    "total": 12.5,
    "breakdown": {
      "transportation": 8.2,
      "energy": 2.8,
      "lifestyle": 1.5
    },
    "offsetCost": 313,
    "recommendations": [
      "Consider using public transportation",
      "Switch to renewable energy sources"
    ],
    "calculatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get Carbon Offset Projects
```http
GET /carbon/projects
```

**Response:**
```json
{
  "success": true,
  "projects": [
    {
      "id": 1,
      "name": "Amazon Rainforest Conservation",
      "location": "Brazil",
      "type": "Forest Conservation",
      "co2Offset": 15420,
      "status": "Active",
      "participants": 234,
      "pricePerTon": 25
    }
  ],
  "total": 1
}
```

### Get Project Details
```http
GET /carbon/projects/:id
```

**Response:**
```json
{
  "success": true,
  "project": {
    "id": 1,
    "name": "Amazon Rainforest Conservation",
    "location": "Brazil",
    "coordinates": { "lat": -3.4653, "lng": -62.2159 },
    "type": "Forest Conservation",
    "co2Offset": 15420,
    "status": "Active",
    "participants": 234,
    "description": "Protecting Amazon rainforest ecosystems",
    "verificationStandard": "VCS",
    "pricePerTon": 25,
    "timeline": {
      "start": "2023-01-01",
      "end": "2025-12-31"
    },
    "impact": {
      "treesPlanted": 50000,
      "areaProtected": 1000,
      "communitiesSupported": 15
    }
  }
}
```

---

## Leaderboard Endpoints

### Get Leaderboard by Category
```http
GET /leaderboard/:category
```

**Categories:** `ecoScore`, `co2Offset`, `creditsOwned`

**Query Parameters:**
- `limit` (optional): Number of results (default: 10)

**Response:**
```json
{
  "success": true,
  "category": "ecoScore",
  "leaderboard": [
    {
      "rank": 1,
      "address": "ALICE123...WXYZ",
      "name": "EcoWarrior Alice",
      "score": 2450,
      "badge": "👑"
    }
  ],
  "total": 10
}
```

### Get User Rank
```http
GET /leaderboard/:category/rank/:address
```

**Response:**
```json
{
  "success": true,
  "address": "USER_ADDRESS",
  "category": "ecoScore",
  "rank": 42,
  "score": 1250,
  "badge": "🏅"
}
```

### Get User Stats Across All Categories
```http
GET /leaderboard/user/:address
```

**Response:**
```json
{
  "success": true,
  "address": "USER_ADDRESS",
  "stats": {
    "ecoScore": { "rank": 42, "score": 1250, "badge": "🏅" },
    "co2Offset": { "rank": 35, "score": 85, "badge": "🌱" },
    "creditsOwned": { "rank": 28, "score": 45, "badge": "💎" }
  }
}
```

### Get Weekly Challenges
```http
GET /leaderboard/challenges/weekly
```

**Response:**
```json
{
  "success": true,
  "challenges": [
    {
      "id": 1,
      "title": "Offset 10 Tons CO₂",
      "description": "Purchase carbon credits worth 10 tons",
      "progress": 6,
      "target": 10,
      "reward": 200,
      "icon": "🌱",
      "expiresAt": "2024-12-31T23:59:59Z"
    }
  ]
}
```

### Update Challenge Progress
```http
POST /leaderboard/challenges/:id/progress
```

**Request Body:**
```json
{
  "progress": 8
}
```

---

## Error Responses

All endpoints return consistent error responses:

```json
{
  "error": "Error type",
  "message": "Detailed error message"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request (missing/invalid parameters)
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

- **Rate Limit:** 100 requests per minute per IP
- **Headers:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`

---

## WebSocket Events (Future)

Real-time updates for:
- New marketplace listings
- Leaderboard changes
- Challenge progress updates
- Environmental project milestones
