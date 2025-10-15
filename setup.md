# Quick Setup Guide

## Prerequisites
- Node.js (v18+)
- MongoDB (local or cloud instance)

## Installation Steps

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and configure:
- MONGODB_URI (your MongoDB connection string)
- SAP_API_URL and SAP_API_KEY (when ready to integrate)

### 2. Frontend Setup
```bash
cd frontend
npm install
```

### 3. Start Development Servers

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### 4. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage

The app has no authentication. Use the dropdown in the navigation bar to switch between:
- **Admin View**: Full access to manage groups and roles
- **Employee View**: View profile by entering a User ID

## Next Steps

1. **SAP Integration**: Implement the SAP scraper in `backend/services/sapScraper.js`
2. **Dynamic Groups**: Add logic to auto-assign users based on include/exclude criteria
3. **Import Feature**: Build CSV/Excel import for bulk user creation
4. **Email Notifications**: Add email alerts for group assignments
5. **Audit Logs**: Track all admin actions

## Project Structure
```
├── backend/              # Express API server
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   └── services/        # SAP integration
├── frontend/            # React application
│   └── src/
│       ├── components/  # UI components
│       │   ├── admin/   # Admin portal
│       │   └── employee/# Employee portal
│       └── api.js       # Axios instance
```
