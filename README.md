# Cloud SRE Incident Platform

A practical, full-stack incident-management project built to demonstrate **Site Reliability Engineering (SRE), DevOps, containerization, troubleshooting, and observability**. It uses Spring Boot, React, MySQL, Docker Compose, and OpenTelemetry exported to Grafana Cloud.

## Project overview

The application lets an operations team create and manage incidents such as CPU pressure, memory saturation, Kubernetes pod failures, service outages, and database performance issues. The project also provides hands-on examples of diagnosing service-to-database connectivity and investigating HTTP and JDBC request performance with telemetry.

## Architecture

```text
Web browser
   |  http://localhost:5173
   v
React + Vite frontend (Docker)
   |  HTTP REST requests from browser to localhost:8080
   v
Spring Boot backend (Java 21, Docker, port 8080)
   |  Spring Data JPA / Hibernate / JDBC
   v
MySQL 8.0 (Docker Compose service: mysql, port 3306)

Spring Boot backend
   |  Grafana OpenTelemetry Java agent
   |  OTLP/HTTP (TLS, authenticated)
   v
Grafana Cloud
   +-- Traces: HTTP, repository, Hibernate, JDBC
   +-- Metrics: JVM CPU, GC, memory and runtime telemetry
   +-- Logs: Spring Boot application logs
```

Docker Compose orchestrates the three application services. Grafana Cloud is externally hosted; no local Grafana server is required.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, Axios |
| Backend | Java 21, Spring Boot 4.2.0, Spring Web, Spring Data JPA, Hibernate |
| Database | MySQL 8.0 |
| Build | Maven |
| Containers | Docker, Docker Compose |
| API testing | Postman, curl |
| IDE | IntelliJ IDEA |
| Observability | Grafana OpenTelemetry Java agent, OpenTelemetry/OTLP, Grafana Cloud |
| Runtime environment | Windows 11, WSL Ubuntu, Docker Desktop |

## Features

### Incident management
- Create an incident
- List all incidents
- Fetch an incident by ID
- Update an incident
- Delete an incident
- Persist incidents in MySQL

### Web interface
- Incident creation form
- Incident list and total count
- Refresh incident list after creation

### REST API

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/incidents` | Create incident |
| `GET` | `/api/incidents` | List incidents |
| `GET` | `/api/incidents/{id}` | Get incident |
| `PUT` | `/api/incidents/{id}` | Update incident |
| `DELETE` | `/api/incidents/{id}` | Delete incident |

### Incident data model

`id` (Long), `title` (String), `description` (String), `severity` (String), `status` (String), `assignedTo` (String), `createdAt` (LocalDateTime).

Example API request:

```json
{
  "title": "High CPU on EKS Node",
  "description": "CPU utilization above 95 percent",
  "severity": "CRITICAL",
  "status": "OPEN",
  "assignedTo": "Sethu"
}
```

## Project structure

```text
cloud-sre-incident-platform/
├── backend/
│   └── incident-platform/
│       ├── src/
│       ├── pom.xml
│       ├── Dockerfile
│       └── telemetry/
│           └── grafana-opentelemetry-java.jar   # downloaded locally; ignored by Git
├── frontend/
│   ├── src/
│   ├── package.json
│   └── Dockerfile
├── screenshots/
├── docker-compose.yml
├── .gitignore
├── .env                                    # local only; NEVER commit
└── README.md
```

## Run locally with Docker Compose

### Prerequisites
- Docker with Compose v2
- Java 21 and Maven for building the backend JAR
- Node/npm if building or developing the React frontend outside Docker
- Grafana Cloud OTLP credentials if enabling the observability configuration

**Environment note:** In this setup, Maven/Java are configured in **Windows Command Prompt**, while Docker commands are run in **WSL Ubuntu**. Run commands in their specified environment.

### 1. Build the backend JAR (Windows Command Prompt)

```cmd
cd /d D:\Projects\cloud-sre-incident-platform\backend\incident-platform
mvn clean package -DskipTests
```

`-DskipTests` was used during the containerization exercise to bypass a test ApplicationContext that depended on database availability. This is a temporary development workaround, not a replacement for passing automated tests.

### 2. Provide the local OpenTelemetry agent

In **WSL Ubuntu**:

```bash
cd /mnt/d/projects/cloud-sre-incident-platform/backend/incident-platform
mkdir -p telemetry
wget -O telemetry/grafana-opentelemetry-java.jar \
  https://github.com/grafana/grafana-opentelemetry-java/releases/latest/download/grafana-opentelemetry-java.jar
