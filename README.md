# IT Equipment Checkout System

Track company equipment (laptops, monitors, phones, etc.), assign it to
employees, and prevent the same item from being issued to two people at once.

## Stack

- **Backend:** Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA
- **Frontend:** React 18 (Vite), React Router, Axios
- **Database:** H2 in-memory by default (zero setup) — MySQL and PostgreSQL profiles included
- **Auth:** Single admin login, JWT bearer tokens

## Project layout

```
it-checkout-system/
├── backend/     Spring Boot API
└── frontend/    React admin console
```

## How double assignment is prevented

Each `Equipment` row has a status: `AVAILABLE`, `ISSUED`, or `RETIRED`.
When an admin assigns equipment:

1. The equipment row is locked for the transaction (`SELECT ... FOR UPDATE`
   via `EquipmentRepository.findByIdForUpdate`).
2. Its status is checked. If it's already `ISSUED`, the request is rejected
   with `409 Conflict` and a message telling the admin to return it first.
3. Only if it's `AVAILABLE` is a new `Assignment` row created and the
   equipment flipped to `ISSUED`.

The lock means two simultaneous assignment requests for the same asset
can't both slip through — the second one waits for the first transaction to
finish, then correctly sees the item as issued.

Returning equipment marks the active `Assignment` as returned and flips the
equipment back to `AVAILABLE`.

## Running the backend

Requires JDK 17+ and Maven (or use the included `mvnw` if you add one).

```bash
cd backend
mvn spring-boot:run
```

The API starts on `http://localhost:8080`, backed by an in-memory H2
database — no external database needed to try it out.

A default admin account is seeded on first run:

```
username: admin
password: Admin@123
```

Change `app.seed.admin-password` in `application.properties` (or override
it via environment/command-line) before using this in anything real.

### Switching to MySQL or PostgreSQL

Edit `backend/src/main/resources/application-mysql.properties` (or
`application-postgres.properties`) with your connection details, then run:

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
# or
mvn spring-boot:run -Dspring-boot.run.profiles=postgres
```

### API summary

| Method | Endpoint                          | Description                          |
|--------|------------------------------------|---------------------------------------|
| POST   | `/api/auth/login`                 | Admin login, returns a JWT            |
| GET    | `/api/equipment?q=term`           | List / search equipment               |
| POST   | `/api/equipment`                  | Add equipment                         |
| GET    | `/api/equipment/{id}`             | Get one item                          |
| GET    | `/api/employees`                  | List employees                        |
| POST   | `/api/employees`                  | Add an employee                       |
| POST   | `/api/assignments`                | Assign equipment to an employee       |
| POST   | `/api/assignments/{id}/return`    | Return an issued item                 |
| GET    | `/api/assignments`                | Full assignment history               |
| GET    | `/api/assignments?equipmentId=1`  | History for one item                  |

All endpoints except `/api/auth/login` require an `Authorization: Bearer <token>` header.

## Running the frontend

Requires Node.js 18+.

```bash
cd frontend
npm install
cp .env.example .env   # points the app at http://localhost:8080/api
npm run dev
```

Open `http://localhost:5173`, log in with the seeded admin account, and
you'll land on the equipment dashboard: add equipment, assign it to
employees, return it, and review the full assignment history.

## Notes / next steps

- The seeded admin is the only user; there's no self-service signup by
  design (this is an internal admin tool).
- Input validation runs on both the API (Bean Validation) and the forms
  in the React app.
- For production, put a real secret in `app.jwt.secret`, use HTTPS, and
  point `app.cors.allowed-origins` at your real frontend URL.
