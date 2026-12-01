# ExploreWithUs – Full Stack Project

**Frontend:** HTML, CSS, JavaScript  
**Backend:** Node.js + Express  
**Database:** MySQL

```
ExploreWithUs/
├── frontend/          index.html, style.css, script.js
├── backend/
│   ├── server.js      Express server (also serves the frontend)
│   ├── db.js          MySQL connection pool
│   ├── routes/        treks.js, bookings.js
│   ├── scripts/       initDb.js (creates DB + tables)
│   ├── .env.example   settings template
│   └── package.json
└── database/schema.sql
```

## What you need installed
1. **Node.js** (v18 or newer) – https://nodejs.org (download the LTS version)
2. **MySQL Server** (8.x) – https://dev.mysql.com/downloads/installer/  
   (remember the **root password** you set during installation)

Check in a terminal / command prompt:
```
node -v
npm -v
```

## Step-by-step: run the project

### Step 1 – Open the backend folder
```
cd ExploreWithUs/backend
```

### Step 2 – Install packages
```
npm install
```

### Step 3 – Create your settings file
Copy `.env.example` to `.env`  
- Windows: `copy .env.example .env`  
- Mac/Linux: `cp .env.example .env`

Open `.env` and put your real MySQL password:
```
DB_USER=root
DB_PASSWORD=your_mysql_password
```

### Step 4 – Create the database and tables
Make sure MySQL is running, then:
```
npm run db:init
```
You should see: `✅ Database 'explorewithus' is ready`

*(Alternative: open `database/schema.sql` in MySQL Workbench and click the ⚡ Run button.)*

### Step 5 – Start the server
```
npm start
```
You should see:
```
🌄 ExploreWithUs running at http://localhost:5000
✅ MySQL connected
```

### Step 6 – Open the website
Go to **http://localhost:5000** in your browser.  
Treks are now loaded from MySQL, and every booking is saved in the `bookings` table.

## Check the saved bookings

**In MySQL:**
```sql
USE explorewithus;
SELECT * FROM bookings;
```

**Or in the browser/Postman:** `GET http://localhost:5000/api/bookings` with header  
`x-admin-key: <the ADMIN_KEY from your .env>`

## API list
| Method | URL | Purpose |
|---|---|---|
| GET | `/api/health` | Check server + DB connection |
| GET | `/api/treks` | List treks (`?difficulty=easy&search=raj`) |
| GET | `/api/treks/:id` | One trek |
| POST | `/api/bookings` | Create booking `{trekId, fullName, mobile, people}` |
| GET | `/api/bookings` | List bookings (admin key required) |

## Add or change treks
```sql
USE explorewithus;
INSERT INTO treks (name, start_location, destination, trek_date, duration, price, difficulty, image_url)
VALUES ('Harishchandragad Trek', 'Pune', 'Harishchandragad', '2027-02-14', '2 Days', 1499, 'difficult', 'https://...');
```
`difficulty` must be `easy`, `moderate` or `difficult`.

## Common problems
| Problem | Fix |
|---|---|
| `Access denied for user 'root'` | Wrong `DB_PASSWORD` in `.env` |
| `ECONNREFUSED` | MySQL is not running – start the MySQL service |
| `Could not load treks` on the page | Server not running, or open http://localhost:5000 (not the HTML file directly) |
| Port 5000 already in use | Change `PORT` in `.env` and open that port instead |
| `ER_NOT_SUPPORTED_AUTH_MODE` (old MySQL clients) | Use `mysql2` as provided (already included) and MySQL 8+ |
