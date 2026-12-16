# CampusGigs API Testing Guide

This guide contains copy-paste-ready requests for Postman. Every full URL below is usable directly unless it contains an `<id>` placeholder. Replace placeholders with an `_id` returned by a previous response.

## 1. Start the API

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
```

Run these commands:

```bash
cd backend
npm install
npm run seed
npm run dev
```

The seed script uses `password123` for all demo accounts. The API is available at `http://localhost:5000`.

## 2. Postman headers

For JSON request bodies:

```http
Content-Type: application/json
```

For protected endpoints:

```http
Authorization: Bearer <token>
```

Postman option: open **Authorization**, choose **Bearer Token**, and paste only the token value, not the word `Bearer`.

## 3. Public smoke tests

### Health check

- **Method:** `GET`
- **URL:** `http://localhost:5000/`

### Login with a demo account

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/login`
- **Body -> raw -> JSON:**

```json
{
  "email": "aarav@campus.edu",
  "password": "password123"
}
```

Save `token` and `user._id` from the response. This request proves both registration data and MongoDB password validation work.

### Register a new account

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/register`
- **Body -> raw -> JSON:**

```json
{
  "name": "Test Student",
  "email": "test.student@campus.edu",
  "password": "password123",
  "college": "Test Engineering College",
  "department": "Computer Science",
  "year": "2nd Year",
  "bio": "Testing the CampusGigs API",
  "skills": "React, Node.js",
  "role": "student"
}
```

Save the returned token if testing protected endpoints as this account.

### Browse public data

| Purpose | Method | Copy-paste URL |
| :--- | :--- | :--- |
| List students | `GET` | `http://localhost:5000/api/users` |
| Search React students | `GET` | `http://localhost:5000/api/users?search=React` |
| List gigs | `GET` | `http://localhost:5000/api/gigs` |
| Filter gigs | `GET` | `http://localhost:5000/api/gigs?category=Graphic%20Design` |
| Search gigs | `GET` | `http://localhost:5000/api/gigs?search=React` |
| List requirements | `GET` | `http://localhost:5000/api/requirements` |
| Filter open requirements | `GET` | `http://localhost:5000/api/requirements?status=open` |

To view one record, use the `_id` from a list response:

```text
GET http://localhost:5000/api/users/<studentId>
GET http://localhost:5000/api/gigs/<gigId>
GET http://localhost:5000/api/requirements/<requirementId>
```

## 4. Protected endpoint examples

Log in first and add the returned token as a Bearer Token.

### Get the logged-in account

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/auth/me`

### Update the logged-in profile

- **Method:** `PUT`
- **URL:** `http://localhost:5000/api/users/profile`
- **Body -> raw -> JSON:**

```json
{
  "name": "Aarav Sharma",
  "college": "National Institute of Technology",
  "department": "Computer Science",
  "year": "3rd Year",
  "bio": "Updated MERN developer profile",
  "skills": ["React", "Node.js", "MongoDB"],
  "profilePicture": "https://example.com/profile.jpg"
}
```

### Create a gig

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/gigs`
- **Body -> raw -> JSON:**

```json
{
  "title": "Modern Club Logo Design",
  "description": "Two original concepts plus PNG and SVG exports.",
  "category": "Graphic Design",
  "price": 350,
  "deliveryDays": 2,
  "skills": ["Figma", "Illustrator"]
}
```

Copy `gig._id` from the `201` response.

Update or delete that gig:

```text
PUT    http://localhost:5000/api/gigs/<gigId>
DELETE http://localhost:5000/api/gigs/<gigId>
```

Update gig body example:

```json
{
  "title": "Updated Club Logo Design",
  "price": 400,
  "deliveryDays": 3
}
```

### Post a requirement

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/requirements`
- **Body -> raw -> JSON:**

```json
{
  "title": "Need Poster for Coding Hackathon",
  "description": "Create an Instagram-ready event poster.",
  "category": "Graphic Design",
  "budget": 400,
  "deadlineDays": 3,
  "skills": ["Canva", "Figma"]
}
```

Copy `requirement._id` from the response. Delete only the requirement created by the logged-in account:

```text
DELETE http://localhost:5000/api/requirements/<requirementId>
```

### Submit a proposal

Login as a student that did not post the requirement, then use:

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/proposals`
- **Body -> raw -> JSON:**

```json
{
  "requirementId": "<requirementId>",
  "coverLetter": "I can deliver a polished poster within the deadline.",
  "proposedPrice": 350,
  "deliveryDays": 2
}
```

### View and process proposals

```text
GET   http://localhost:5000/api/proposals/my
GET   http://localhost:5000/api/proposals/received
PATCH http://localhost:5000/api/proposals/<proposalId>/accept
PATCH http://localhost:5000/api/proposals/<proposalId>/reject
```

The accept/reject requests use no JSON body. Login as the account that created the requirement to accept or reject its proposal.

## 5. Complete an order and leave a review

### Order directly from a gig

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/orders/gig/<gigId>`
- Login as a different account than the gig owner.

### View orders

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders/my`

Copy `order._id`.

### Freelancer submits work

Login as the freelancer and send:

- **Method:** `PATCH`
- **URL:** `http://localhost:5000/api/orders/<orderId>/submit`
- **Body -> raw -> JSON:**

```json
{
  "submissionNote": "Completed deliverables and source files.",
  "submissionLink": "https://example.com/delivery"
}
```

### Client completes the order

Login as the client and send:

- **Method:** `PATCH`
- **URL:** `http://localhost:5000/api/orders/<orderId>/complete`
- No body required.

### Add a review

Login as the client and send:

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/reviews`
- **Body -> raw -> JSON:**

```json
{
  "orderId": "<orderId>",
  "rating": 5,
  "comment": "Excellent work and fast delivery."
}
```

### View public reviews

```text
GET http://localhost:5000/api/reviews/user/<studentId>
```

## 6. Seeded login accounts

All demo accounts use password `password123`:

| Account | Email |
| :--- | :--- |
| Aarav Sharma | `aarav@campus.edu` |
| Priya Nair | `priya@campus.edu` |
| Rohan Verma | `rohan@campus.edu` |
| Sneha Kulkarni | `sneha@campus.edu` |
| Kabir Mehta | `kabir@campus.edu` |

## 7. Common response troubleshooting

| Status | Meaning | Fix |
| :--- | :--- | :--- |
| `400` | Missing or invalid JSON field | Compare the body with the exact example above. |
| `401` | Missing, invalid, or expired JWT | Log in again and paste the new token into Bearer Token. |
| `403` | Wrong account owns or acts on the resource | Login as the gig owner, requirement client, order client, or assigned freelancer. |
| `404` | ID or route is incorrect | Copy `_id` from a live API response; do not use the `<id>` text. |
| `503` | MongoDB is unavailable | Check `MONGO_URI` in `backend/.env` and MongoDB service status. |
| `500` | Server-side controller or database error | Inspect the terminal running `npm run dev` for the exact error. |
