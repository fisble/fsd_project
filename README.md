# SLA-Based Ticket Aging and Breach Management System

## Project Overview
A full-stack web application to manage tickets with SLA (Service Level Agreement) timers, breach detection, and role-based dashboards for Requester, Agent, and Admin. Built with React (Vite) frontend and Node.js/Express backend using MongoDB Atlas.

## Tech Stack
- Frontend: React, React Router, Vite
- Backend: Node.js, Express, MongoDB Atlas
- Auth: JWT (JSON Web Token)

## User Roles & Permissions
- **Requester**: Register, login, create tickets, view own tickets and SLA/breach status
- **Agent**: Register, login, view/assign/respond/resolve assigned tickets, see SLA/breach status
- **Admin**: Register, login, define SLA rules, view all tickets, see SLA/breach reports

## API Endpoints
### Auth
- `POST /api/auth/register` — Register (name, email, password, role)
- `POST /api/auth/login` — Login (email, password)

### Tickets
- `POST /api/tickets` — Create ticket (Requester)
- `GET /api/tickets` — List tickets (role-based)
- `POST /api/tickets/:id/respond` — Agent responds/assigns self
- `POST /api/tickets/:id/resolve` — Agent resolves ticket
- `POST /api/tickets/:id/check-sla` — Check SLA/breach status

### SLA
- `POST /api/sla` — Set SLA rule (Admin)
- `GET /api/sla` — List SLA rules (Admin)

## Database Collections
- `users`: { name, email, password, role, createdAt }
- `tickets`: { title, description, priority, status, requesterId, agentId, createdAt, updatedAt, responseAt, resolvedAt, breached, breachType }
- `sla_rules`: { priority, responseLimit, resolutionLimit }

## Running Locally
1. **Backend**
   - `cd mongo-atlas-connect`
   - Create `.env` with `MONGODB_URI` and `JWT_SECRET`
   - `npm install`
   - `node index.js`
2. **Frontend**
   - `cd fsd-frontend`
   - `npm install`
   - `npm run dev`

## Live Deployment
- Frontend: [YOUR_FRONTEND_URL]
- Backend: [YOUR_BACKEND_URL]

## Notes
- All sensitive config is in `.env` (not committed)
- All SLA and breach logic is database-backed and permanent
- Role-based access enforced on all APIs and frontend views

---

For any issues, please contact the project maintainer.
