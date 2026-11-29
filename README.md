# WedPlan — Wedding Planning Platform

WedPlan is a full-stack wedding planning platform that connects customers with wedding service providers. Customers can discover wedding services and request bookings, vendors can manage their services and booking requests, and administrators can manage users, review services, and monitor transactions.

## Live Website

**Live URL:** [Add your deployed website URL]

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
- Stripe Checkout integration for Premium subscriptions.
- Server-side payment processing.
- Webhook-based payment verification.
- Subscription management.

## Technology Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS
- ShadCN UI
- Motion

**Backend**
- Node.js
- Express.js
- TypeScript
- MongoDB
- Better Auth

**External Services**
- MongoDB Atlas
- Stripe
- Google OAuth
- ImgBB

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
├── .env.local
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
├── .env
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account
- Google OAuth credentials
- Stripe account
- ImgBB API key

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

Add:

```env
NEXT_PUBLIC_API_URL=https://wedplan-server-b3ex.onrender.com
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

The backend runs at:

```text
https://wedplan-server-b3ex.onrender.com
```

## Environment Variables

Never commit actual API keys, passwords, database credentials, or secret values to GitHub.

### Server `.env`

Configure these variables with your own credentials:

```env
PORT=5001
CLIENT_URL=http://localhost:3001

MONGODB_URI=your_mongodb_connection_string

BETTER_AUTH_SECRET=your_secure_auth_secret
BETTER_AUTH_URL=https://wedplan-server-b3ex.onrender.com

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
STRIPE_PRICE_ID=your_stripe_price_id

IMGBB_API_KEY=your_imgbb_api_key
```

### Client `.env.local`

```env
NEXT_PUBLIC_API_URL=https://wedplan-server-b3ex.onrender.com
```

For production, replace localhost URLs with the actual deployed frontend and backend URLs.

## Database

WedPlan uses MongoDB for application data.

The main business data includes:

- **Users:** Authentication and user profile information, managed through Better Auth.
- **Services:** Wedding service information, vendor references, prices, images, and approval status.
- **Bookings:** Customer booking requests and booking statuses.
- **Transactions:** Subscription payment and transaction records.

## Deployment Guidelines

### Frontend
The Next.js application can be deployed using Vercel or another compatible hosting provider.

### Backend
The Express.js API can be deployed using Render or another Node.js-compatible hosting provider.

### Production Configuration
Before deployment:

1. Configure production environment variables.
2. Update the frontend API URL.
3. Update Better Auth's production URL and trusted origins.
4. Configure Google OAuth production origins and callback URL.
5. Configure Stripe production webhook endpoint and secrets.
6. Configure MongoDB Atlas network access.
7. Confirm that frontend and backend CORS settings allow the production frontend.
8. Test authentication, protected routes, bookings, image uploads, and payments.
9. Verify that refreshing private routes works correctly.

## Security

- Environment variables are used for sensitive credentials.
- Protected APIs verify authenticated users and their roles.
- Resource ownership is checked for protected operations.
- Admin registration is not available through public signup.
- Stripe payment confirmation must be verified on the server through webhooks.
- Blocked users should not access protected platform features.

## Author

Developed as part of **Assignment**

**Project:** WedPlan — Wedding Planning Platform