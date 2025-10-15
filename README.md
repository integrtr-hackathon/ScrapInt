# ScrapInt - Employee & Permission Group Portal

A full-stack web application for managing employee data, permission groups, and roles with data visualization.

## Features

- **Admin Portal**: Manage permission groups, roles, and user assignments
- **Employee Portal**: View profile and assigned groups/roles
- **Dynamic Groups**: Auto-assign users based on include/exclude criteria
- **Data Visualization**: Charts and graphs for analytics
- **Web Scraping**: Import employee data from various sources
- **No Authentication**: Open access with view switcher
- **Minimalist Design**: Clean black and white UI

## Tech Stack

- **Backend**: Node.js + Express + MongoDB
- **Frontend**: React + Vite + Recharts
- **Database**: MongoDB (local or Atlas)

## Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your MongoDB URI
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Seed Database (Optional)
```bash
cd backend
npm run seed
```

This creates 5 sample users, 3 groups, and 3 roles for testing.

## Usage

- Access the app at `http://localhost:3000`
- Use the dropdown in navigation to switch between:
  - **Admin View**: Full access to manage groups and roles
  - **Employee View**: View profile by entering User ID (1-5)

## Sample Users

After seeding:
- **ID 1**: John Smith - Engineering
- **ID 2**: Sarah Johnson - HR
- **ID 3**: Michael Chen - Engineering
- **ID 4**: Emily Davis - Marketing
- **ID 5**: David Wilson - Finance

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID

### Groups
- `GET /api/groups` - Get all groups
- `POST /api/groups` - Create new group
- `GET /api/groups/:id` - Get group by ID
- `PUT /api/groups/:id` - Update group
- `DELETE /api/groups/:id` - Delete group

### Roles
- `GET /api/roles` - Get all roles
- `POST /api/roles` - Create new role
- `PUT /api/roles/:id` - Update role
- `DELETE /api/roles/:id` - Delete role

## Project Structure

```
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── services/        # Web scraper service
│   ├── seed.js          # Database seeding
│   └── server.js        # Express server
├── frontend/
│   └── src/
│       ├── components/  # React components
│       │   ├── admin/   # Admin portal
│       │   └── employee/# Employee portal
│       └── api.js       # Axios instance
└── README.md
```

## License

MIT
