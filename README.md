# 🛡️ CyberRisk Pro

**Risk Assessment & Compliance Dashboard**

CyberRisk Pro is a full-stack web application that helps an organization manage its core GRC (Governance, Risk and Compliance) work in one place: tracking assets, assessing risks, monitoring compliance, and following up on audit findings.

## Features

### 1. Asset Inventory
- Add company assets (Laptop, Server, Database, Cloud VM, etc.)
- Assign an owner to each asset
- Classify asset criticality (High / Medium / Low)
- Edit and delete assets

### 2. Risk Register
- Create risks linked to assets
- Rate Likelihood (1-5) and Impact (1-5)
- Risk Score is calculated automatically (Likelihood x Impact)
- Colour-coded scores: Red (15+), Orange (8-14), Green (below 8)

### 3. Compliance Tracker
- Supports ISO/IEC 27001, NIST Cybersecurity Framework and CIS Controls
- Tracks whether a control is implemented and whether evidence is available
- Owner, due date and status for every control

### 4. Audit Dashboard
- Summary of Open, Closed and Overdue findings
- Overall compliance percentage
- Record findings with severity, assignee, due date and status

### Authentication
- Login system with securely hashed passwords (bcrypt) and JWT tokens

## Tech Stack

| Layer     | Technology                 |
|-----------|----------------------------|
| Frontend  | React (Vite)               |
| Backend   | Node.js, Express           |
| Database  | PostgreSQL                 |
| Security  | bcryptjs, jsonwebtoken     |

## Project Structure

```
CyberRisk-Pro/
├── backend/     # Express API, database connection
├── frontend/    # React application
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- PostgreSQL

### 1. Clone the repository
```bash
git clone https://github.com/keshikamurugaperumal/CyberRisk-Pro.git
cd CyberRisk-Pro
```

### 2. Set up the database
Open the PostgreSQL console and run:

```sql
CREATE DATABASE cyberrisk_pro;
\c cyberrisk_pro

CREATE TABLE assets (
  asset_id SERIAL PRIMARY KEY,
  asset_name VARCHAR(100) NOT NULL,
  asset_type VARCHAR(50),
  owner VARCHAR(100),
  criticality VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE risks (
  risk_id SERIAL PRIMARY KEY,
  risk_title VARCHAR(150) NOT NULL,
  asset_name VARCHAR(100),
  likelihood INT CHECK (likelihood BETWEEN 1 AND 5),
  impact INT CHECK (impact BETWEEN 1 AND 5),
  risk_score INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE compliance (
  compliance_id SERIAL PRIMARY KEY,
  control_name VARCHAR(150) NOT NULL,
  framework VARCHAR(50),
  implemented VARCHAR(10),
  evidence_uploaded VARCHAR(10),
  owner VARCHAR(100),
  due_date DATE,
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audits (
  audit_id SERIAL PRIMARY KEY,
  finding_title VARCHAR(150) NOT NULL,
  related_item VARCHAR(150),
  severity VARCHAR(20),
  assigned_to VARCHAR(100),
  due_date DATE,
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
  user_id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'Analyst',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configure and run the backend
Create a file named `.env` inside the `backend` folder:

```
DB_USER=postgres
DB_HOST=localhost
DB_NAME=cyberrisk_pro
DB_PASSWORD=your_postgres_password
DB_PORT=5432
```

Then run:

```bash
cd backend
npm install
node index.js
```

The API runs on `http://localhost:5000`.

### 4. Run the frontend
In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### 5. Create the first user
```bash
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123", "role": "Admin"}'
```

Log in with `admin` / `admin123`.

## Future Improvements
- Role-based access control (Admin / Analyst)
- Automatic overdue detection based on due dates
- Risk heat map visualization
- Evidence file upload for compliance controls
- Move the JWT secret to environment variables
- Deployment to the cloud

## Author
Keshika M