```

The backend Dockerfile copies this JAR and starts Java with `-javaagent:/app/grafana-opentelemetry-java.jar`.

### 3. Add Grafana Cloud authentication locally

The Compose configuration reads `OTEL_EXPORTER_OTLP_HEADERS` from a local `.env` file. Do **not** commit the token, the Basic-auth header, or the encoded credentials. Retrieve your own **OTLP instance ID**, ingestion endpoint, and access-policy token from your Grafana Cloud stack. The endpoint used in this exercise was:

`https://otlp-gateway-prod-ap-south-1.grafana.net/otlp`

In **WSL Ubuntu**, from the project root, generate the header securely (replace the example instance ID with the ID shown in *your* Grafana Cloud stack):

```bash
cd /mnt/d/projects/cloud-sre-incident-platform
read -r -p "Grafana OTLP instance ID: " INSTANCE_ID
read -r -s -p "Grafana Cloud access token: " TOKEN; echo
AUTH=$(printf '%s' "$INSTANCE_ID:$TOKEN" | base64 -w 0)
printf 'OTEL_EXPORTER_OTLP_HEADERS=Authorization=Basic %s\n' "$AUTH" > .env
chmod 600 .env
unset INSTANCE_ID TOKEN AUTH
```

Base64 **is not encryption**. The `.env` file must stay private. Avoid printing resolved Compose configuration in logs or sharing it in screenshots. The `.gitignore` excludes `.env` and the downloaded agent JAR.

### 4. Start the application (WSL Ubuntu)

```bash
cd /mnt/d/projects/cloud-sre-incident-platform
docker compose config --quiet
docker compose up -d --build
docker compose ps
```

- Frontend: <http://localhost:5173>
- Backend incidents API: <http://localhost:8080/api/incidents>
- Actuator health (if enabled): <http://localhost:8080/actuator/health>

To examine backend logs:

```bash
docker logs incident-backend --tail 50
```

**MySQL networking:** The Spring Boot container uses `jdbc:mysql://mysql:3306/incidentdb`, where `mysql` is the Compose service name. `localhost` inside the backend container refers to that same container, not to MySQL.

**Data persistence caution:** The early Compose setup did not declare a named MySQL volume. Removing and recreating its MySQL container may therefore discard incident data. Add a named volume and confirm a backup strategy before relying on persistence across recreation. Avoid `docker compose down -v` when retaining data matters.

## OpenTelemetry and Grafana Cloud (Day 6)

### Implemented

1. Registered and configured a Grafana Cloud stack.
2. Created a Grafana Cloud access token and configured OTLP/HTTP authentication without committing secrets.
3. Downloaded the Grafana OpenTelemetry Java agent into the backend `telemetry/` folder.
4. Updated the Spring Boot Dockerfile to run with the Java agent.
5. Added OpenTelemetry environment settings to `docker-compose.yml`:
   - `OTEL_SERVICE_NAME=incident-backend`
   - `OTEL_RESOURCE_ATTRIBUTES=service.namespace=cloud-sre-incident-platform,deployment.environment=development`
   - `OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf`
   - `OTEL_EXPORTER_OTLP_ENDPOINT` for the Grafana Cloud OTLP gateway
   - `OTEL_EXPORTER_OTLP_HEADERS` supplied from local `.env`
   - `OTEL_TRACES_EXPORTER=otlp`
   - `OTEL_METRICS_EXPORTER=otlp`
   - `OTEL_LOGS_EXPORTER=otlp`
6. Validated that traces, JVM metrics, and Spring Boot logs arrive in Grafana Cloud.

### Observability evidence

| Signal | Verified observation |
| --- | --- |
| Traces | Grafana Cloud reported: **“Traces are being ingested properly.”** |
| HTTP tracing | `GET /api/incidents` and `POST /api/incidents` visible in Traces Drilldown |
| Database spans | `IncidentRepository.findAll`, Hibernate SELECT, and JDBC `SELECT incidentdb.incidents` observed |
| JVM metrics | Class count, CPU recent utilization and GC duration metrics visible |
| Logs | Spring Boot/Tomcat logs visible in Logs Drilldown under `incident-backend` |

