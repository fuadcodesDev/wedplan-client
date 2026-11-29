# WedPlan — Wedding Planning Platform

WedPlan is a full-stack wedding planning platform that connects customers with wedding service providers. Customers can discover wedding services and request bookings, vendors can manage their services and booking requests, and administrators can manage users, review services, and monitor transactions.

## Live Website

**Production URL:** https://wedplan-client-pink.vercel.app/

**Backend API:** https://wedplan-server-b3ex.onrender.com

**Backend Health Check:** https://wedplan-server-b3ex.onrender.com/api/health

## GitHub Repositories

- **Client:** https://github.com/fuadcodesDev/wedplan-client
- **Server:** https://github.com/fuadcodesDev/wedplan-server

## Key Features

### Public Features
- Responsive wedding-themed homepage.
- Browse approved and active wedding services.
- Search services by name.
- Filter services by category and location.
- Sort services by price.
- View service details and vendor information.
- Loading, error, and empty states.

### Authentication
- Email and password registration and login.
- Google authentication using Better Auth.
- Customer and Vendor account registration.
- Protected dashboard access.
- Role-based authorization.
- Profile information and profile image management.
- Password validation.

### Customer Features
- Browse wedding services.
- Submit booking requests.
- View booking history and status.
- Cancel pending booking requests.
- Access a customer dashboard.

### Vendor Features
- Create, update, and delete wedding services.
- Upload service images using ImgBB.
- View service approval status.
- Manage customer booking requests.
- Accept or reject pending booking requests.
- Manage subscription plans.

### Admin Features
- View dashboard statistics.
- Search and manage registered users.
- Block and unblock users.
- Review, approve, reject, and delete services.
- View platform transactions.

### Payment and Subscription
- Stripe Checkout integration has been developed for Premium subscriptions.
- Server-side payment processing and webhook support are included in the codebase.
- **Stripe payments are not currently configured for the live deployment.** A working live payment flow has therefore not been verified.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Base UI
- Lucide Icons
- Motion

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Better Auth

### External Services
- MongoDB Atlas
- Google OAuth
- ImgBB
- Stripe integration (not configured for live payments)

## Project Structure

The project uses two separate repositories.

### Client
```text
wedplan-client/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   └── lib/
├── package.json
└── README.md
```

### Server
```text
wedplan-server/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account
- Google OAuth credentials (for Google authentication)
- ImgBB API key (for image uploads)

### 1. Clone the repositories

```bash
git clone https://github.com/fuadcodesDev/wedplan-client.git
git clone https://github.com/fuadcodesDev/wedplan-server.git
```

### 2. Set up the backend

```bash
cd wedplan-server
npm install
```

Create a `.env` file in the server root directory and configure the environment variables listed below.

Start the backend:

```bash
npm run dev
```

Build the backend:

```bash
npm run build
```

### 3. Set up the frontend

Open another terminal:

```bash
cd wedplan-client
npm install
```

Create a `.env.local` file in the client root directory.

For local development, add:

```env
NEXT_PUBLIC_API_URL=http://localhost:5001
```

Start the frontend:

```bash
npm run dev
```

Build the frontend:

```bash
npm run build
```

### 4. Open the application

Visit:

```text
http://localhost:3001
```

The local backend API runs at:

```text
http://localhost:5001
```

## Environment Variables

Never commit actual API keys, passwords, database credentials, or secret values to GitHub.

### Server `.env`

For local development, configure:

```env
PORT=5001
CLIENT_URL=http://localhost:3001

MONGODB_URI=your_mongodb_connection_string

BETTER_AUTH_SECRET=your_secure_auth