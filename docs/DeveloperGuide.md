# SeeQLancer Developer Guide

This guide provides comprehensive instructions for developers to build, run, and understand the architecture of the SeeQLancer application. The application extends SQLancer with socket-based communication, integrates a Spring/Hibernate-based server, connects to a PostgreSQL database, and includes a Next.js frontend. It also covers setting up a PostgreSQL instance locally or remotely and the API specification.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Building the Application](#building-the-application)
  - [Building SQLancer and Server with Maven](#building-sqlancer-and-server-with-maven)
  - [Building the Frontend (Next.js)](#building-the-frontend-nextjs)
- [Running the Application Locally](#running-the-application-locally)
  - [Running the Server](#running-the-server)
  - [Running the Frontend](#running-the-frontend)
- [Using Docker](#using-docker)
  - [Building the Docker Image](#building-the-docker-image)
  - [Running the Docker Container](#running-the-docker-container)
- [Setting Up PostgreSQL](#setting-up-postgresql)
  - [Local PostgreSQL Setup](#local-postgresql-setup)
  - [Remote PostgreSQL Setup](#remote-postgresql-setup)
- [Architecture](#architecture)
  - [Component Breakdown](#component-breakdown)
  - [Server Internals](#server-internals)
- [API Specification](#api-specification)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

Ensure the following tools are installed:

- **Java 17**: For SQLancer and the server.
- **Maven 3.6+**: For building Java components.
- **Node.js 18+ and npm**: For the Next.js frontend.
- **Docker**: For containerized deployment.
- **PostgreSQL 14+**: For the database (local or remote).
- **Git**: To clone the repository.

---

## Project Structure

> This is a high-level overview of the main components in the repository. It does not represent complete directory structure.

```
root/
├── frontend/                # Next.js frontend code
├── server/                  # Spring/Hibernate server code
│   └── pom.xml              # Maven configuration specific to the server
├── src/                     # SQLancer source code
├── pom.xml                  # Maven configuration for SQLancer
├── Dockerfile               # Docker configuration for the SQLancer and server
├── start.sh                 # Script to build and run the server locally
```

- `frontend/`: Contains the Next.js application that fetches data via the server’s REST API.
- `server/`: Spring Boot application with Hibernate for database interaction and socket communication with SQLancer.
  - `pom.xml`: Maven configuration specific to the server.
- `src/`: Modified SQLancer source code with socket communication functionality.
- `pom.xml`: Maven configuration for building SQLancer and managing shared dependencies.
- `Dockerfile`: Defines the container setup for the server (and includes SQLancer build).
- `start.sh`: Convenience script for building and running the server and SQLancer locally.

---

## Building the Application

### Building SQLancer and Server with Maven

**Clone the Repository**:

```bash
git clone https://github.com/NUS-CS3213-AY2425S2/cs3213-project-group-14
cd cs3213-project-group-14
```

> Note that you can clone that link and run project locally, for deployment you need to do it on your own fork.

**Build SQLancer**:

```bash
mvn clean package -DskipTests
```

**Build the Server**:

```bash
cd server
mvn clean package -DskipTests
```

**Verify the Build**:

- Check for `target/sqlancer-*.jar` and `server/target/server-1.0.0.jar`
- Alternatively, run:

```bash
chmod +x start.sh
./start.sh
```

---

### Building the Frontend (Next.js)

```bash
cd frontend
npm install
npm run build
```

---

## Running the Application Locally

### Running the Server

**Set Up PostgreSQL**:
Update `server/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://<host>:5432/yourdb
spring.datasource.username=youruser
spring.datasource.password=yourpassword
```

**Run the Server**:

```bash
cd server
java -jar target/server-1.0.0.jar
```

**Test the REST API**:

```bash
curl http://localhost:8081/api/bugs/getBugs
```

---

### Running the Frontend

```bash
cd frontend
npm run dev  # Development
# OR
npm run start  # Production
```

Open `http://localhost:3000` in your browser.

---

## Using Docker

### Building the Docker Image

```bash
cd <repository-root>
docker build -t seeqlancer-backend .
```

### Running the Docker Container

```bash
docker run -d --name seeqlancer-backend -p 8081:8081 \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://<db-host>:5432/yourdb \
  -e SPRING_DATASOURCE_USERNAME=youruser \
  -e SPRING_DATASOURCE_PASSWORD=yourpassword \
  seeqlancer-backend
```

**Check Logs**:

```bash
docker logs seeqlancer-backend
```

---

## Setting Up PostgreSQL

### Local PostgreSQL Setup

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo -u postgres psql
```

```sql
CREATE DATABASE yourdb;
CREATE USER youruser WITH ENCRYPTED PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE yourdb TO youruser;
\q
```

**Or with Docker**:

```bash
docker run -d --name postgres -e POSTGRES_PASSWORD=yourpassword -p 5432:5432 postgres
docker exec -it postgres psql -U postgres
```

```sql
CREATE DATABASE yourdb;
\q
```

---

### Remote PostgreSQL Setup

- Use a provider (AWS RDS, GCP Cloud SQL, Azure, etc.)
- Configure credentials and networking
- Update `application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://<remote-host>:5432/yourdb
spring.datasource.username=youruser
spring.datasource.password=yourpassword
```

---

## Architecture

The system allows users to initiate new **SQLancer** tests and view results from all previous and ongoing runs. Users interact through a **web interface**, which communicates with a **server** that orchestrates test execution and data management. The server spawns SQLancer to perform **DBMS testing** and receives **bug reports** from it, storing results in a **database** for retrieval.

![Context Diagram](./C4%20diagrams/structurizr-1-ContextDiagram.svg)

---

### Component Breakdown

The SeeQLancer system comprises **three main internal components**: the **Frontend**, the **Server**, and the **Database**. These components work together with SQLancer to deliver the testing and result-viewing functionality.

![Containter Diagram](./C4%20diagrams/structurizr-1-ContainerDiagram.svg)

- **Frontend (React + Next.js)**  
  The user interface where users initiate new SQLancer tests and view results from all test runs.  
  Built with React and Next.js, it sends HTTP REST requests to the Server to trigger tests or fetch results and displays the data in an intuitive format.

- **Server (Spring + Hibernate)**  
  The core of the system, responsible for handling test requests from the Frontend, spawning SQLancer processes, processing bug reports from SQLancer, and managing data storage.  
  Uses Spring with Hibernate for robust backend logic and database integration.

- **Database (PostgreSQL)**  
  Stores results and bug reports from SQLancer test runs, enabling the Server to retrieve and serve this data to the Frontend for display.

- **SQLancer (Java)**  
  An external tool that runs DBMS tests when spawned by the Server. It reports bugs it finds back to the Server, which then processes and stores them.

**System Flow:**

1. User interacts with the **Frontend** via a browser.
2. Frontend sends HTTP requests to the **Server**.
3. Server:
   - Spawns a new **SQLancer** process for testing, _or_
   - Retrieves stored results from the **Database**.
4. **SQLancer** tests the target DBMS and sends bug reports to the Server.
5. Server stores reports in the **Database**.
6. Server serves results back to the **Frontend** for the user to review.

---

### Server Internals

The **Server** is the heart of SeeQLancer, handling both user requests and SQLancer integration. It is structured into three key internal modules:

![Component Diagram](./C4%20diagrams/structurizr-1-ServerComponentDiagram.svg)

- **Controllers (Spring MVC)**  
  Handle HTTP requests from the Frontend.  
  These include initiating new SQLancer tests and fetching results.  
  Controllers delegate to internal logic layers.

- **Services (Spring Services)**  
  Contain the business logic for processing test requests and SQLancer results.  
  They coordinate test execution and manage storage, ensuring consistency and availability.

- **Repositories (Spring Data + Hibernate)**  
  Manage interactions with the **Database**.  
  Handle storage and retrieval of test results and bug reports.  
  Abstract database operations for the Services.

**Internal Request Flow:**

1. Frontend sends HTTP request (e.g., start test).
2. **Controllers** receive and forward the request.
3. **Services**:
   - Prepare and trigger SQLancer process (for test requests), _or_
   - Query **Repositories** for results (for result requests).
4. Data flows back through Services and Controllers to the **Frontend**.
5. When **SQLancer** reports bugs, Services and Repositories store them in the Database for future user queries.

---

## API Specification

The API supports a **Bug Tracker** for managing bugs and labels, and a **Dashboard** for managing test runs.  
The server uses **REST** for frontend communication and **WebSockets** for SQLancer communication.

## Bug Endpoints

### `GET /api/bugs/getBugs`

Fetches all recorded bugs.

**Response (200 OK):**

```json
{
  "success": true,
  "data": [
    {
      "bugId": 423,
      "bugTitle": "Syntax error in DuckDB",
      "testId": 55,
      "testTitle": "DuckDB test",
      "isActive": true,
      "label": null,
      "severity": null,
      "test": {
        "testId": 55,
        "testName": "DuckDB test",
        "startTime": 1744511399,
        "endTime": 1744511404,
        "status": "COMPLETED",
        "numSuccessfulActions": 7441,
        "numUnsuccessfulActions": 10037,
        "numBugs": 18,
        "oracle": "NOREC",
        "database": {
          "databaseId": 3,
          "title": "Default DuckDB",
          "dbms": "duckdb",
          "hostname": "",
          "port": "",
          "username": "",
          "password": ""
        },
        "numThreads": 16,
        "timeoutSeconds": -1,
        "numTries": 10,
        "randomSeed": 14
      }
    }
  ],
  "message": "Bugs fetched successfully"
}
```

### `PUT /api/bugs/editBug/:bugId`

Updates an existing bug.

**Payload:**

```json
{
  "bugTitle": "New bug title",
  "isActive": false,
  "labelId": 19,
  "severity": "high"
}
```

- `label`: Set to null to remove the label.
- `severity`: Set to null to remove severity.

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "bugId": 423,
    "bugTitle": "New bug title",
    "testId": 55,
    "testTitle": "DuckDB test",
    "isActive": false,
    "label": {
      "labelId": 19,
      "color": "#FB3653",
      "description": "Check logs for details",
      "value": "Cause unknown"
    },
    "severity": "HIGH",
    "test": {
      "testId": 55,
      "testName": "DuckDB test",
      "startTime": 1744511399,
      "endTime": 1744511404,
      "status": "COMPLETED",
      "numSuccessfulActions": 7441,
      "numUnsuccessfulActions": 10037,
      "numBugs": 18,
      "oracle": "NOREC",
      "database": {
        "databaseId": 3,
        "title": "Default DuckDB",
        "dbms": "duckdb",
        "hostname": "",
        "port": "",
        "username": "",
        "password": ""
      },
      "numThreads": 16,
      "timeoutSeconds": -1,
      "numTries": 10,
      "randomSeed": 14
    },
    "queries": [],
    "schema": null,
    "stackTrace": "--java.lang.AssertionError"
  },
  "message": "Bug edited successfully"
}
```

### `GET /api/bugs/getBug/:bugId`

Fetch a single bug contaning the error-inducing SQL statements.

```json
{
  "success": true,
  "data": {
    "bugId": 424,
    "bugTitle": "Syntax error in DuckDB",
    "testId": 55,
    "testTitle": "DuckDB test",
    "isActive": true,
    "label": {
      "labelId": 15,
      "color": "#4170D0",
      "description": "Result mismatch due to pivot rows or logic inconsistency",
      "value": "Incorrect Result"
    },
    "severity": "LOW",
    "test": {
      "testId": 55,
      "testName": "DuckDB test",
      "startTime": 1744511399,
      "endTime": 1744511404,
      "status": "COMPLETED",
      "numSuccessfulActions": 7441,
      "numUnsuccessfulActions": 10037,
      "numBugs": 18,
      "oracle": "NOREC",
      "database": {
        "databaseId": 3,
        "title": "Default DuckDB",
        "dbms": "duckdb",
        "hostname": "",
        "port": "",
        "username": "",
        "password": ""
      },
      "numThreads": 16,
      "timeoutSeconds": -1,
      "numTries": 10,
      "randomSeed": 14
    },
    "queries": [],
    "schema": "CREATE TABLE t0(c0 SIGNED, c1 VARCHAR UNIQUE DEFAULT(0.05226039460937881), PRIMARY KEY(c0));"
  },
  "message": "Bug fetched successfully"
}
```

### `GET /api/bugs/deleteBug/:bugId`

Deletes a specific bug.

**Response (200 OK):**

```json
{
  "success": true,
  "data": null,
  "message": "Bug deleted successfully"
}
```

## Label Endpoints

### `POST /api/labels/createLabel`

Creates a new label.

**Payload:**

```json
{
  "color": "#FB3653",
  "description": "Check logs for details",
  "value": "Cause unknown"
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "labelId": 24,
    "color": "#FB3653",
    "description": "Check logs for details",
    "value": "Cause unknown"
  },
  "message": "Label created successfully"
}
```

### `GET /api/labels/getLabels`

Fetches all labels.

**Response (200 OK):**

```json
{
  "success": true,
  "data": [
    {
      "labelId": 15,
      "color": "#4170D0",
      "description": "Result mismatch due to pivot rows or logic inconsistency",
      "value": "Incorrect Result"
    },
    {
      "labelId": 17,
      "color": "#DD5773",
      "description": "The query violates database constraints",
      "value": "Constraint Violation"
    }
  ],
  "message": "Labels fetched successfully"
}
```

## Test Endpoints

### `GET /api/tests/getTests`

Fetches all test runs.

**Response (200 OK):**

```json
{
  "success": true,
  "data": [
    {
      "testId": 53,
      "testName": "h2 test",
      "startTime": 1744511295,
      "endTime": 1744511342,
      "status": "COMPLETED",
      "numSuccessfulActions": 133,
      "numUnsuccessfulActions": 30,
      "numBugs": 14,
      "oracle": "TLP_WHERE",
      "database": {
        "databaseId": 8,
        "title": "Default H2",
        "dbms": "h2",
        "hostname": "",
        "port": "",
        "username": "sa",
        "password": ""
      },
      "numThreads": 16,
      "timeoutSeconds": 300,
      "numTries": 10,
      "randomSeed": 42
    }
  ],
  "message": "Tests fetched successfully"
}
```

### `POST /api/tests/createAndStartTest`

Creates and starts a new test. This will stop and replace any currently running tests.

**Payload:**

```json
{
  "testName": "DuckDB Test",
  "oracle": "NoREC",
  "databaseId": 3,
  "timeout": -1,
  "numTries": 10,
  "randomSeed": 42,
  "numThreads": 8,
  "maxExpressionDepth": 3
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "testId": 57,
    "testName": "DuckDB Test",
    "startDateTime": "2025-04-14T17:07:19.164801",
    "endDateTime": null,
    "oracle": "NoREC",
    "databaseToTest": {
      "databaseId": 3,
      "title": "Default DuckDB",
      "dbms": "duckdb",
      "hostname": "",
      "port": "",
      "username": "",
      "password": ""
    },
    "timeout": -1,
    "numTries": 10,
    "randomSeed": 42,
    "numThreads": 8,
    "status": "IN_PROGRESS",
    "numSuccessfulActions": 0,
    "numUnsuccessfulActions": 0,
    "maxExpressionDepth": 3,
    "bugs": []
  },
  "message": "Test created and started successfully"
}
```

### `POST /api/tests/startTest/:testId`

Starts a test if the test is not already running.

**Response (200 OK):**

```json
{
  "success": true,
  "message": "Test started successfully",
  "data": null
}
```

### `POST /api/tests/stopTest/:testId`

Stops a specified test.

**Response (200 OK):**

```json
{
  "success": true,
  "message": "Test stopped successfully",
  "data": null
}
```

### `DELETE /api/tests/deleteTest/:testId`

Deletes a test, stopping it first and removing associated bugs.

**Response (200 OK):**

```json
{
  "success": true,
  "data": null,
  "message": "Test deleted successfully"
}
```

## Database Configuration Endpoints

### `GET /api/db/getDBConfigs`

Fetches all available database configurations.

**Response (200 OK):**

```json
{
  "success": true,
  "data": [
    {
      "databaseId": 3,
      "title": "Default DuckDB",
      "dbms": "duckdb",
      "hostname": "",
      "port": "",
      "username": "",
      "password": ""
    },
    {
      "databaseId": 12,
      "title": "Postgres local",
      "dbms": "postgres",
      "hostname": "localhost",
      "port": "5432",
      "username": "postgres",
      "password": "postgres"
    }
  ],
  "message": "Databases fetched successfully"
}
```

### `POST /api/db/createDBConfig`

Creates a new database configuration and performs a connection test.

**Payload:**

```json
{
  "databaseId": -1,
  "title": "Postgres V2",
  "dbms": "postgres",
  "hostname": "localhost",
  "port": "5432",
  "username": "postgres",
  "password": "postgres"
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "databaseId": 16,
    "title": "Postgres V2",
    "dbms": "postgres",
    "hostname": "localhost",
    "port": "5432",
    "username": "postgres",
    "password": "postgres"
  },
  "message": "Database created successfully"
}
```

### `PUT /api/db/editDBConfig/:databaseId`

Updates an existing database configuration.

**Payload:**

```json
{
  "databaseId": 12,
  "title": "Postgres local (renamed)",
  "dbms": "postgres",
  "hostname": "localhost",
  "port": "5434",
  "username": "postgres",
  "password": "postgres"
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "databaseId": 12,
    "title": "Postgres local (renamed)",
    "dbms": "postgres",
    "hostname": "localhost",
    "port": "5434",
    "username": "postgres",
    "password": "postgres"
  },
  "message": "Database edited successfully"
}
```

### `POST /api/db/runQueries/:databaseId`

Executes the provided statements on the specified database using JDBC and returns with a list of query results. The database ID specified must exist.

**Payload:**

```json
{
  "queries": "CREATE TABLE users (id INTEGER, name TEXT, created_at TIMESTAMP);\nINSERT INTO users VALUES (1, 'Alice', TIMESTAMP '2023-01-01 10:00:00');\nINSERT INTO users VALUES (2, 'Bob', TIMESTAMP '2023-02-01 12:30:00');\nINSERT INTO users VALUES (3, 'Charlie', NOW());\nSELECT * FROM users;\nSELECT name FROM users WHERE id > 1;\nSELECT COUNT(*) as total_users FROM users;"
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "data": [
    "id\tname\tcreated_at\n1\tAlice\t2023-01-01 10:00:00.0\n2\tBob\t2023-02-01 12:30:00.0\n3\tCharlie\t2025-04-14 09:22:39.346",
    "name\nBob\nCharlie",
    "total_users\n3"
  ],
  "message": "Queries ran successfully"
}
```

### `DELETE /api/db/deleteDBConfig/:databaseId`

Deletes a specific database configuration.

**Response (200 OK):**

```json
{
  "success": true,
  "data": null,
  "message": "Database deleted successfully"
}
```

### WebSocket communication between server and SQLancer instance

SQLancer communicates with the server via WebSockets to report bugs and test updates.

### Report a Bug

**Message:**

```json
{
  "type": "reportBug",
  "data": {
    "stackTrace": "string",
    "schema": "string"
  }
}
```

**Behavior:**
The server creates a new bug in the bugs table with `test_id`, `is_active`: `true`, and `severity`: `null`.

### Report a Test Update

**Message:**

```json
{
  "type": "reportTestUpdate",
  "data": {
    "numSuccessfulActions": 123,
    "numUnsuccessfulActions": 456,
    "isCompleted": false
  }
}
```

**Behavior:**
The server updates the test’s status, action counts, and completion state in the database.

---

## Troubleshooting

- **Server**: Check logs in `server/logs`, verify DB connection, server is available on port 8081.
- **SQLancer**: Validate JAR exists, SQLancer cannot be run on its own (unless you open TCP socket on 8082).
- **Frontend**: Confirm API URL, try `npm install`.
- **PostgreSQL**: Confirm DB/user, check firewalls.

---