**Example GET trace captured:** HTTP 200, 11.29 ms total, 5 spans, one application service; repository `findAll` 8.13 ms including a JDBC SELECT span of 1.25 ms. Nested span durations must not be added together.

**Example POST trace captured:** `POST /api/incidents`, HTTP 200, approximately 184.9 ms total, 5 spans. The trace details identified `grafana-opentelemetry-java` as the telemetry distribution.

**Scope:** These traces show an instrumented Spring Boot service and its database operations. This is not yet a multi-microservice distributed trace.

**Still to verify:** log-to-trace correlation using a request-scoped log entry carrying a matching trace ID, including Grafana's trace/log navigation. Seeing startup logs and traces separately does not establish correlation.

### Generate sample requests

```bash
curl http://localhost:8080/api/incidents
```

Sample POST:

```bash
curl -i -X POST http://localhost:8080/api/incidents \
  -H "Content-Type: application/json" \
  -d '{"title":"EKS Pod Restart","description":"Application pod restarting repeatedly","severity":"MEDIUM","status":"OPEN","assignedTo":"Sethu"}'
```

Then inspect **Grafana Cloud → Drilldown → Traces**, filtering on `incident-backend`. Inspect **Drilldown → Metrics** for `jvm_` metrics and **Drilldown → Logs** for service logs.

## Screenshots

Screenshots are stored in `screenshots/`. These links correspond to images created during the implementation. Update links if filenames change.

- [Incident creation](screenshots/04-incident-create.png)
- [Incident API response](screenshots/05-api-response.png)
- [Incident dashboard](screenshots/06-incident-dashboard.png)
- [Postman incident deletion](screenshots/03-deleting-one-incident-postman-testing.png)
- [MySQL running in Docker](screenshots/07-MySQL-Running-in-Docker-container.png)
- [Docker Compose startup](screenshots/08-Docker-Decompose-Up.png)
- [OpenTelemetry POST trace in Grafana Cloud](screenshots/09-Grafana-Trace-ID-Through-Open-Telemetry.png)

### OpenTelemetry trace screenshot

![Grafana Cloud OpenTelemetry tracing of POST incident request](screenshots/09-Grafana-Trace-ID-Through-Open-Telemetry.png)

## Milestones

- **Day 1:** Spring Boot project, Maven, H2 prototype, Spring Data JPA, CRUD APIs, Postman testing.
- **Day 2:** React/Vite application, Axios, incident creation and listing.
- **Day 3:** MySQL 8.0 container, Spring Boot datasource integration, end-to-end persistence verification.
- **Day 4:** Dockerized backend and frontend; resolved container DNS/networking issue with a user-defined Docker network.
- **Day 5:** Docker Compose orchestration for frontend, backend, and MySQL; service-name discovery and request testing.
- **Day 6:** OpenTelemetry Java auto-instrumentation; authenticated OTLP export to Grafana Cloud; working traces, JVM metrics, and logs; request-to-log correlation remains to be verified.

## Planned improvements

- Verify trace IDs in request-scoped application logs and log-to-trace navigation.
- Add PostgreSQL/MySQL-appropriate persistent Docker volumes and backup/restore verification for the database.
- Add automated integration testing with a disposable database instead of skipping tests.
- Create observability dashboards for latency, throughput, and errors.
- Explore Prometheus/Grafana metrics, Datadog instrumentation, Trivy image scanning, and GitHub CodeQL.
- Investigate SLOs, alerts, deployment automation, and Kubernetes rollout.

## Security notes

- Never commit `.env`, access tokens, database passwords, or generated authentication headers.
- The MySQL root credential in the initial lab Compose file is for local learning only; move credentials into a proper secret-management mechanism before public or production deployment.
- OpenTelemetry can export data outside the local machine. Review what is logged and traced before enabling broader instrumentation.
- Grafana Cloud free/trial usage limits and telemetry retention policies may apply.

## Learning outcomes

This project demonstrates REST API development, end-to-end containerized integration, Java/MySQL troubleshooting, Docker Compose service discovery, OpenTelemetry instrumentation, OTLP exporting, and trace-based inspection of application/database latency.

## Author

**Sethu**  
Cloud | SRE | DevOps | Platform Engineering | Kubernetes | AWS | Terraform | Observability
